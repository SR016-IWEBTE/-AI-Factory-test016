export function validateContactForm(input) {
  const { name, email, message } = input;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!name || !email || !message) return false;
  if (!emailPattern.test(email)) return false;
  return true;
}
