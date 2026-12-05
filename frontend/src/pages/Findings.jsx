
import { useEffect, useState } from "react";
import {
  ClipboardList,
  RefreshCw,
  AlertCircle,
  ShieldAlert,
  Search,
} from "lucide-react";

import { getFindings } from "../services/findingsService";

function Findings() {
  const [findings, setFindings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [severityFilter, setSeverityFilter] = useState("All");
  const [moduleFilter, setModuleFilter] = useState("All");

  const fetchFindings = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getFindings();
      setFindings(data);
    } catch (err) {
      console.error("Findings error:", err);
      setError(
        err.response?.data?.detail ||
        "Unable to load security findings."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFindings();
  }, []);

  const filteredFindings = findings.filter((finding) => {
    const matchesSearch =
      finding.title.toLowerCase().includes(search.toLowerCase()) ||
      (finding.description || "").toLowerCase().includes(search.toLowerCase());

    const matchesSeverity =
      severityFilter === "All" ||
      finding.severity === severityFilter;

    const matchesModule =
      moduleFilter === "All" ||
      finding.module === moduleFilter;

    return matchesSearch && matchesSeverity && matchesModule;
  });

  const severityCounts = {
    Critical: findings.filter((f) => f.severity === "Critical").length,
    High: findings.filter((f) => f.severity === "High").length,
    Medium: findings.filter((f) => f.severity === "Medium").length,
    Low: findings.filter((f) => f.severity === "Low").length,
  };

  const getSeverityStyle = (severity) => {
    const styles = {
      Critical: "bg-purple-100 text-purple-700",
      High: "bg-red-100 text-red-700",
      Medium: "bg-orange-100 text-orange-700",
      Low: "bg-green-100 text-green-700",
    };

    return styles[severity] || "bg-gray-100 text-gray-700";
  };

  const getModuleStyle = (module) => {
    const styles = {
      Network: "bg-blue-100 text-blue-700",
      Web: "bg-purple-100 text-purple-700",
      SOC: "bg-orange-100 text-orange-700",
      Cloud: "bg-green-100 text-green-700",
    };

    return styles[module] || "bg-gray-100 text-gray-700";
  };

  return (
    <div className="min-h-screen bg-[#F8E8DC] p-8">

      {/* Heading */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[#A94F38] p-3 text-white">
            <ClipboardList size={26} />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-[#713724]">
              Security Findings
            </h1>

            <p className="text-sm text-[#8B6B5D]">
              Review and investigate security observations across CyberShield.
            </p>
          </div>
        </div>

        <button
          onClick={fetchFindings}
          disabled={loading}
          className="flex items-center gap-2 rounded-lg bg-[#A94F38] px-4 py-3 text-sm font-semibold text-white hover:bg-[#85442F] disabled:opacity-60"
        >
          <RefreshCw size={17} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="mb-6 flex items-center gap-2 rounded-lg bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      {/* Severity Summary */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {Object.entries(severityCounts).map(([severity, count]) => (
          <div
            key={severity}
            className="rounded-xl border border-[#D8A58E]/40 bg-[#FFF9F4] p-5 shadow-sm"
          >
            <p className="text-sm text-[#8B6B5D]">
              {severity} Findings
            </p>

            <p className="mt-2 text-3xl font-bold text-[#713724]">
              {loading ? "—" : count}
            </p>
          </div>
        ))}

      </div>

      {/* Search and Filters */}
      <div className="mb-6 rounded-xl border border-[#D8A58E]/40 bg-[#FFF9F4] p-5 shadow-sm">

        <div className="flex flex-col gap-4 lg:flex-row">

          <div className="flex flex-1 items-center gap-3 rounded-lg border border-[#D8A58E]/50 bg-[#F8E8DC] px-4 py-3">
            <Search size={18} className="text-[#A94F38]" />

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search findings..."
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>

          <select
            value={severityFilter}
            onChange={(event) => setSeverityFilter(event.target.value)}
            className="rounded-lg border border-[#D8A58E]/50 bg-[#F8E8DC] px-4 py-3 text-sm text-[#713724] outline-none"
          >
            <option value="All">All Severities</option>
            <option value="Critical">Critical</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

          <select
            value={moduleFilter}
            onChange={(event) => setModuleFilter(event.target.value)}
            className="rounded-lg border border-[#D8A58E]/50 bg-[#F8E8DC] px-4 py-3 text-sm text-[#713724] outline-none"
          >
            <option value="All">All Modules</option>
            <option value="Network">Network</option>
            <option value="Web">Web</option>
            <option value="SOC">SOC</option>
            <option value="Cloud">Cloud</option>
          </select>

        </div>
      </div>

      {/* Findings List */}
      <div className="rounded-xl border border-[#D8A58E]/40 bg-[#FFF9F4] p-6 shadow-sm">

        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-[#713724]">
              All Findings
            </h2>

            <p className="mt-1 text-sm text-[#8B6B5D]">
              {loading
                ? "Loading findings..."
                : `${filteredFindings.length} of ${findings.length} findings`}
            </p>
          </div>

          <ShieldAlert size={24} className="text-[#A94F38]" />
        </div>

        {loading ? (
          <p className="py-10 text-center text-sm text-[#8B6B5D]">
            Loading security findings...
          </p>
        ) : filteredFindings.length === 0 ? (
          <p className="py-10 text-center text-sm text-[#8B6B5D]">
            No matching security findings found.
          </p>
        ) : (
          <div className="space-y-4">

            {filteredFindings.map((finding) => (
              <div
                key={finding.id}
                className="rounded-lg border border-[#D8A58E]/40 p-5"
              >

                <div className="mb-3 flex flex-wrap items-center justify-between gap-3">

                  <div>
                    <p className="mb-1 text-xs text-[#8B6B5D]">
                      Finding #{finding.id}
                    </p>

                    <h3 className="font-bold text-[#713724]">
                      {finding.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${getSeverityStyle(finding.severity)}`}
                    >
                      {finding.severity}
                    </span>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${getModuleStyle(finding.module)}`}
                    >
                      {finding.module}
                    </span>

                    <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
                      {finding.status}
                    </span>
                  </div>

                </div>

                <p className="whitespace-pre-line text-sm leading-6 text-[#5F5049]">
                  {finding.description || "No description available."}
                </p>

              </div>
            ))}

          </div>
        )}

      </div>

    </div>
  );
}

export default Findings;
