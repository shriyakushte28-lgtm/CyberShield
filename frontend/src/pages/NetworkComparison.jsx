
import { useEffect, useState } from "react";
import { GitCompareArrows, RefreshCw, AlertCircle } from "lucide-react";

import {
  getNetworkScanHistory,
  compareNetworkScans,
} from "../services/networkService";

function NetworkComparison() {
  const [history, setHistory] = useState([]);
  const [olderScanId, setOlderScanId] = useState("");
  const [newerScanId, setNewerScanId] = useState("");

  const [comparison, setComparison] = useState(null);
  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchHistory = async () => {
    try {
      setHistoryLoading(true);
      setError("");

      const data = await getNetworkScanHistory();
      setHistory(data);
    } catch (err) {
      setError(
        err.response?.data?.detail || "Unable to load scan history."
      );
    } finally {
      setHistoryLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleCompare = async () => {
    if (!olderScanId || !newerScanId) {
      setError("Please select both scans.");
      return;
    }

    if (olderScanId === newerScanId) {
      setError("Please select two different scans.");
      return;
    }

    setLoading(true);
    setError("");
    setComparison(null);

    try {
      const data = await compareNetworkScans(
        olderScanId,
        newerScanId
      );

      setComparison(data);
    } catch (err) {
      setError(
        err.response?.data?.detail || "Unable to compare scans."
      );
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString();
  };

  if (historyLoading) {
    return (
      <div className="p-8 text-[#713724]">
        Loading scan history...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8E8DC] p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#292725]">
          Network Scan Comparison
        </h1>

        <p className="mt-2 text-sm text-[#8B6B5D]">
          Compare historical scans and identify network changes.
        </p>
      </div>

      {/* Scan Selection */}
      <div className="mb-8 rounded-xl border border-[#E8D1C3] bg-[#FFF9F4] p-6 shadow-sm">
        <h2 className="mb-5 text-lg font-semibold text-[#713724]">
          Select Scans
        </h2>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-[#292725]">
              Older Scan
            </label>

            <select
              value={olderScanId}
              onChange={(e) => setOlderScanId(e.target.value)}
              className="w-full rounded-lg border border-[#D8A58E] bg-white p-3 text-sm"
            >
              <option value="">Select older scan</option>

              {history.map((scan) => (
                <option key={scan.id} value={scan.id}>
                  Scan #{scan.id} — {scan.target} —{" "}
                  {formatDate(scan.created_at)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#292725]">
              Newer Scan
            </label>

            <select
              value={newerScanId}
              onChange={(e) => setNewerScanId(e.target.value)}
              className="w-full rounded-lg border border-[#D8A58E] bg-white p-3 text-sm"
            >
              <option value="">Select newer scan</option>

              {history.map((scan) => (
                <option key={scan.id} value={scan.id}>
                  Scan #{scan.id} — {scan.target} —{" "}
                  {formatDate(scan.created_at)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          onClick={handleCompare}
          disabled={loading || history.length < 2}
          className="mt-6 flex items-center gap-2 rounded-lg bg-[#A94F38] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#713724] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <RefreshCw size={17} className="animate-spin" />
          ) : (
            <GitCompareArrows size={17} />
          )}

          {loading ? "Comparing..." : "Compare Scans"}
        </button>

        {history.length < 2 && (
          <p className="mt-3 text-sm text-[#8B6B5D]">
            At least two saved scans are required.
          </p>
        )}
      </div>

      {/* Error */}
      {error && (
        <div className="mb-6 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      {/* Comparison Results */}
      {comparison && (
        <>
          <div className="mb-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: "Newly Opened",
                value: comparison.summary.newly_opened_count,
                color: "text-red-600",
              },
              {
                label: "Closed Ports",
                value: comparison.summary.closed_ports_count,
                color: "text-green-700",
              },
              {
                label: "Service Changes",
                value: comparison.summary.service_changes_count,
                color: "text-orange-600",
              },
              {
                label: "Total Changes",
                value: comparison.summary.total_changes,
                color: "text-[#713724]",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[#E8D1C3] bg-[#FFF9F4] p-5 shadow-sm"
              >
                <p className="text-sm text-[#8B6B5D]">
                  {item.label}
                </p>

                <p className={`mt-3 text-3xl font-bold ${item.color}`}>
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mb-6 rounded-xl border border-[#E8D1C3] bg-[#FFF9F4] p-5">
            <p className="text-sm text-[#8B6B5D]">
              Comparison target
            </p>

            <p className="mt-1 font-semibold text-[#292725]">
              {comparison.target}
            </p>

            <p className="mt-2 text-xs text-[#8B6B5D]">
              Older scan #{comparison.older_scan_id} → Newer scan #
              {comparison.newer_scan_id}
            </p>
          </div>

          {comparison.summary.total_changes === 0 ? (
            <div className="rounded-xl border border-[#E8D1C3] bg-[#FFF9F4] p-8 text-center">
              <GitCompareArrows
                size={32}
                className="mx-auto mb-3 text-[#A94F38]"
              />

              <h3 className="font-semibold text-[#713724]">
                No Network Changes Detected
              </h3>

              <p className="mt-2 text-sm text-[#8B6B5D]">
                Both scans have the same observed open ports and services.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              <ChangeTable
                title="Newly Opened Ports"
                items={comparison.newly_opened}
              />

              <ChangeTable
                title="Closed Ports"
                items={comparison.closed_ports}
              />

              <div className="rounded-xl border border-[#E8D1C3] bg-[#FFF9F4] p-5">
                <h3 className="mb-4 font-semibold text-[#713724]">
                  Service Changes
                </h3>

                {comparison.service_changes.length === 0 ? (
                  <p className="text-sm text-[#8B6B5D]">
                    No service changes detected.
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="border-b border-[#E8D1C3] text-[#8B6B5D]">
                        <tr>
                          <th className="p-3">Port</th>
                          <th className="p-3">Protocol</th>
                          <th className="p-3">Old Service</th>
                          <th className="p-3">New Service</th>
                        </tr>
                      </thead>

                      <tbody>
                        {comparison.service_changes.map((item) => (
                          <tr
                            key={`${item.port}-${item.protocol}`}
                            className="border-b border-[#F0DED3]"
                          >
                            <td className="p-3">{item.port}</td>
                            <td className="p-3">{item.protocol}</td>
                            <td className="p-3">{item.old_service}</td>
                            <td className="p-3">{item.new_service}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function ChangeTable({ title, items }) {
  return (
    <div className="rounded-xl border border-[#E8D1C3] bg-[#FFF9F4] p-5">
      <h3 className="mb-4 font-semibold text-[#713724]">
        {title}
      </h3>

      {items.length === 0 ? (
        <p className="text-sm text-[#8B6B5D]">
          No changes detected.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#E8D1C3] text-[#8B6B5D]">
              <tr>
                <th className="p-3">Port</th>
                <th className="p-3">Protocol</th>
                <th className="p-3">Service</th>
              </tr>
            </thead>

            <tbody>
              {items.map((item) => (
                <tr
                  key={`${item.port}-${item.protocol}`}
                  className="border-b border-[#F0DED3]"
                >
                  <td className="p-3">{item.port}</td>
                  <td className="p-3">{item.protocol}</td>
                  <td className="p-3">{item.service || "Unknown"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default NetworkComparison;
