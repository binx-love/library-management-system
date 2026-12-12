import { calculateFine } from './fine-calculator';

describe('calculateFine', () => {
  const due = new Date('2026-03-10T12:00:00Z');

  it('charges nothing for an on-time return', () => {
    expect(calculateFine(due, new Date('2026-03-09T12:00:00Z'), 10)).toBe(0);
    expect(calculateFine(due, due, 10)).toBe(0);
  });

  it('charges for each started day when late', () => {
    expect(calculateFine(due, new Date('2026-03-13T12:00:00Z'), 10)).toBe(30);
    expect(calculateFine(due, new Date('2026-03-10T13:00:00Z'), 10)).toBe(10);
  });
});
