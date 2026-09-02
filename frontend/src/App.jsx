// frontend/src/App.jsx

import { useState, useEffect } from "react";
import axios from "axios";

function App() {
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
    return <p>Loading...</p>;
  }

  return (
    <div>
      <h1>Total Return by Ticker</h1>
      <table>
        <thead>
          <tr>
            <th>Ticker</th>
            <th>Starting Price</th>
            <th>Ending Price</th>
            <th>Total Return %</th>
          </tr>
        </thead>
        <tbody>
          {returns.map((row) => (
            <tr key={row.ticker}>
              <td>{row.ticker}</td>
              <td>{row.starting_price}</td>
              <td>{row.ending_price}</td>
              <td>{row.total_return_pct}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;