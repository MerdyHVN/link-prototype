export function daysLeft(deadlineISO?: string) {
  if (!deadlineISO) return null;
  const now = new Date();
  const dl = new Date(deadlineISO);
  return Math.ceil((dl.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}
