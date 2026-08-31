WITH earliest AS (
    SELECT ticker, date AS earliest_date, close AS starting_price
    FROM stock_prices
    WHERE date = (SELECT MIN(date) FROM stock_prices)
),
latest AS (
    SELECT ticker, date AS latest_date, close AS ending_price
    FROM stock_prices
    WHERE date = (SELECT MAX(date) FROM stock_prices)
)
SELECT
    earliest.ticker,
    earliest.starting_price,
    latest.ending_price,
    ROUND(((latest.ending_price - earliest.starting_price) / earliest.starting_price) * 100, 2) AS total_return_percentage
FROM earliest
JOIN latest ON earliest.ticker = latest.ticker
ORDER BY total_return_percentage DESC;