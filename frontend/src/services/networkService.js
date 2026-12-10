
import api from "./api";

// Start an authorized network scan
export const startNetworkScan = async (target) => {
  const response = await api.post("/network/scan", { target });
  return response.data;
};

// Retrieve previously saved network scans
export const getNetworkScanHistory = async () => {
  const response = await api.get("/network/history");
  return response.data;
};


 // Compare two saved network scans
export const compareNetworkScans = async (olderScanId, newerScanId) => {
  const response = await api.get(
    `/network/compare/${olderScanId}/${newerScanId}`
  );

  return response.data;
};
