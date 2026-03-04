/* eslint-disable */

import MockDate from 'mockdate';

import { isExpired } from './isExpired.js';

describe('isExpired', () => {
  beforeEach(() => {
    MockDate.set('2021-01-01T00:00:00Z');
  });

  afterEach(() => {
    MockDate.reset();
  });

  it('should return true if expiry date in the past', () => {
    const expiryDate = new Date('2020-12-31T23:59:59Z');

    expect(isExpired(expiryDate)).toBe(true);
  });

  it('should return false if expiry date is the current time', () => {
    const expiryDate = new Date('2022-01-01T00:00:00Z');

    expect(isExpired(expiryDate)).toBe(false);
  });

  it('should return false if expiry date in the future', () => {
    const expiryDate = new Date('2022-01-01T00:00:01Z');

    expect(isExpired(expiryDate)).toBe(false);
  });
});
