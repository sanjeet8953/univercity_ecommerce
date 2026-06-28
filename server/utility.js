import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: "sanjeetkumar639292@gmail.com",
    pass: "vzbn ipbw epmb dnma",
  },
});
export const sendEmail = async (to, subject, htmlContent) => {
  try {
    await transporter.sendMail({
      from: '"My Shop" <sanjeetkumar639292@gmail.com>',
      to: to,
      cc: "sanjeet639292@gmail.com",
      subject: subject,
      html: htmlContent,
    });
    console.log("Email sent successfully!");
  } catch (error) {
    console.error("Email error:", error);
  }
};
