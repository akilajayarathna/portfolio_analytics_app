import { useState, useEffect } from "react";
import axios from "axios";

function SharpeRatio() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://localhost:8000/insights/sharpe-ratio")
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
        <h1>Sharpe Ratio</h1>
        <p>Return relative to risk — higher is better (simplified, no risk-free rate)</p>
      </div>
      <table className="data-table">
        <thead>
          <tr>
            <th>Ticker</th>
            <th>Sharpe Ratio</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.ticker}>
              <td className="ticker">{row.ticker}</td>
              <td className={row.sharpe_ratio_simplified >= 0 ? "positive" : "negative"}>
                {row.sharpe_ratio_simplified}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default SharpeRatio;