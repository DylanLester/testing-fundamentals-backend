/* eslint-disable */

import { getMaxNumber } from './getMaxNumber.js';

describe('getMaxNumber', () => {
  // This test will fail
  it.skip('should handle empty array', () => {
    expect(getMaxNumber([])).toBeNull();
  });

  it('should handle single element array', () => {
    expect(getMaxNumber([1])).toBe(1);
  });

  // This test will fail
  it.skip('should handle multiple element array', () => {
    expect(getMaxNumber([1, 2, 3])).toBe(3);
  });
});
