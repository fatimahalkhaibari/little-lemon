/**
 * timesReducer — manages the available time slots for the booking form.
 *
 * The reducer pattern here is required by the Coursera capstone rubric:
 * `initializeTimes()` returns the initial state and `updateTimes` is
 * the reducer function consumed by `useReducer`.
 */

import { fetchAPI } from '../utils/api.js';

/**
 * Build the initial array of available times for today.
 * @returns {string[]} time-slot strings (e.g. "17:00")
 */
export function initializeTimes() {
  const today = new Date().toISOString().split('T')[0];
  return fetchAPI(today);
}

/**
 * @param {string[]} state the current array of available slots
 * @param {{ type: string, date?: string }} action
 * @returns {string[]}
 */
export function updateTimes(state, action) {
  switch (action.type) {
    case 'UPDATE_TIMES':
      return fetchAPI(action.date);
    default:
      return state;
  }
}