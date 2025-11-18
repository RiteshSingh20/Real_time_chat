import dotenv from "dotenv";
dotenv.config();

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const sender = {
  name: process.env.EMAIL_FROM_NAME,
  email: process.env.EMAIL_FROM
};

export default resend;

console.log("RESEND_API_KEY:", process.env.RESEND_API_KEY);
