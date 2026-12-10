
import { useEffect, useState } from "react";
import {
  Network,
  Search,
  RefreshCw,
  ShieldCheck,
  Server,
  Clock,
  AlertCircle,
} from "lucide-react";

import {
  startNetworkScan,
  getNetworkScanHistory,
} from "../services/networkService";

function NetworkSecurity() {
  const [target, setTarget] = useState("127.0.0.1");
  const [scanResults, setScanResults] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchHistory = async () => {
    try {
      setHistoryLoading(true);

      const data = await getNetworkScanHistory();

      setHistory(data);
    } catch (err) {
      console.error("History error:", err);
      setError("Unable to load scan history.");
    } finally {
      setHistoryLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleScan = async (event) => {
    event.preventDefault();

    if (!target.trim()) {
      setError("Please enter an authorized target IP.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setScanResults(null);

      const data = await startNetworkScan(target.trim());

      setScanResults(data);

      await fetchHistory();
    } catch (err) {
      console.error("Scan error:", err);

      setError(
        err.response?.data?.detail ||
        "Network scan failed. Check the backend connection."
      );
    } finally {
      setLoading(false);
    }
  };

  const getPortStyle = (state) => {
    const styles = {
      open: "bg-green-100 text-green-700",
      closed: "bg-gray-100 text-gray-700",
      filtered: "bg-orange-100 text-orange-700",
    };

    return styles[state] || "bg-gray-100 text-gray-700";
  };

  return (
    <div className="min-h-screen bg-[#F8E8DC] p-8">

      {/* Page Heading */}
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[#A94F38] p-3 text-white">
            <Network size={26} />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-[#713724]">
              Network Security
            </h1>

            <p className="text-sm text-[#8B6B5D]">
              Discover hosts, ports and network services.
            </p>
          </div>
        </div>
      </div>

      {/* Scanner */}
      <div className="mb-8 rounded-xl border border-[#D8A58E]/40 bg-[#FFF9F4] p-6 shadow-sm">

        <h2 className="mb-2 text-xl font-bold text-[#713724]">
          Network Scanner
        </h2>

        <p className="mb-5 text-sm text-[#8B6B5D]">
          Scan an explicitly authorized IPv4 target.
          Currently, localhost is authorized by default.
        </p>

        <form
          onSubmit={handleScan}
          className="flex flex-col gap-3 sm:flex-row"
        >
          <div className="flex flex-1 items-center gap-3 rounded-lg border border-[#D8A58E]/50 bg-[#F8E8DC] px-4 py-3">
            <Search size={19} className="text-[#A94F38]" />

            <input
              type="text"
              value={target}
              onChange={(event) => setTarget(event.target.value)}
              placeholder="Enter target IP address"
              className="w-full bg-transparent text-sm text-[#713724] outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#A94F38] px-6 py-3 text-sm font-semibold text-white hover:bg-[#85442F] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <RefreshCw size={17} className="animate-spin" />
                Scanning...
              </>
            ) : (
              <>
                <Search size={17} />
                Scan Network
              </>
            )}
          </button>
        </form>

        {error && (
          <div className="mt-4 flex items-start gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-700">
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Scan Results */}
      {scanResults && (
        <>
          <div className="mb-8 rounded-xl border border-[#D8A58E]/40 bg-[#FFF9F4] p-6 shadow-sm">

          <div className="mb-5 flex items-center gap-2">
            <ShieldCheck size={22} className="text-[#A94F38]" />

            <h2 className="text-xl font-bold text-[#713724]">
              Scan Results
            </h2>
          </div>

          <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">

            <div className="rounded-lg bg-[#F8E8DC] p-4">
              <p className="text-xs text-[#8B6B5D]">Target</p>
              <p className="mt-2 font-bold text-[#713724]">
                {scanResults.target}
              </p>
            </div>

            <div className="rounded-lg bg-[#F8E8DC] p-4">
              <p className="text-xs text-[#8B6B5D]">Host Status</p>
              <p className="mt-2 font-bold capitalize text-[#713724]">
                {scanResults.host_status}
              </p>
            </div>

            <div className="rounded-lg bg-[#F8E8DC] p-4">
              <p className="text-xs text-[#8B6B5D]">Ports Checked</p>
              <p className="mt-2 font-bold text-[#713724]">
                {scanResults.total_ports_checked}
              </p>
            </div>

          </div>

          <h3 className="mb-3 font-bold text-[#713724]">
            Detected Ports
          </h3>

          {scanResults.ports.length === 0 ? (
            <p className="text-sm text-[#8B6B5D]">
              No port records returned by Nmap.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">

                <thead>
                  <tr className="border-b border-[#D8A58E]/40 text-[#8B6B5D]">
                    <th className="px-4 py-3">Port</th>
                    <th className="px-4 py-3">Protocol</th>
                    <th className="px-4 py-3">Service</th>
                    <th className="px-4 py-3">State</th>
                  </tr>
                </thead>

                <tbody>
                  {scanResults.ports.map((port) => (
                    <tr
                      key={`${port.port}-${port.protocol}`}
                      className="border-b border-[#D8A58E]/20"
                    >
                      <td className="px-4 py-3 font-semibold text-[#713724]">
                        {port.port}
                      </td>

                      <td className="px-4 py-3 text-[#713724]">
                        {port.protocol}
                      </td>

                      <td className="px-4 py-3 text-[#713724]">
                        {port.service}
                      </td>

                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${getPortStyle(port.state)}`}
                        >
                          {port.state}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          )}
        </div>

            {/* Security Risk Analysis */}
            <div className="mb-8 rounded-xl border border-[#D8A58E]/40 bg-[#FFF9F4] p-6 shadow-sm">

            <div className="mb-5 flex items-center gap-2">
              <ShieldCheck size={22} className="text-[#A94F38]" />
              <h2 className="text-xl font-bold text-[#713724]">
                Security Risk Analysis
              </h2>
            </div>

            <p className="mb-5 text-sm text-[#8B6B5D]">
              Risk observations generated from the actual Nmap scan results.
              These observations do not confirm vulnerabilities.
            </p>

            {(() => {
              const analysis = scanResults.analysis || [];

              const high = analysis.filter(
                (item) => item.risk === "High"
              ).length;

              const medium = analysis.filter(
                (item) => item.risk === "Medium"
              ).length;

              const informational = analysis.filter(
                (item) => item.risk === "Informational"
              ).length;

              return (
                <>
                  <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">

                    <div className="rounded-lg bg-red-50 p-4">
                      <p className="text-xs text-red-600">High Risk</p>
                      <p className="mt-2 text-2xl font-bold text-red-700">
                        {high}
                      </p>
                    </div>

                    <div className="rounded-lg bg-orange-50 p-4">
                      <p className="text-xs text-orange-600">Medium Risk</p>
                      <p className="mt-2 text-2xl font-bold text-orange-700">
                        {medium}
                      </p>
                    </div>

                    <div className="rounded-lg bg-blue-50 p-4">
                      <p className="text-xs text-blue-600">Informational</p>
                      <p className="mt-2 text-2xl font-bold text-blue-700">
                        {informational}
                      </p>
                    </div>

                  </div>

                  {analysis.length === 0 ? (
                    <p className="py-5 text-center text-sm text-[#8B6B5D]">
                      No security observations were generated.
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {analysis.map((item) => (
                        <div
                          key={`${item.port}-${item.protocol}`}
                          className="rounded-lg border border-[#D8A58E]/40 p-5"
                        >
                          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">

                            <div>
                              <h3 className="font-bold text-[#713724]">
                                {item.title}
                              </h3>

                              <p className="mt-1 text-xs text-[#8B6B5D]">
                                Port {item.port} / {item.protocol} / {item.service}
                              </p>
                            </div>

                            <span
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${getRiskStyle(item.risk)}`}
                            >
                              {item.risk}
                            </span>

                          </div>

                          <div className="mb-3">
                            <p className="mb-1 text-xs font-semibold uppercase text-[#8B6B5D]">
                              Risk Explanation
                            </p>

                            <p className="text-sm text-[#292725]">
                              {item.reason}
                            </p>
                          </div>

                          <div className="mb-3">
                            <p className="mb-1 text-xs font-semibold uppercase text-[#8B6B5D]">
                              Detection Evidence
                            </p>

                            <p className="text-sm text-[#292725]">
                              {item.evidence || "No additional service evidence available."}
                            </p>
                          </div>

                          <div className="rounded-lg bg-[#F8E8DC] p-4">
                            <p className="mb-1 text-xs font-semibold uppercase text-[#713724]">
                              Recommended Action
                            </p>

                            <p className="text-sm text-[#713724]">
                              {item.recommendation}
                            </p>
                          </div>

                        </div>
                      ))}
                    </div>
                  )}
                </>
              );
            })()}

          </div>
        </>
      )}


      {/* Scan History */}
      <div className="rounded-xl border border-[#D8A58E]/40 bg-[#FFF9F4] p-6 shadow-sm">

        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-[#713724]">
              Scan History
            </h2>

            <p className="mt-1 text-sm text-[#8B6B5D]">
              Previously recorded network scans.
            </p>
          </div>

          <button
            onClick={fetchHistory}
            disabled={historyLoading}
            className="rounded-lg p-2 text-[#A94F38] hover:bg-[#F8E8DC] disabled:opacity-50"
            title="Refresh history"
          >
            <RefreshCw size={19} />
          </button>
        </div>

        {historyLoading ? (
          <p className="py-5 text-center text-sm text-[#8B6B5D]">
            Loading scan history...
          </p>
        ) : history.length === 0 ? (
          <p className="py-5 text-center text-sm text-[#8B6B5D]">
            No previous scans available.
          </p>
        ) : (
          <div className="space-y-3">
            {history.map((scan) => (
              <div
                key={scan.id}
                className="flex flex-col justify-between gap-3 rounded-lg border border-[#D8A58E]/30 p-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-[#F8E8DC] p-2">
                    <Server size={20} className="text-[#A94F38]" />
                  </div>

                  <div>
                    <p className="font-semibold text-[#713724]">
                      {scan.target}
                    </p>

                    <p className="mt-1 flex items-center gap-1 text-xs text-[#8B6B5D]">
                      <Clock size={13} />
                      {new Date(scan.created_at).toLocaleString()}
                    </p>

                    <p className="mt-1 text-xs text-[#8B6B5D]">
                      {scan.ports.length} port records · {scan.total_ports_checked} ports checked
                    </p>
                  </div>
                </div>

                <span className="w-fit rounded-full bg-green-100 px-3 py-1 text-xs font-semibold capitalize text-green-700">
                  {scan.host_status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}

const getRiskStyle = (risk) => {
  const styles = {
    High: "bg-red-100 text-red-700",
    Medium: "bg-orange-100 text-orange-700",
    Low: "bg-green-100 text-green-700",
    Informational: "bg-blue-100 text-blue-700",
  };

  return styles[risk] || "bg-gray-100 text-gray-700";
};

export default NetworkSecurity;
