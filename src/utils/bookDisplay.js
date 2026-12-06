export const initials = (title = '') =>
  title
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();

export const starClass = (rating, star) => {
  if (rating >= star) return 'bi bi-star-fill';
  if (rating >= star - 0.5) return 'bi bi-star-half';
  return 'bi bi-star';
};

export const formatFinishedDate = (value) => {
  if (!value) return '';
  const [year, month] = value.split('-');
  const monthNumber = Number(month);
  const yearNumber = Number(year);
  if (!year || !month || !Number.isInteger(monthNumber) || monthNumber < 1 || monthNumber > 12 || !Number.isInteger(yearNumber)) return value;
  const date = new Date(Date.UTC(yearNumber, monthNumber - 1, 1));
  return new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(date);
};
