import { useState, useEffect } from "react";
import axios from "axios";

function TotalReturn() {
  const [returns, setReturns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://localhost:8000/insights/total-return")
      .then((response) => {
        setReturns(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Failed to fetch data:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="page">Loading...</p>;
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>Total Return by Ticker</h1>
        <p>10-year performance across 30 tracked stocks</p>
      </div>
      <table className="data-table">
        <thead>
          <tr>
            <th>Ticker</th>
            <th>Starting Price</th>
            <th>Ending Price</th>
            <th>Total Return</th>
          </tr>
        </thead>
        <tbody>
          {returns.map((row) => (
            <tr key={row.ticker}>
              <td className="ticker">{row.ticker}</td>
              <td>${row.starting_price}</td>
              <td>${row.ending_price}</td>
              <td className={row.total_return_pct >= 0 ? "positive" : "negative"}>
                {row.total_return_pct >= 0 ? "+" : ""}{row.total_return_pct}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TotalReturn;