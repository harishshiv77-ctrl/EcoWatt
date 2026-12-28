
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Appliances from "./pages/Appliances";
import EnergyUsage from "./pages/EnergyUsage";
import BillEstimator from "./pages/BillEstimator";
import CarbonFootprint from "./pages/CarbonFootprint";
import Suggestions from "./pages/Suggestions";

import AppLayout from "./components/AppLayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public pages */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Dashboard keeps its existing sidebar */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Other pages use the shared sidebar */}
        <Route element={<AppLayout />}>
          <Route path="/appliances" element={<Appliances />} />
          <Route path="/energyusage" element={<EnergyUsage />} />
          <Route path="/bill" element={<BillEstimator />} />
          <Route path="/carbon" element={<CarbonFootprint />} />
          <Route path="/suggestions" element={<Suggestions />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
