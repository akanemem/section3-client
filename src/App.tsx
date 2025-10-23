// src/App.tsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Report from "./pages/Report";
import TransactionForm from "./pages/TransactionFormPage";
import TransactionEdit from "./components/TransactionEdit";
import Layout from "./components/layout/Layout";
import ReportChart from "./pages/ReportChart"; // ✅ 追加

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/report" element={<Report />} />
          <Route path="/report/:id/edit" element={<TransactionEdit />} />
          <Route path="/form" element={<TransactionForm />} />
          <Route path="/chart" element={<ReportChart />} /> {/* ✅ 追加 */}
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
