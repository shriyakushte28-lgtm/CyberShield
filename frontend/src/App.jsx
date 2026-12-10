
import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import NetworkSecurity from "./pages/NetworkSecurity";
import NetworkComparison from "./pages/NetworkComparison";
import Findings from "./pages/Findings";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  return (
    <div className="flex min-h-screen bg-[#F8E8DC]">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <main className="min-w-0 flex-1">
        <Header />

        {activePage === "Dashboard" && <Dashboard />}

        {activePage === "Network Security" && <NetworkSecurity />}

        {activePage === "Network Comparison" && <NetworkComparison />}

        {activePage === "Findings" && <Findings />}
      </main>
    </div>
  );
}

export default App;
