import api from "./api";

export const submitWebsiteFeedback = async (feedback) => {
  const response = await api.post("/feedback", feedback);
  return response.data;
};
