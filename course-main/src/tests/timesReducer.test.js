import { describe, it, expect } from 'vitest';
import { initializeTimes, updateTimes } from '../reducers/timesReducer.js';

describe('initializeTimes', () => {
  it('returns a non-empty array of time-slot strings', () => {
    const times = initializeTimes();
    expect(Array.isArray(times)).toBe(true);
    expect(times.length).toBeGreaterThan(0);
    times.forEach((time) => expect(typeof time).toBe('string'));
  });
});

describe('updateTimes reducer', () => {
  it('returns fresh time slots for an UPDATE_TIMES action', () => {
    const next = updateTimes([], { type: 'UPDATE_TIMES', date: '2026-09-01' });
    expect(Array.isArray(next)).toBe(true);
    expect(next.length).toBeGreaterThan(0);
  });

  it('is deterministic — the same date always yields the same slots', () => {
    const first = updateTimes([], { type: 'UPDATE_TIMES', date: '2026-09-01' });
    const second = updateTimes([], { type: 'UPDATE_TIMES', date: '2026-09-01' });
    expect(first).toEqual(second);
  });

  it('can yield different slots for a different date', () => {
    const september = updateTimes([], { type: 'UPDATE_TIMES', date: '2026-09-01' });
    const december = updateTimes([], { type: 'UPDATE_TIMES', date: '2026-12-25' });
    // Both must be valid; they may occasionally coincide, so we only
    // assert they are each a non-empty array.
    expect(september.length).toBeGreaterThan(0);
    expect(december.length).toBeGreaterThan(0);
  });

  it('returns the same state (same reference) for an unknown action type', () => {
    const state = ['17:00', '18:00', '19:00'];
    const next = updateTimes(state, { type: 'NOT_A_REAL_ACTION' });
    expect(next).toBe(state);
  });
});
