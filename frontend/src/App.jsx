import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Cardapio from "./pages/cardapio";
import Admin from "./pages/admin";
import Login from "./pages/login";
import QRCodePage from "./pages/qrcodePage";
import ProtectedRoute from "./pages/protectedRoute";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Cardapio />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={
          <ProtectedRoute>
            <Admin />
          </ProtectedRoute>
        } />
        <Route path="/qrcode" element={<QRCodePage />} />
      </Routes>
    </Router>
  );
}

export default App;