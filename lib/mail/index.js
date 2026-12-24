import "server-only";
import nodemailer from "nodemailer";

// Email goes out through Google Workspace, which hosts digitanotion.com.ng.
// EMAIL_PASSWORD is a Google app password for SMTP_USER, not its normal password.
// Set SMTP_HOST, SMTP_PORT and SMTP_USER to use a different mailbox.
const port = Number(process.env.SMTP_PORT) || 465;
const user = process.env.SMTP_USER || "hello@digitanotion.com.ng";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port,
  secure: port === 465,
  auth: { user, pass: process.env.EMAIL_PASSWORD },
});

/** Sends one email. Throws if the mail server does not accept it. */
export async function sendEmail(to, subject, html, { replyTo, text } = {}) {
  try {
    return await transporter.sendMail({
      from: { name: "Digitanotion", address: user },
      to,
      replyTo,
      subject,
      html,
      text,
    });
  } catch (error) {
    console.error("Error sending email:", error);
    throw error;
  }
}
