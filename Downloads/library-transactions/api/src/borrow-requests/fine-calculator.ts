const DAY_MS = 24 * 60 * 60 * 1000;

/** Every started day past the due time counts as a full day. */
export function calculateFine(dueDate: Date, returnDate: Date, ratePerDay: number): number {
  const daysLate = Math.max(0, Math.ceil((returnDate.getTime() - dueDate.getTime()) / DAY_MS));
  return daysLate * ratePerDay;
}
