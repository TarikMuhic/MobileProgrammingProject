import { sendSms } from "../services/smsService";

const demo = async () => {
  try {
    const result = await sendSms("38762239131", "Your verification code is: 123456");
    console.log("Demo result:", result);
  } catch (err) {
    console.error("Demo failed:", err);
  }
};

demo();