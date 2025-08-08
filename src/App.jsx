import "./App.css";
import MyNavbar from "./components/MyNavbar";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import WelcomePage from "./pages/WelcomePage";
import ClientPage from "./pages/ClientPage";
import FatturePage from "./pages/FatturePage";

function App() {
  return (
    <Router>
      <MyNavbar />
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/auth/login" element={<LoginPage />} />
        <Route path="/homepage" element={<HomePage />} />
        <Route path="/client" element={<ClientPage />} />
        <Route path="/fatture" element={<FatturePage />} />
      </Routes>
    </Router>
  );
}

export default App;
