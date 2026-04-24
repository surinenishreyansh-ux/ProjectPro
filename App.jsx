import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./Home.jsx";
import Workflow from "./Workflow.jsx";
import ClientSignUp from "./ClientSignUp.jsx";
import Studio from "./Studio.jsx";
import StudioSignUp from "./StudioSignUp.jsx";
import AI from "./AI.jsx";
import Client from "./Client.jsx";
import Navbar from "./Navbar.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/studio" element={<Studio />} />
        <Route path="/client" element={<Client />} />
        <Route path="/ai" element={<AI />} />
        <Route path="/workflow" element={<Workflow />} />
        <Route path="/client-signup" element={<ClientSignUp />} />
        <Route path="/studio-signup" element={<StudioSignUp />} />
      </Routes>
    </BrowserRouter>
  );
}
