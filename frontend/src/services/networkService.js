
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
