export function getPasswordStrength(pw = '') {
  let score = 0;
  if (pw.length >= 8) score++;
  if (pw.length >= 12) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  if (score <= 2) return { label: 'Weak', color: '#ef4444' };
  if (score <= 4) return { label: 'Medium', color: '#f59e0b' };
  return { label: 'Strong', color: '#10b981' };
}
