import { useState, useEffect } from "react";
import axios from "axios";

const TICKERS = [
  "AAPL", "MSFT", "NVDA", "ADBE", "CSCO", "ORCL", "CRM",
  "JPM", "BAC", "GS", "MA", "V",
  "JNJ", "PFE", "ABT", "UNH",
  "AMZN", "TSLA", "MCD", "NKE", "SBUX", "KO", "PEP",
  "BA", "CAT", "GE",
  "XOM", "CVX",
  "GOOGL", "META",
];

function MovingAverage() {
  const [selectedTicker, setSelectedTicker] = useState("AAPL");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    axios.get(`http://localhost:8000/insights/moving-average?ticker=${selectedTicker}`)
      .then((response) => {
        setData(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Failed to fetch data:", error);
        setLoading(false);
      });
  }, [selectedTicker]);

  return (
    <div className="page">
      <div className="page-header">
        <h1>Moving Average</h1>
        <p>30-day rolling average closing price</p>
      </div>

      <select
        value={selectedTicker}
        onChange={(e) => setSelectedTicker(e.target.value)}
        className="ticker-select"
      >
        {TICKERS.map((ticker) => (
          <option key={ticker} value={ticker}>{ticker}</option>
        ))}
      </select>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="data-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Close</th>
              <th>30-Day Moving Avg</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr key={row.date}>
                <td>{row.date}</td>
                <td>${row.close}</td>
                <td>{row.moving_avg_30d ? `$${row.moving_avg_30d}` : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default MovingAverage;