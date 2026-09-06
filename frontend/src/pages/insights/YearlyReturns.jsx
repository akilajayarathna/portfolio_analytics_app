import { useState, useEffect } from "react";
import axios from "axios";

function YearlyReturns() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://localhost:8000/insights/yearly-returns")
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
        <h1>Yearly Returns</h1>
        <p>Year-by-year performance per stock</p>
      </div>
      <table className="data-table">
        <thead>
          <tr>
            <th>Ticker</th>
            <th>Year</th>
            <th>Starting Price</th>
            <th>Ending Price</th>
            <th>Return</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={`${row.ticker}-${row.year}`}>
              <td className="ticker">{row.ticker}</td>
              <td>{row.year}</td>
              <td>${row.starting_price}</td>
              <td>${row.ending_price}</td>
              <td className={row.yearly_return_pct >= 0 ? "positive" : "negative"}>
                {row.yearly_return_pct >= 0 ? "+" : ""}{row.yearly_return_pct}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default YearlyReturns;