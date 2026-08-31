SELECT
    ticker,
    date,
    close,
    ROUND(AVG(close) OVER (
        PARTITION BY ticker ORDER BY date
        ROWS BETWEEN 29 PRECEDING AND CURRENT ROW
    )::numeric, 2) AS moving_avg_30d
FROM stock_prices
ORDER BY ticker, date;