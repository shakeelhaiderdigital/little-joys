// Accept Pakistani mobile and landline numbers in national or +92 format.
export function normalizePakistanPhone(value) {
  const input = value.trim();
  if (!input || !/^[+\d\s()-]+$/.test(input)) return null;
  let compact = input.replace(/[\s()-]/g, '');
  if (compact.startsWith('0092')) compact = `+92${compact.slice(4)}`;
  if (compact.startsWith('+92')) compact = `0${compact.slice(3)}`;
  if (!/^0(?:3[0-6]\d{8}|[12456789]\d{8,9})$/.test(compact)) return null;
  return compact;
}
