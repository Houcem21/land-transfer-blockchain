import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Register from "./components/Register";
import GetProperty from "./components/GetProperty";
import Transfer from "./components/Transfer";

export default function App() {
  return (
    <BrowserRouter>
      <nav style={{ display: "flex", gap: "20px" }}>
        <Link to="/">Register</Link>
        <Link to="/get">Get Property</Link>
        <Link to="/transfer">Transfer</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/get" element={<GetProperty />} />
        <Route path="/transfer" element={<Transfer />} />
      </Routes>
    </BrowserRouter>
  );
}
