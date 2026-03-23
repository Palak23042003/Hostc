
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Footer from "./component/Footer";
import Navbar from "./component/Navbar";
import Hero from "./Pages/Hero";
import HighSpeedPage from "./Pages/HighSpeedPage";
import ScalabilityPage from "./Pages/ScalabilityPage";
import SecurityPage from "./Pages/Security";
import ControlPanelPage from "./Pages/ControlPanelPage";
import SupportPage from "./Pages/SupportPage";
import UptimePage from "./Pages/UptimePage";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/services/high-speed" element={<HighSpeedPage />} />
        <Route path="/services/scalability" element={<ScalabilityPage />} />
        <Route path="/services/security" element={<SecurityPage />} />
        <Route path="/services/control-panel" element={<ControlPanelPage />} />
        <Route path="/services/support" element={<SupportPage />} />
        <Route path="/services/uptime" element={<UptimePage />} />
      </Routes>

      <Footer/>
  
      {/* <Routes>

      <Route path="/" element={<Footer/>}/>
      
      </Routes> */}
    </BrowserRouter>

  );
}

export default App;