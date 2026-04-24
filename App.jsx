import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Client from "./pages/Client";
import AI from "./pages/AI";
import Workflow from "./pages/Workflow";
import ClientSignUp from "./pages/ClientSignUp";
import Studio from "./pages/Studio";
import StudioSignUp from "./pages/StudioSignUp";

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