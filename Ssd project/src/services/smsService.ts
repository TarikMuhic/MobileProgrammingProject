import axios from "axios";
import "dotenv/config";

const INFOBIP_BASE_URL = process.env.INFOBIP_BASE_URL!;
const INFOBIP_API_KEY = process.env.INFOBIP_API_KEY!;

if (!INFOBIP_BASE_URL || !INFOBIP_API_KEY) {
  throw new Error("INFOBIP_BASE_URL or INFOBIP_API_KEY not set in .env");
}

// Create Axios client
const client = axios.create({
  baseURL: INFOBIP_BASE_URL,
  headers: {
    Authorization: `App ${INFOBIP_API_KEY}`,
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export const sendSms = async (to: string, text: string) => {
  const payload = {
    messages: [
      {
        destinations: [{ to }],
        sender: "SSDProject", // Must be registered with Infobip
        content: { text },
      },
    ],
  };

  try {
    const response = await client.post("/sms/3/messages", payload);
    console.log("SMS sent successfully:", response.data);
    return response.data;
  } catch (error: any) {
    console.error(
      "SMS sending failed:",
      error.response?.data || error.message
    );
    throw error;
  }
};