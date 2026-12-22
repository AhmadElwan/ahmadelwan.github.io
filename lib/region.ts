const CONSENT_PREFIXES = [
  "Europe/",
  "America/Argentina/",
  "Atlantic/Azores",
  "Atlantic/Madeira",
  "Atlantic/Canary",
  "Atlantic/Faroe",
  "Atlantic/Reykjavik",
];

const CONSENT_ZONES = new Set([
  "America/Los_Angeles",
  "US/Pacific",
  "America/Toronto",
  "America/Montreal",
  "Canada/Eastern",
  "America/Sao_Paulo",
  "America/Bahia",
  "America/Fortaleza",
  "America/Recife",
  "America/Belem",
  "America/Maceio",
  "America/Araguaina",
  "America/Santarem",
  "America/Manaus",
  "America/Porto_Velho",
  "America/Boa_Vista",
  "America/Cuiaba",
  "America/Campo_Grande",
  "America/Rio_Branco",
  "America/Eirunepe",
  "America/Noronha",
  "America/Santiago",
  "America/Bogota",
  "America/Montevideo",
  "Asia/Nicosia",
  "Asia/Famagusta",
  "Africa/Ceuta",
  "Asia/Amman",
  "Asia/Riyadh",
  "Asia/Qatar",
  "Asia/Bahrain",
  "Asia/Muscat",
  "Asia/Bangkok",
  "Asia/Ho_Chi_Minh",
  "Asia/Jakarta",
  "Asia/Pontianak",
  "Asia/Makassar",
  "Asia/Jayapura",
  "Africa/Lagos",
  "Africa/Nairobi",
  "Africa/Casablanca",
]);

const UNKNOWN_ZONES = new Set(["", "UTC", "Etc/UTC", "Etc/GMT", "GMT", "Etc/Unknown"]);

export function consentRequired(): boolean {
  let zone = "";
  try {
    zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
  } catch {
    return true;
  }
  if (UNKNOWN_ZONES.has(zone)) return true;
  if (CONSENT_ZONES.has(zone)) return true;
  return CONSENT_PREFIXES.some((prefix) => zone.startsWith(prefix));
}
