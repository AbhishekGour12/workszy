const webpush = require('web-push');
const { PushSubscription, WebsiteSetting } = require('../models');

let cachedVapidKeys = null;

async function ensureVapidConfigured() {
  if (cachedVapidKeys) return cachedVapidKeys;

  const subject = process.env.VAPID_SUBJECT || 'mailto:workszy.official@gmail.com';
  const envPublic = process.env.VAPID_PUBLIC_KEY;
  const envPrivate = process.env.VAPID_PRIVATE_KEY;

  if (envPublic && envPrivate) {
    webpush.setVapidDetails(subject, envPublic, envPrivate);
    cachedVapidKeys = { publicKey: envPublic, privateKey: envPrivate };
    return cachedVapidKeys;
  }

  let setting = await WebsiteSetting.findOne({ where: { key: 'vapid_keys' } });
  let keys = setting ? setting.value : null;

  if (!keys || !keys.publicKey || !keys.privateKey) {
    keys = webpush.generateVAPIDKeys();
    if (setting) {
      await setting.update({ value: keys });
    } else {
      await WebsiteSetting.create({
        key: 'vapid_keys',
        value: keys,
        description: 'Auto-generated VAPID keys for Web Push notifications',
      });
    }
  }

  webpush.setVapidDetails(subject, keys.publicKey, keys.privateKey);
  cachedVapidKeys = keys;
  return cachedVapidKeys;
}

async function getVapidPublicKey() {
  const keys = await ensureVapidConfigured();
  return keys.publicKey;
}

async function deliverToSubscriptions(subscriptions, payload) {
  if (!subscriptions || subscriptions.length === 0) return;
  await ensureVapidConfigured();

  const body = JSON.stringify({
    title: payload.title || 'Workszy',
    body: payload.body || '',
    url: payload.url || '/opportunities',
    tag: payload.tag || 'workszy-notification',
  });

  await Promise.all(
    subscriptions.map(async (sub) => {
      try {
        await webpush.sendNotification(
          {
            endpoint: sub.endpoint,
            keys: { p256dh: sub.p256dh, auth: sub.auth },
          },
          body
        );
      } catch (err) {
        if (err && (err.statusCode === 404 || err.statusCode === 410)) {
          await sub.destroy().catch(() => {});
        }
      }
    })
  );
}

async function sendPushToUser(userId, payload) {
  if (!userId) return;
  try {
    const subs = await PushSubscription.findAll({ where: { userId } });
    await deliverToSubscriptions(subs, payload);
  } catch (err) {
    console.error('[pushService] sendPushToUser error:', err.message);
  }
}

async function sendPushToAll(payload) {
  try {
    const subs = await PushSubscription.findAll();
    await deliverToSubscriptions(subs, payload);
  } catch (err) {
    console.error('[pushService] sendPushToAll error:', err.message);
  }
}

module.exports = {
  getVapidPublicKey,
  sendPushToUser,
  sendPushToAll,
};
