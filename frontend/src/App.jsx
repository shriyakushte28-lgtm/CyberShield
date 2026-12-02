
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <div className="flex min-h-screen bg-[#F8E8DC]">

      {/* Left Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="min-w-0 flex-1">

        {/* Top Header */}
        <Header />

        {/* Dashboard Page */}
        <Dashboard />

      </main>

    </div>
  );
}

export default App;
