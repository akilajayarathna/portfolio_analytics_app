import { useState, useEffect } from "react";
import axios from "axios";

function Volatility() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://localhost:8000/insights/volatility")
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
        <h1>Volatility</h1>
        <p>Standard deviation of daily returns — higher means riskier</p>
      </div>
      <table className="data-table">
        <thead>
          <tr>
            <th>Ticker</th>
            <th>Daily Return Volatility</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.ticker}>
              <td className="ticker">{row.ticker}</td>
              <td>{row.daily_return_volatility}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Volatility;