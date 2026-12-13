const crypto = require('crypto');

const slugify = (text) => {
  const base = text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
  return `${base}-${crypto.randomBytes(3).toString('hex')}`;
};

module.exports = { slugify };
