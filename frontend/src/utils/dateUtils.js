export const isValidBooking = (start, end) => {
  if (!start || !end) return false;
  return new Date(start) <= new Date(end);
};
