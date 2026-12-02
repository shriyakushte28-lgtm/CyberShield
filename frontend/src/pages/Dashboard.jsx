
import {
  Network,
  ShieldCheck,
  Activity,
  Cloud,
  AlertTriangle,
  Shield,
  ArrowUpRight,
} from "lucide-react";

const securityModules = [
  {
    title: "Network Security",
    description: "Monitor networks, ports and services.",
    icon: Network,
  },
  {
    title: "Web Security",
    description: "Assess web applications for vulnerabilities.",
    icon: ShieldCheck,
  },
  {
    title: "SOC Monitoring",
    description: "Monitor logs, threats and security events.",
    icon: Activity,
  },
  {
    title: "Cloud Security",
    description: "Review cloud configurations and risks.",
    icon: Cloud,
  },
];

function Dashboard() {
  return (
    <div className="min-h-screen bg-[#F8E8DC] p-8">

      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#713724]">
          Welcome to CyberShield
        </h1>

        <p className="mt-2 text-sm text-[#8B6B5D]">
          Your unified cybersecurity assessment and monitoring platform.
        </p>
      </div>

      {/* Overview Cards */}
      <div className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-3">

        <div className="rounded-xl bg-[#A94F38] p-6 text-white shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-orange-100">Security Findings</p>
            <AlertTriangle size={23} />
          </div>

          <h2 className="mt-4 text-3xl font-bold">—</h2>
          <p className="mt-1 text-xs text-orange-100">
            Awaiting security data
          </p>
        </div>

        <div className="rounded-xl bg-[#713724] p-6 text-white shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-orange-100">Active Scans</p>
            <Activity size={23} />
          </div>

          <h2 className="mt-4 text-3xl font-bold">—</h2>
          <p className="mt-1 text-xs text-orange-100">
            Scan integration pending
          </p>
        </div>

        <div className="rounded-xl border border-[#D8A58E]/40 bg-[#FFF9F4] p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#713724]">Platform Status</p>
            <Shield size={23} className="text-[#A94F38]" />
          </div>

          <h2 className="mt-4 text-2xl font-bold text-[#A94F38]">
            Initializing
          </h2>
          <p className="mt-1 text-xs text-[#8B6B5D]">
            Security modules being configured
          </p>
        </div>

      </div>

      {/* Security Modules */}
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-[#713724]">
            Security Modules
          </h2>
          <p className="mt-1 text-sm text-[#8B6B5D]">
            Explore the four core security areas.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

        {securityModules.map((module) => {
          const Icon = module.icon;

          return (
            <div
              key={module.title}
              className="rounded-xl border border-[#D8A58E]/40 bg-[#FFF9F4] p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="rounded-xl bg-[#F8E8DC] p-3">
                  <Icon size={25} className="text-[#A94F38]" />
                </div>

                <ArrowUpRight size={19} className="text-[#A94F38]" />
              </div>

              <h3 className="text-lg font-bold text-[#713724]">
                {module.title}
              </h3>

              <p className="mt-2 text-sm text-[#8B6B5D]">
                {module.description}
              </p>

              <p className="mt-5 text-xs font-semibold text-[#A94F38]">
                Module setup pending
              </p>
            </div>
          );
        })}

      </div>

    </div>
  );
}

export default Dashboard;
