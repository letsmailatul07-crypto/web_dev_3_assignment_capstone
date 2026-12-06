export const CATEGORIES = ['Movie', 'Concert', 'Sports', 'Comedy', 'Theatre', 'Workshop'];
export const SEATS_PER_ROW = 10;
export const MAX_SEATS_PER_BOOKING = 6;

// A1..A10, B1..B10 ...  (must match server/utils/seats.js)
export const buildSeats = (total) =>
  Array.from({ length: total }, (_, i) => `${String.fromCharCode(65 + Math.floor(i / SEATS_PER_ROW))}${(i % SEATS_PER_ROW) + 1}`);

export const formatDate = (d) =>
  new Date(d).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' });

export const money = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;

// ISO date -> value for <input type="datetime-local">
export const toLocalInput = (d) => {
  const x = new Date(d);
  x.setMinutes(x.getMinutes() - x.getTimezoneOffset());
  return x.toISOString().slice(0, 16);
};

export const getError = (e) => e.response?.data?.message || 'Something went wrong. Please try again.';

// ---- Visual only: curated event photos (used when an event has no image, or still has the old placeholder one) ----
const U = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=75`;
const CATEGORY_IMAGES = {
  Movie: U('photo-1489599849927-2ee91cede3ba'),
  Concert: U('photo-1470229722913-7c0e2dbbafd3'),
  Sports: U('photo-1461896836934-ffe607ba8211'),
  Comedy: U('photo-1527224857830-43a7acc85260'),
  Theatre: U('photo-1503095396549-807759245b35'),
  Workshop: U('photo-1531482615713-2afd69097998'),
};
const KEYWORD_IMAGES = [
  [/wedding|marriage|reception/i, U('photo-1519741497674-611481863552')],
  [/festival|fest\b|dj|edm/i, U('photo-1459749411175-04bf5292ceea')],
  [/party|club|night\b/i, U('photo-1492684223066-81342ee5ff30')],
  [/tech|conference|summit|developer|web dev|startup|ai\b/i, U('photo-1540575467063-178a50c2df87')],
];

export const getEventImage = (event) => {
  const custom = event.image && !/picsum\.photos/i.test(event.image) ? event.image : '';
  if (custom) return custom;
  const hit = KEYWORD_IMAGES.find(([re]) => re.test(event.title || ''));
  return hit ? hit[1] : CATEGORY_IMAGES[event.category] || CATEGORY_IMAGES.Concert;
};
