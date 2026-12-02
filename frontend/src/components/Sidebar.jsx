
import {
  Shield,
  LayoutDashboard,
  Network,
  ShieldCheck,
  Activity,
  Cloud,
  ClipboardList,
  FileBarChart,
  Settings,
} from "lucide-react";

const navigationItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Network Security", icon: Network },
  { name: "Web Security", icon: ShieldCheck },
  { name: "SOC Monitoring", icon: Activity },
  { name: "Cloud Security", icon: Cloud },
  { name: "Findings", icon: ClipboardList },
  { name: "Reports", icon: FileBarChart },
];

function Sidebar() {
  return (
    <aside className="flex min-h-screen w-64 flex-col bg-[#713724] p-5 text-white">

      {/* Logo */}
      <div className="mb-10 flex items-center gap-3">
        <div className="rounded-xl bg-[#A94F38] p-2">
          <Shield size={28} />
        </div>

        <div>
          <h1 className="text-xl font-bold">CyberShield</h1>
          <p className="text-xs text-orange-200">
            Security Platform
          </p>
        </div>
      </div>

      {/* Navigation */}
      <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-orange-200">
        Main Menu
      </p>

      <nav className="flex flex-col gap-2">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.name === "Dashboard";

          return (
            <div
              key={item.name}
              className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm ${
                isActive
                  ? "bg-[#A94F38] font-semibold text-white"
                  : "text-orange-100 hover:bg-[#85442F]"
              }`}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </div>
          );
        })}
      </nav>

      {/* Settings */}
      <div className="mt-auto border-t border-orange-200/20 pt-5">
        <div className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-orange-100">
          <Settings size={19} />
          <span>Settings</span>
        </div>
      </div>

    </aside>
  );
}

export default Sidebar;
