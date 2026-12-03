
import api from "./api";

// Fetch all security findings from the backend
export const getFindings = async () => {
  const response = await api.get("/findings/");
  return response.data;
};
