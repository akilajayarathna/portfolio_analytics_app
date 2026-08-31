WITH daily_returns AS (
    SELECT
        ticker,
        date,
        (close - LAG(close) OVER (PARTITION BY ticker ORDER BY date))
            / LAG(close) OVER (PARTITION BY ticker ORDER BY date) * 100 AS daily_return
    FROM stock_prices
)
SELECT
    ticker,
    date,
    ROUND(STDDEV(daily_return) OVER (
        PARTITION BY ticker ORDER BY date
        ROWS BETWEEN 29 PRECEDING AND CURRENT ROW
    )::numeric, 4) AS rolling_volatility_30d
FROM daily_returns
WHERE daily_return IS NOT NULL
ORDER BY ticker, date;