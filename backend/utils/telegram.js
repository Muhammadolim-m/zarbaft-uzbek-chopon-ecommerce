import Setting from '../models/Setting.js';

const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

export const sendOrderTelegramNotification = async (order) => {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return { sent: false, reason: 'Telegram credentials not configured' };
  }

  try {
    const settings = await Setting.findOne().lean();
    if (settings && settings.telegramNotificationsEnabled === false) {
      return { sent: false, reason: 'Telegram notifications disabled in settings' };
    }

    const itemsText = order.items
      .map(
        (item, idx) =>
          `${idx + 1}. <b>${escapeHtml(item.name)}</b>` +
          (item.size ? ` (${escapeHtml(item.size)}` : '') +
          (item.color ? `${item.size ? ', ' : ' ('}${escapeHtml(item.color)})` : item.size ? ')' : '') +
          ` × ${item.quantity} — $${(item.priceAtPurchase * item.quantity).toFixed(2)}`
      )
      .join('\n');

    const orderDate = new Date(order.createdAt || Date.now()).toLocaleString('en-GB', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });

    const message = [
      `<b>NEW CHOPON ORDER — ZARBAFT</b>`,
      ``,
      `<b>Order ID:</b> <code>${escapeHtml(order.orderId)}</code>`,
      `<b>Customer:</b> ${escapeHtml(order.customerInfo.fullName)}`,
      `<b>Phone:</b> ${escapeHtml(order.customerInfo.phone)}`,
      `<b>Address:</b> ${escapeHtml(order.customerInfo.address)}`,
      order.customerInfo.notes ? `<b>Notes:</b> ${escapeHtml(order.customerInfo.notes)}` : null,
      ``,
      `<b>Products:</b>`,
      itemsText,
      ``,
      `<b>Total Amount:</b> $${Number(order.totalAmount).toFixed(2)}`,
      `<b>Date:</b> ${escapeHtml(orderDate)}`,
    ]
      .filter((line) => line !== null)
      .join('\n');

    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: 'HTML',
      }),
    });

    const data = await response.json();
    if (!response.ok || !data.ok) {
      console.error('Telegram API error:', data);
      return { sent: false, reason: data.description || 'Telegram API error' };
    }

    return { sent: true };
  } catch (error) {
    console.error('Failed to send Telegram notification:', error.message);
    return { sent: false, reason: error.message };
  }
};
