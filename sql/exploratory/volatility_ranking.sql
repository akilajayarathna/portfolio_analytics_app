WITH daily_returns AS (
    SELECT
        ticker,
        date,
        close,
        LAG(close) OVER (PARTITION BY ticker ORDER BY date) AS prev_close
    FROM stock_prices
)
SELECT
    ticker,
    ROUND(STDDEV(((close - prev_close) / prev_close) * 100)::numeric, 4) AS daily_return_volatility
FROM daily_returns
WHERE prev_close IS NOT NULL
GROUP BY ticker
ORDER BY daily_return_volatility DESC;