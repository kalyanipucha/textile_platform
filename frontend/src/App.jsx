import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Donate from "./pages/Donate";
import Sell from "./pages/Sell";
import AI from "./pages/AI";
import Chatbot from "./pages/Chatbot";
import NGOs from "./pages/NGOs";
import Impact from "./pages/Impact";

function App() {
  return (
    <Router>
      {/* Navbar will show on every page */}
      <Navbar />

      {/* Page content based on route */}
      <Routes>
        <Route path="/" element={<Donate />} />
        <Route path="/donate" element={<Donate />} />
        <Route path="/sell" element={<Sell />} />
        <Route path="/ai" element={<AI />} />
        <Route path="/chatbot" element={<Chatbot />} />
        <Route path="/ngos" element={<NGOs />} />
        <Route path="/impact" element={<Impact />} />
      </Routes>

      {/* Footer will show on every page */}
      <Footer />
    </Router>
  );
}

export default App;
