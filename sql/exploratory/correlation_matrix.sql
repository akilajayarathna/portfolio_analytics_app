WITH daily_returns AS (
    SELECT
        ticker,
        date,
        (close - LAG(close) OVER (PARTITION BY ticker ORDER BY date))
            / LAG(close) OVER (PARTITION BY ticker ORDER BY date) AS daily_return
    FROM stock_prices
    WHERE ticker IN ('AAPL', 'MSFT')
)
SELECT
    ROUND(CORR(a.daily_return, b.daily_return)::numeric, 4) AS correlation
FROM daily_returns a
JOIN daily_returns b ON a.date = b.date AND a.ticker = 'AAPL' AND b.ticker = 'MSFT'
WHERE a.daily_return IS NOT NULL AND b.daily_return IS NOT NULL;