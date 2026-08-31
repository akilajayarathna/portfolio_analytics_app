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
    ROUND((AVG(daily_return) / STDDEV(daily_return))::numeric, 4) AS sharpe_ratio_simplified
FROM daily_returns
WHERE daily_return IS NOT NULL
GROUP BY ticker
ORDER BY sharpe_ratio_simplified DESC;