WITH running_peak AS (
    SELECT
        ticker,
        date,
        close,
        MAX(close) OVER (PARTITION BY ticker ORDER BY date) AS peak_so_far
    FROM stock_prices
),
drawdowns AS (
    SELECT
        ticker,
        date,
        ROUND(((close - peak_so_far) / peak_so_far * 100)::numeric, 2) AS drawdown_pct
    FROM running_peak
)
SELECT ticker, MIN(drawdown_pct) AS max_drawdown_pct
FROM drawdowns
GROUP BY ticker
ORDER BY max_drawdown_pct ASC;