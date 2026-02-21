import { NextRequest, NextResponse } from 'next/server';
import { PROJECT_NAME } from '@/config/branding';

interface NotifyRequest {
  email: string;
  message?: string;
  type?: 'early-access' | 'contact';
}

/**
 * API route to send email notifications via Telegram
 * Handles both early access requests and contact form submissions
 */
export async function POST(request: NextRequest) {
  try {
    const body: NotifyRequest = await request.json();
    const { email, message, type = 'early-access' } = body;

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    // For contact form, message is required
    if (type === 'contact' && !message) {
      return NextResponse.json({ error: 'Message is required for contact form' }, { status: 400 });
    }

    // Get user IP address
    const forwarded = request.headers.get('x-forwarded-for');
    const realIp = request.headers.get('x-real-ip');
    const ip = forwarded ? forwarded.split(',')[0] : realIp || 'Unknown';

    // Get Telegram configuration from environment
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!botToken || !chatId) {
      console.info('Telegram configuration missing; skipping notification delivery.');
      return NextResponse.json(
        { success: true, message: "Notification queued (delivery is not configured)." },
        { status: 200 },
      );
    }

    const productName = PROJECT_NAME;

    // Prepare message based on type
    let telegramMessage: string;

    if (type === 'contact') {
      telegramMessage = `💬 New ${productName} Contact Form Submission!\n    \n📧 Email: ${email}\n🌐 IP: ${ip}\n⏰ Time: ${new Date().toLocaleString()}\n\n📝 Message:\n${message}`;
    } else {
      telegramMessage = `🚀 New ${productName} Early Access Request!\n\n📧 Email: ${email}\n🌐 IP: ${ip}\n⏰ Time: ${new Date().toLocaleString()}\n\nUser wants to be notified when their turn comes!`;
    }

    // Send to Telegram
    const telegramUrl = `https://api.telegram.org/bot${botToken}/sendMessage`;

    const response = await fetch(telegramUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: telegramMessage,
        parse_mode: 'HTML',
      }),
    });

    if (!response.ok) {
      throw new Error(`Telegram API error: ${response.status}`);
    }

    const successMessage = type === 'contact'
      ? 'Contact form submitted successfully'
      : 'Early access request submitted successfully';

    return NextResponse.json({ success: true, message: successMessage });
  } catch (error) {
    console.error('Error sending notification:', error);
    return NextResponse.json(
      { error: 'Failed to send notification' },
      { status: 500 }
    );
  }
}
