import {
  Shield,
  LayoutDashboard,
  Network,
  GitCompareArrows,
  ShieldCheck,
  Activity,
  Cloud,
  ClipboardList,
  FileBarChart,
  Settings,
} from "lucide-react";

const navigationItems = [
  { name: "Dashboard", icon: LayoutDashboard, enabled: true },
  { name: "Network Security", icon: Network, enabled: true },
  { name: "Network Comparison", icon: GitCompareArrows, enabled: true },
  { name: "Web Security", icon: ShieldCheck, enabled: false },
  { name: "SOC Monitoring", icon: Activity, enabled: false },
  { name: "Cloud Security", icon: Cloud, enabled: false },
  { name: "Findings", icon: ClipboardList, enabled: true },
  { name: "Reports", icon: FileBarChart, enabled: false },
];

function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="flex min-h-screen w-64 flex-col bg-[#713724] p-5 text-white">

      <div className="mb-10 flex items-center gap-3">
        <div className="rounded-xl bg-[#A94F38] p-2">
          <Shield size={28} />
        </div>

        <div>
          <h1 className="text-xl font-bold">CyberShield</h1>
          <p className="text-xs text-orange-200">Security Platform</p>
        </div>
      </div>

      <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-orange-200">
        Main Menu
      </p>

      <nav className="flex flex-col gap-2">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.name;

          return (
            <button
              key={item.name}
              type="button"
              disabled={!item.enabled}
              onClick={() => onNavigate(item.name)}
              className={`flex items-center gap-3 rounded-lg px-4 py-3 text-left text-sm transition ${
                isActive
                  ? "bg-[#A94F38] font-semibold text-white"
                  : item.enabled
                    ? "text-orange-100 hover:bg-[#85442F]"
                    : "cursor-not-allowed text-orange-100/40"
              }`}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto border-t border-orange-200/20 pt-5">
        <div className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-orange-100/50">
          <Settings size={19} />
          <span>Settings</span>
        </div>
      </div>

    </aside>
  );
}

export default Sidebar;
