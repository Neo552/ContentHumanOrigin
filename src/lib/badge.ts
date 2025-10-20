/**
 * Generates a unique badge ID for verified HOC creators
 * Format: HOC-{YEAR}-{6-CHAR-RANDOM}
 * Example: HOC-2024-A7B9C2
 */
export function generateBadgeId(): string {
  const year = new Date().getFullYear();
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // Excluding confusing chars like 0, O, 1, I
  let randomPart = '';

  for (let i = 0; i < 6; i++) {
    randomPart += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  return `HOC-${year}-${randomPart}`;
}

/**
 * Validates badge ID format
 */
export function isValidBadgeId(badgeId: string): boolean {
  const pattern = /^HOC-\d{4}-[A-Z2-9]{6}$/;
  return pattern.test(badgeId);
}
