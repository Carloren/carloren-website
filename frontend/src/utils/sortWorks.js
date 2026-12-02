// Shared ordering for the portfolio works (doblajes.json).

const hasText = (value) => typeof value === 'string' && value.trim() !== '';

// Newest first: year, then the optional month (1-12; works without it go after
// those that have it in the same year), then id (the order they were added).
export const compareByDate = (a, b) =>
  (b.year - a.year) || ((b.month || 0) - (a.month || 0)) || (b.id - a.id);

// "Destacados" on the Doblajes page: video > important > image > named character > rest
export const featuredPriority = (item) => {
  if (hasText(item.video)) return 5;
  if (Number(item.important) === 1) return 4;
  if (hasText(item.image)) return 3;
  if (hasText(item.mainCharacter)) return 2;
  return 1;
};

// Home page (only important works): video > image > rest
export const homePriority = (item) => {
  if (hasText(item.video)) return 3;
  if (hasText(item.image)) return 2;
  return 1;
};

// Returns a sorted copy. With a priority function, higher priority goes first
// and ties fall back to the date order.
export const sortWorks = (works, priority) =>
  [...works].sort((a, b) => (priority ? priority(b) - priority(a) : 0) || compareByDate(a, b));
