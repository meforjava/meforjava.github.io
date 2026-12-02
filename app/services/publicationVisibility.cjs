const publicationTimeZone = 'America/Sao_Paulo';
const dateFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: publicationTimeZone,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

function publicationDay(now = new Date()) {
  const parts = Object.fromEntries(dateFormatter.formatToParts(now).map(({ type, value }) => [type, value]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}

function isValidPublicationDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function isPublished(post, asOf = publicationDay()) {
  return Boolean(post && !post.draft && isValidPublicationDate(post.date) && post.date <= asOf);
}

module.exports = { publicationDay, isPublished, isValidPublicationDate };
