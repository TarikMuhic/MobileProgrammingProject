import axios, { AxiosInstance } from "axios";

export const createHttpClient = (baseURL: string, apiKey: string): AxiosInstance => {
  return axios.create({
    baseURL,
    headers: {
      "Authorization": `App ${apiKey}`, // Infobip uses App <API_KEY>
      "Content-Type": "application/json",
      Accept: "application/json",
    },
  });
};