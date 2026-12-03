
import { useEffect, useState } from "react";

import {
  Network,
  ShieldCheck,
  Activity,
  Cloud,
  AlertTriangle,
  Shield,
  RefreshCw,
} from "lucide-react";

import { getFindings } from "../services/findingsService";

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
  const [findings, setFindings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  // Fetch findings from FastAPI
  useEffect(() => {
    const fetchFindings = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getFindings();

        setFindings(data);
      } catch (err) {
        console.error("Error fetching findings:", err);

        setError(
          err.response?.data?.detail ||
          err.message ||
          "Unable to load security findings."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchFindings();
  }, [refreshKey]);

  // Calculate dashboard statistics
  const totalFindings = findings.length;

  const openFindings = findings.filter(
    (finding) => finding.status === "Open"
  ).length;

  const highRiskFindings = findings.filter(
    (finding) =>
      finding.severity === "Critical" ||
      finding.severity === "High"
  ).length;

  const getSeverityStyle = (severity) => {
    const styles = {
      Critical: "bg-red-100 text-red-700",
      High: "bg-orange-100 text-orange-700",
      Medium: "bg-blue-100 text-blue-700",
      Low: "bg-green-100 text-green-700",
    };

    return styles[severity] || "bg-gray-100 text-gray-700";
  };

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
            <p className="text-sm text-orange-100">Total Findings</p>
            <AlertTriangle size={23} />
          </div>

          <h2 className="mt-4 text-3xl font-bold">
            {loading ? "..." : totalFindings}
          </h2>

          <p className="mt-1 text-xs text-orange-100">
            Recorded security findings
          </p>
        </div>

        <div className="rounded-xl bg-[#713724] p-6 text-white shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-orange-100">Open Findings</p>
            <Activity size={23} />
          </div>

          <h2 className="mt-4 text-3xl font-bold">
            {loading ? "..." : openFindings}
          </h2>

          <p className="mt-1 text-xs text-orange-100">
            Findings awaiting resolution
          </p>
        </div>

        <div className="rounded-xl border border-[#D8A58E]/40 bg-[#FFF9F4] p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#713724]">High-Risk Findings</p>
            <Shield size={23} className="text-[#A94F38]" />
          </div>

          <h2 className="mt-4 text-3xl font-bold text-[#A94F38]">
            {loading ? "..." : highRiskFindings}
          </h2>

          <p className="mt-1 text-xs text-[#8B6B5D]">
            Critical and High severity
          </p>
        </div>

      </div>

      {/* Security Modules */}
      <div className="mb-5">
        <h2 className="text-xl font-bold text-[#713724]">
          Security Modules
        </h2>

        <p className="mt-1 text-sm text-[#8B6B5D]">
          Explore the four core security areas.
        </p>
      </div>

      <div className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-2">

        {securityModules.map((module) => {
          const Icon = module.icon;

          return (
            <div
              key={module.title}
              className="rounded-xl border border-[#D8A58E]/40 bg-[#FFF9F4] p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-4 rounded-xl bg-[#F8E8DC] p-3 w-fit">
                <Icon size={25} className="text-[#A94F38]" />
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

      {/* Recent Findings */}
      <div className="rounded-xl border border-[#D8A58E]/40 bg-[#FFF9F4] p-6 shadow-sm">

        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-[#713724]">
              Recent Security Findings
            </h2>

            <p className="mt-1 text-sm text-[#8B6B5D]">
              Findings retrieved from the CyberShield database.
            </p>
          </div>

          <button
            onClick={() => setRefreshKey((previous) => previous + 1)}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg bg-[#A94F38] px-3 py-2 text-sm text-white hover:bg-[#85442F] disabled:opacity-50"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {loading ? (
          <p className="py-6 text-center text-sm text-[#8B6B5D]">
            Loading security findings...
          </p>
        ) : error ? (
          <div className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
            <p>Failed to load findings: {error}</p>

            <button
              onClick={() => setRefreshKey((previous) => previous + 1)}
              className="mt-3 font-semibold underline"
            >
              Try again
            </button>
          </div>
        ) : findings.length === 0 ? (
          <p className="py-6 text-center text-sm text-[#8B6B5D]">
            No security findings recorded yet.
          </p>
        ) : (
          <div className="space-y-3">

            {findings.map((finding) => (
              <div
                key={finding.id}
                className="flex flex-col justify-between gap-3 rounded-lg border border-[#D8A58E]/30 p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <h3 className="font-semibold text-[#713724]">
                    {finding.title}
                  </h3>

                  <p className="mt-1 text-sm text-[#8B6B5D]">
                    {finding.module} Module · {finding.status}
                  </p>

                  {finding.description && (
                    <p className="mt-2 text-xs text-[#8B6B5D]">
                      {finding.description}
                    </p>
                  )}
                </div>

                <span
                  className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${getSeverityStyle(finding.severity)}`}
                >
                  {finding.severity}
                </span>
              </div>
            ))}

          </div>
        )}

      </div>

    </div>
  );
}

export default Dashboard;
