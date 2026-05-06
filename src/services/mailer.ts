import { Resend } from "resend";
import { config } from "../config";

const resend = new Resend(config.resendApiKey);

interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
}

export async function sendEmail(options: SendEmailOptions): Promise<void> {
  const { error } = await resend.emails.send({
    from: config.fromAddress,
    to: options.to,
    subject: options.subject,
    html: options.html,
  });

  if (error) {
    throw new Error(`Resend delivery failed: ${error.message}`);
  }
}