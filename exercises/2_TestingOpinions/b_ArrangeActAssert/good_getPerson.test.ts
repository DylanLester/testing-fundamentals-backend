/* eslint-disable */

import { getPerson } from './getPerson.js';

describe('getPerson', () => {
  it('should get person full name', () => {
    // Arrange
    const personId = 1;

    // Act
    const person = getPerson(personId);

    // Assert
    expect(person.fullName).toBe('Sam Smith');
  });
});
