import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import TotalReturn from "./pages/insights/TotalReturn";
import YearlyReturns from "./pages/insights/YearlyReturns";
import Volatility from "./pages/insights/Volatility";
import SharpeRatio from "./pages/insights/SharpeRatio";
import MaxDrawdown from "./pages/insights/MaxDrawdown";
import MovingAverage from "./pages/insights/MovingAverage";
import "./index.css";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Navigate to="/insights/total-return" replace />} />
          <Route path="insights/total-return" element={<TotalReturn />} />
          <Route path="insights/yearly-returns" element={<YearlyReturns />} />
          <Route path="insights/volatility" element={<Volatility />} />
          <Route path="insights/sharpe-ratio" element={<SharpeRatio />} />
          <Route path="insights/max-drawdown" element={<MaxDrawdown />} />
          <Route path="insights/moving-average" element={<MovingAverage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;