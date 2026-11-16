/** Prevent API payloads and attachments from being indexed or publicly cached. */
module.exports = function privateDataHeaders(req, res, next) {
  res.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
  res.set('Cache-Control', 'private, no-store');
  next();
};
