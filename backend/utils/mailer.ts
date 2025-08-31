import nodemailer from "nodemailer~";

export const mailer = nodemailer.createTransport({
  service: "gmail",
  auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
});

export async function sendOtpMail(to: string, otp: string) {
  await mailer.sendMail({
    from: process.env.EMAIL_USER,
    to,
    subject: "Your HD verification code",
    text: `Your OTP is ${otp}. It expires in ${process.env.OTP_TTL_MIN || 5} minutes.`,
  });
}
