import { Hono } from "hono";
import { render } from "@react-email/render";
import { CredentialRecoveryEmail } from "../emails/CredentialRecoveyEmail";
import { sendEmail } from "../services/mailer";
import { config } from "../config";

export const notifications = new Hono();

interface RecoveryEmailBody {
  to: string;
  recovery_token: string;
}

notifications.post("/recovery-email", async (c) => {
  let body: RecoveryEmailBody;

  try {
    body = await c.req.json<RecoveryEmailBody>();
  } catch {
    return c.json({ error: "Invalid JSON body" }, 400);
  }

  const { to, recovery_token } = body;

  if (!to || typeof to !== "string") {
    return c.json({ error: "Missing or invalid field: to" }, 400);
  }
  if (!recovery_token || typeof recovery_token !== "string") {
    return c.json({ error: "Missing or invalid field: recovery_token" }, 400);
  }

  const resetUrl = `${config.resetBaseUrl}?token=${recovery_token}`;
  const logoUrl = "https://i.postimg.cc/2y8S90w1/White-logo.png";

  const html = await render(
    CredentialRecoveryEmail({ resetUrl, logoUrl })
  );

  try {
    await sendEmail({
      to,
      subject: "Reset your Agora password",
      html,
    });
  } catch (err) {
    console.error("[notifications] Failed to send recovery email:", err);
    return c.json({ error: "Failed to deliver email" }, 502);
  }

  return c.json({ message: "Recovery email sent" }, 200);
});