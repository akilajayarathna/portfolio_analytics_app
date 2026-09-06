import { useState, useEffect } from "react";
import axios from "axios";

function MaxDrawdown() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://localhost:8000/insights/max-drawdown")
      .then((response) => {
        setData(response.data);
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
        <h1>Max Drawdown</h1>
        <p>Worst peak-to-trough decline per stock over the full period</p>
      </div>
      <table className="data-table">
        <thead>
          <tr>
            <th>Ticker</th>
            <th>Max Drawdown</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.ticker}>
              <td className="ticker">{row.ticker}</td>
              <td className="negative">{row.max_drawdown_pct}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MaxDrawdown;