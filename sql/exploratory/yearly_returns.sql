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