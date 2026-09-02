# backend/app/main.py

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import engine, text

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message": "API is running"}


@app.get("/insights/total-return")
def total_return():
    query = text("""
        WITH earliest AS (
            SELECT ticker, close AS starting_price
            FROM stock_prices
            WHERE date = (SELECT MIN(date) FROM stock_prices)
        ),
        latest AS (
            SELECT ticker, close AS ending_price
            FROM stock_prices
            WHERE date = (SELECT MAX(date) FROM stock_prices)
        )
        SELECT earliest.ticker, earliest.starting_price, latest.ending_price,
               ROUND(((latest.ending_price - earliest.starting_price) / earliest.starting_price) * 100, 2) AS total_return_pct
        FROM earliest JOIN latest ON earliest.ticker = latest.ticker
        ORDER BY total_return_pct DESC;
    """)
    with engine.connect() as conn:
        result = conn.execute(query)
        rows = [dict(row._mapping) for row in result]
    return rows

@app.get("/insights/yearly-returns")
def yearly_returns():
    query = text("""
        WITH earliest_dates AS (
            SELECT ticker, EXTRACT(YEAR FROM date) AS year, MIN(date) AS earliest_date
            FROM stock_prices GROUP BY ticker, year
        ),
        latest_dates AS (
            SELECT ticker, EXTRACT(YEAR FROM date) AS year, MAX(date) AS latest_date
            FROM stock_prices GROUP BY ticker, year
        ),
        earliest AS (
            SELECT e.ticker, e.year, sp.close AS starting_price
            FROM earliest_dates e JOIN stock_prices sp ON sp.ticker = e.ticker AND sp.date = e.earliest_date
        ),
        latest AS (
            SELECT l.ticker, l.year, sp.close AS ending_price
            FROM latest_dates l JOIN stock_prices sp ON sp.ticker = l.ticker AND sp.date = l.latest_date
        )
        SELECT earliest.ticker, earliest.year, earliest.starting_price, latest.ending_price,
               ROUND(((latest.ending_price - earliest.starting_price) / earliest.starting_price) * 100, 2) AS yearly_return_pct
        FROM earliest JOIN latest ON earliest.ticker = latest.ticker AND earliest.year = latest.year
        ORDER BY earliest.ticker, earliest.year;
    """)
    with engine.connect() as conn:
        result = conn.execute(query)
        return [dict(row._mapping) for row in result]


@app.get("/insights/volatility")
def volatility():
    query = text("""
        WITH daily_returns AS (
            SELECT ticker, date, close,
                   LAG(close) OVER (PARTITION BY ticker ORDER BY date) AS prev_close
            FROM stock_prices
        )
        SELECT ticker,
               ROUND(STDDEV(((close - prev_close) / prev_close) * 100)::numeric, 4) AS daily_return_volatility
        FROM daily_returns
        WHERE prev_close IS NOT NULL
        GROUP BY ticker
        ORDER BY daily_return_volatility DESC;
    """)
    with engine.connect() as conn:
        result = conn.execute(query)
        return [dict(row._mapping) for row in result]


@app.get("/insights/sharpe-ratio")
def sharpe_ratio():
    query = text("""
        WITH daily_returns AS (
            SELECT ticker, date,
                   (close - LAG(close) OVER (PARTITION BY ticker ORDER BY date))
                       / LAG(close) OVER (PARTITION BY ticker ORDER BY date) * 100 AS daily_return
            FROM stock_prices
        )
        SELECT ticker,
               ROUND((AVG(daily_return) / STDDEV(daily_return))::numeric, 4) AS sharpe_ratio_simplified
        FROM daily_returns
        WHERE daily_return IS NOT NULL
        GROUP BY ticker
        ORDER BY sharpe_ratio_simplified DESC;
    """)
    with engine.connect() as conn:
        result = conn.execute(query)
        return [dict(row._mapping) for row in result]


@app.get("/insights/max-drawdown")
def max_drawdown():
    query = text("""
        WITH running_peak AS (
            SELECT ticker, date, close,
                   MAX(close) OVER (PARTITION BY ticker ORDER BY date) AS peak_so_far
            FROM stock_prices
        ),
        drawdowns AS (
            SELECT ticker, date,
                   ROUND(((close - peak_so_far) / peak_so_far * 100)::numeric, 2) AS drawdown_pct
            FROM running_peak
        )
        SELECT ticker, MIN(drawdown_pct) AS max_drawdown_pct
        FROM drawdowns
        GROUP BY ticker
        ORDER BY max_drawdown_pct ASC;
    """)
    with engine.connect() as conn:
        result = conn.execute(query)
        return [dict(row._mapping) for row in result]


@app.get("/insights/moving-average")
def moving_average(ticker: str):
    query = text("""
        SELECT ticker, date, close,
               ROUND(AVG(close) OVER (
                   PARTITION BY ticker ORDER BY date
                   ROWS BETWEEN 29 PRECEDING AND CURRENT ROW
               )::numeric, 2) AS moving_avg_30d
        FROM stock_prices
        WHERE ticker = :ticker
        ORDER BY date;
    """)
    with engine.connect() as conn:
        result = conn.execute(query, {"ticker": ticker})
        return [dict(row._mapping) for row in result]