import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const { name, phone, email, service, message } = await req.json();

    // ── Nodemailer transporter (Gmail) ──────────────────────────────
    // Add these to your .env.local file:
    //   EMAIL_USER=nehaayadavv.2001@gmail.com
    //   EMAIL_PASS=your_gmail_app_password
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS, // Gmail App Password (not your login password)
      },
    });

    // ── Email to Anjana ─────────────────────────────────────────────
    await transporter.sendMail({
      from: `"Anjana PF ESI Website" <${process.env.EMAIL_USER}>`,
      to: "nehaayadavv.2001@gmail.com",
      subject: `📋 New Consultation Request — ${service || "General Enquiry"}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #0B3C5D; padding: 24px 32px; border-radius: 12px 12px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 22px;">New Consultation Request</h1>
            <p style="color: #93c5fd; margin: 6px 0 0; font-size: 14px;">From your website — pf-consultancy.vercel.app</p>
          </div>

          <div style="background: #f8faff; padding: 32px; border: 1px solid #e2e8f0; border-top: none;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; width: 35%;">
                  <strong style="color: #0B3C5D; font-size: 13px;">👤 Name</strong>
                </td>
                <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #334155; font-size: 14px;">
                  ${name}
                </td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0;">
                  <strong style="color: #0B3C5D; font-size: 13px;">📞 Phone</strong>
                </td>
                <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #334155; font-size: 14px;">
                  ${phone}
                </td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0;">
                  <strong style="color: #0B3C5D; font-size: 13px;">📧 Email</strong>
                </td>
                <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #334155; font-size: 14px;">
                  <a href="mailto:${email}" style="color: #0B3C5D;">${email}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0;">
                  <strong style="color: #0B3C5D; font-size: 13px;">🔧 Service</strong>
                </td>
                <td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #334155; font-size: 14px;">
                  <span style="background: #0F9D58; color: white; padding: 3px 10px; border-radius: 20px; font-size: 12px; font-weight: bold;">
                    ${service || "Not specified"}
                  </span>
                </td>
              </tr>
              ${message ? `
              <tr>
                <td style="padding: 10px 0;" colspan="2">
                  <strong style="color: #0B3C5D; font-size: 13px;">💬 Message</strong>
                  <p style="color: #475569; font-size: 14px; margin: 8px 0 0; line-height: 1.6; background: white; padding: 12px; border-radius: 8px; border: 1px solid #e2e8f0;">
                    ${message}
                  </p>
                </td>
              </tr>` : ""}
            </table>
          </div>

          <div style="background: #0B3C5D; padding: 20px 32px; border-radius: 0 0 12px 12px; display: flex; justify-content: space-between; align-items: center;">
            <div>
              <p style="color: #93c5fd; margin: 0; font-size: 12px;">Reply directly to the client:</p>
              <a href="mailto:${email}" style="color: white; font-weight: bold; font-size: 14px;">${email}</a>
            </div>
            <a href="tel:${phone}" style="background: #0F9D58; color: white; padding: 10px 20px; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 13px;">
              📞 Call Client
            </a>
          </div>
        </div>
      `,
    });

    // ── Auto-reply to the client ────────────────────────────────────
    await transporter.sendMail({
      from: `"Anjana PF ESI Consultant" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "✅ We Received Your Request — Anjana PF ESI Consultant",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #0B3C5D; padding: 24px 32px; border-radius: 12px 12px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 22px;">Thank You, ${name}!</h1>
            <p style="color: #93c5fd; margin: 6px 0 0; font-size: 14px;">We've received your consultation request</p>
          </div>
          <div style="background: #f8faff; padding: 32px; border: 1px solid #e2e8f0; border-top: none;">
            <p style="color: #334155; font-size: 15px; line-height: 1.7;">
              Hi <strong>${name}</strong>,<br/><br/>
              Thank you for contacting <strong>Anjana PF ESI Consultant</strong>. We have received your request for
              <strong style="color: #0F9D58;"> ${service || "our services"}</strong> and will get back to you within 24 hours.<br/><br/>
              In the meantime, feel free to reach us directly:
            </p>
            <div style="background: white; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; margin-top: 16px;">
              <p style="margin: 0 0 8px; color: #0B3C5D; font-size: 14px;">📞 <strong>+91 70286 08337</strong></p>
              <p style="margin: 0 0 8px; color: #0B3C5D; font-size: 14px;">💬 <a href="https://wa.me/917028608337" style="color: #0F9D58;">WhatsApp Us</a></p>
              <p style="margin: 0; color: #0B3C5D; font-size: 14px;">🌐 <a href="https://pf-consultancy.vercel.app" style="color: #0F9D58;">pf-consultancy.vercel.app</a></p>
            </div>
          </div>
          <div style="background: #0B3C5D; padding: 16px 32px; border-radius: 0 0 12px 12px; text-align: center;">
            <p style="color: #93c5fd; margin: 0; font-size: 12px;">© ${new Date().getFullYear()} Anjana PF ESI Consultant. Nashik, Maharashtra.</p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Email error:", err);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}