const required = (key: string): string => {
  const value = process.env[key];
  if (!value) throw new Error(`Missing required env var: ${key}`);
  return value;
};

export const config = {
  port: Number(process.env.PORT ?? 3001),
  resendApiKey: required("RESEND_API_KEY"),
  fromAddress: process.env.FROM_ADDRESS ?? "Agora <noreply@yourdomain.com>",
  resetBaseUrl: required("RESET_BASE_URL"),
  // Public URL of this service — used to build absolute asset URLs in emails.
  // e.g. http://localhost:3001 in dev, https://notifications.yourdomain.com in prod
  servicePublicUrl: required("SERVICE_PUBLIC_URL"),
};