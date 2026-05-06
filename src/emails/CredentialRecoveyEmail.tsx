import {
  Body,
  Button,
  Container,
  Font,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Section,
  Text,
} from "@react-email/components";
import * as React from "react";

interface CredentialRecoveryEmailProps {
  resetUrl: string;
  logoUrl: string;
}

export function CredentialRecoveryEmail({
  resetUrl,
  logoUrl,
}: CredentialRecoveryEmailProps) {
  return (
    <Html>
      <Head>
        <Font
          fontFamily="Inter"
          fallbackFontFamily="Helvetica"
          webFont={{
            url: "https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiJ-Ek-_EeA.woff2",
            format: "woff2",
          }}
          fontWeight={400}
          fontStyle="normal"
        />
        <Font
          fontFamily="Inter"
          fallbackFontFamily="Helvetica"
          webFont={{
            url: "https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuI6fAZ9hiJ-Ek-_EeA.woff2",
            format: "woff2",
          }}
          fontWeight={600}
          fontStyle="normal"
        />
      </Head>
      <Body style={body}>
        {/*
          Preview text — single hidden span, no whitespace padding.
          Keeps rendered HTML small and avoids Gmail clipping.
        */}
        <span style={previewText}>
          Reset your Agora password — link expires in 30 minutes.
        </span>

        <Container style={container}>

          {/* Header */}
          <Section style={header}>
            <Img
              src={logoUrl}
              alt="Agora"
              width={60}
              height={60}
              style={logoImg}
            />
          </Section>

          {/* Card */}
          <Section style={card}>
            <Heading style={heading}>Reset your password</Heading>

            <Text style={paragraph}>
              We received a request to reset the password for your Agora
              account. Click the button below to choose a new one.
            </Text>

            <Text style={paragraph}>
              This link expires in{" "}
              <strong style={strong}>30 minutes</strong> and can only be
              used once.
            </Text>

            <Section style={buttonWrap}>
              <Button style={button} href={resetUrl}>
                Reset my password
              </Button>
            </Section>

            <Hr style={divider} />

            <Text style={muted}>
              If you didn't request a password reset, you can safely ignore
              this email. Your password won't change.
            </Text>
            <Text style={muted}>
              For security, never share this link with anyone.
            </Text>
          </Section>

          <Section style={bottomBar}>
            <Text style={bottomText}>
              © {new Date().getFullYear()} Agora. All rights reserved.
            </Text>
          </Section>

        </Container>
      </Body>
    </Html>
  );
}

export default CredentialRecoveryEmail;

// ─── Styles ────────────────────────────────────────────────────────────────

const TEAL = "#275D79";
const FONT = "'Inter', Helvetica, sans-serif";

const previewText: React.CSSProperties = {
  display: "none",
  overflow: "hidden",
  maxHeight: 0,
  opacity: 0,
};

const body: React.CSSProperties = {
  backgroundColor: "#eef2f4",
  margin: 0,
  padding: "40px 0",
  fontFamily: FONT,
};

const container: React.CSSProperties = {
  maxWidth: "420px",
  margin: "0 auto",
};

const header: React.CSSProperties = {
  backgroundColor: TEAL,
  borderRadius: "10px 10px 0 0",
  padding: "18px 0",
  textAlign: "center",
};

const logoImg: React.CSSProperties = {
  display: "block",
  margin: "0 auto",
  width: "128px !important",
  height: "auto !important",
};

const card: React.CSSProperties = {
  backgroundColor: "#ffffff",
  borderRadius: "0 0 10px 10px",
  padding: "32px 36px 28px",
};

const heading: React.CSSProperties = {
  color: TEAL,
  fontFamily: FONT,
  fontSize: "20px",
  fontWeight: 600,
  letterSpacing: "-0.3px",
  margin: "0 0 6px",
};

const paragraph: React.CSSProperties = {
  color: "#4a6572",
  fontFamily: FONT,
  fontSize: "14px",
  lineHeight: "1.7",
  margin: "0 0 14px",
};

const strong: React.CSSProperties = {
  color: TEAL,
  fontWeight: 600,
};

const buttonWrap: React.CSSProperties = {
  textAlign: "center",
  margin: "24px 0",
};

const button: React.CSSProperties = {
  backgroundColor: TEAL,
  borderRadius: "7px",
  color: "#ffffff",
  fontFamily: FONT,
  fontSize: "14px",
  fontWeight: 600,
  letterSpacing: "0.2px",
  padding: "12px 28px",
  textDecoration: "none",
};

const divider: React.CSSProperties = {
  borderColor: "#e2eaed",
  margin: "20px 0",
};

const muted: React.CSSProperties = {
  color: "#92aab5",
  fontFamily: FONT,
  fontSize: "12px",
  lineHeight: "1.6",
  margin: "0 0 6px",
};

const bottomBar: React.CSSProperties = {
  padding: "14px 0 0",
  textAlign: "center",
};

const bottomText: React.CSSProperties = {
  color: "#a0b8c1",
  fontFamily: FONT,
  fontSize: "11px",
  margin: 0,
};