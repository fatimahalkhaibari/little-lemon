/**
 * Little Lemon booking API (mock).
 *
 * This simulates the backend service the restaurant uses to manage
 * reservations. In a real deployment these functions would talk to a
 * server; here they return deterministic, in-memory data so the
 * front-end can be developed, tested and demoed standalone.
 */

// All time slots the restaurant can offer, on 30-minute intervals.
const ALL_SLOTS = [
  '17:00',
  '17:30',
  '18:00',
  '18:30',
  '19:00',
  '19:30',
  '20:00',
  '20:30',
  '21:00',
  '21:30',
  '22:00',
];

/**
 * Deterministic string hash so a given date always maps to the same slots.
 * @param {string} str
 * @returns {number} an unsigned 32-bit integer
 */
function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i += 1) {
    h = (h << 5) - h + str.charCodeAt(i);
    h |= 0; // convert to 32-bit signed integer
  }
  return Math.abs(h);
}

/**
 * Return the time slots available for a given reservation date.
 * Different dates yield different availability (simulated), but the
 * result for the same date is always identical — this keeps tests
 * deterministic and booking behaviour predictable.
 *
 * @param {string} date an ISO date string (YYYY-MM-DD)
 * @returns {string[]} array of available "HH:MM" slots
 */
export function fetchAPI(date) {
  if (!date) return [...ALL_SLOTS];

  const seed = hash(date);
  const stride = (seed % 3) + 1; // 1, 2 or 3
  const slots = ALL_SLOTS.filter((_, index) => index % stride === 0);

  // Always guarantee at least a handful of slots for any valid date.
  return slots.length >= 4 ? slots : ALL_SLOTS.slice(0, 6);
}

/**
 * Persist a reservation. Always succeeds in this mock.
 * @param {object} formData the validated reservation payload
 * @returns {boolean} true when the reservation was accepted
 */
export function submitAPI(formData) {
  // In production this would POST to the server and return the response.
  console.info('Reservation submitted', formData);
  return true;
}
