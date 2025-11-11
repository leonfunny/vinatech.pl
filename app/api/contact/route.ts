import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, business, industry, goal, email, phone, message, locale } = body;

    // Validate required fields
    if (!name || !business || !industry || !goal || !email) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Format message for Telegram
    const telegramMessage = `
🆕 NEW DEMO REQUEST

👤 Name: ${name}
🏢 Business: ${business}
📊 Industry: ${industry}
🎯 Goal: ${goal}
📧 Email: ${email}
📱 Phone: ${phone || 'Not provided'}
🌐 Language: ${locale}

💬 Message:
${message || 'No additional message'}

---
Time: ${new Date().toLocaleString()}
    `.trim();

    // Send to Telegram (if token is configured)
    if (process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID) {
      try {
        await fetch(
          `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              chat_id: process.env.TELEGRAM_CHAT_ID,
              text: telegramMessage,
              parse_mode: 'HTML',
            }),
          }
        );
      } catch (telegramError) {
        console.error('Telegram notification failed:', telegramError);
        // Continue even if Telegram fails
      }
    }

    // Send email (if configured)
    if (process.env.EMAIL_HOST && process.env.EMAIL_USER) {
      try {
        const nodemailer = require('nodemailer');

        const transporter = nodemailer.createTransporter({
          host: process.env.EMAIL_HOST,
          port: parseInt(process.env.EMAIL_PORT || '587'),
          secure: process.env.EMAIL_PORT === '465',
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
          },
        });

        await transporter.sendMail({
          from: process.env.EMAIL_USER,
          to: process.env.EMAIL_TO || process.env.EMAIL_USER,
          subject: `New Demo Request from ${name} - ${business}`,
          text: telegramMessage,
          html: `
            <h2>New Demo Request</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Business:</strong> ${business}</p>
            <p><strong>Industry:</strong> ${industry}</p>
            <p><strong>Goal:</strong> ${goal}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
            <p><strong>Language:</strong> ${locale}</p>
            ${message ? `<p><strong>Message:</strong><br>${message}</p>` : ''}
            <hr>
            <p><small>Received: ${new Date().toLocaleString()}</small></p>
          `,
        });
      } catch (emailError) {
        console.error('Email sending failed:', emailError);
        // Continue even if email fails
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Request received successfully',
    });
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
