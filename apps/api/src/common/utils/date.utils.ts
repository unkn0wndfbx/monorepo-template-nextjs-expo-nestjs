/**
 * @file date.utils.ts
 * @description Utilitaires de gestion des dates pour l'ensemble du backend.
 *
 * Philosophie :
 *  - MongoDB stocke toujours en UTC (natif).
 *  - GraphQL transporte en ISO 8601 UTC string.
 *  - Les "heures métier" (reminderTime, scheduledDate) sont stockées en UTC
 *    et converties en timezone utilisateur uniquement au moment de la logique
 *    ou de l'affichage.
 *  - Ne jamais appeler .getHours() / .getMinutes() sur une Date UTC brute
 *    sans l'avoir d'abord convertie dans la bonne timezone.
 */

import { endOfDay, startOfDay } from 'date-fns';
import { fromZonedTime, toZonedTime } from 'date-fns-tz';

// ---------------------------------------------------------------------------
// Constantes
// ---------------------------------------------------------------------------

/** Date de référence neutre pour stocker une heure sans date (reminderTime). */
const EPOCH_DATE = '1970-01-01';

/** Timezone par défaut si l'utilisateur n'en a pas défini une. */
export const DEFAULT_TIMEZONE = 'Europe/Paris';

// ---------------------------------------------------------------------------
// Timezone courante
// ---------------------------------------------------------------------------

/**
 * Retourne la timezone du device (front) ou une valeur de fallback (back).
 * Côté serveur, toujours passer la timezone explicitement plutôt que d'appeler
 * cette fonction — elle est surtout utile côté client (Expo).
 */
export function getDeviceTimezone(): string {
  return Intl.DateTimeFormat().resolvedOptions().timeZone ?? DEFAULT_TIMEZONE;
}

// ---------------------------------------------------------------------------
// Conversions UTC ↔ timezone utilisateur
// ---------------------------------------------------------------------------

/**
 * Convertit une Date UTC en Date "zonée" dans la timezone donnée.
 * Utiliser pour lire .getHours() / .getMinutes() en heure locale utilisateur.
 *
 * @example
 * // reminderTime stocké en DB : 1970-01-01T06:00:00Z (= 8h Paris)
 * const local = toUserTZ(reminderTime, 'Europe/Paris');
 * local.getHours(); // → 8
 */
export function toUserTZ(dateUTC: Date, timezone: string): Date {
  return toZonedTime(dateUTC, timezone);
}

/**
 * Convertit une Date exprimée dans une timezone locale en Date UTC.
 * Utiliser avant toute persistence en DB.
 *
 * @example
 * // L'utilisateur entre "08:00" heure Paris → on stocke en UTC
 * const utc = fromUserTZ(localDate, 'Europe/Paris');
 * // utc → 1970-01-01T06:00:00.000Z
 */
export function fromUserTZ(dateLocal: Date, timezone: string): Date {
  return fromZonedTime(dateLocal, timezone);
}

// ---------------------------------------------------------------------------
// Plages de la journée (pour les queries MongoDB)
// ---------------------------------------------------------------------------

/**
 * Retourne le début et la fin de la journée courante en UTC,
 * calculés dans la timezone de l'utilisateur.
 *
 * Utiliser pour les requêtes MongoDB du type "sessions du jour".
 *
 * @example
 * const { todayStart, todayEnd, nowInUserTZ } = getDayRangeForUser('Europe/Paris');
 * WorkoutSession.find({ scheduledDate: { $gte: todayStart, $lte: todayEnd } });
 */
export function getDayRangeForUser(timezone: string): {
  nowInUserTZ: Date;
  todayStart: Date; // UTC — début de journée dans la TZ user
  todayEnd: Date; // UTC — fin de journée dans la TZ user
} {
  const nowInUserTZ = toZonedTime(new Date(), timezone);
  const todayStart = fromZonedTime(startOfDay(nowInUserTZ), timezone);
  const todayEnd = fromZonedTime(endOfDay(nowInUserTZ), timezone);
  return { nowInUserTZ, todayStart, todayEnd };
}

/**
 * Retourne le début et la fin d'un jour arbitraire en UTC,
 * calculés dans la timezone de l'utilisateur.
 *
 * Utiliser quand le front envoie une date ISO et qu'on veut la plage complète.
 *
 * @example
 * // Front envoie "2025-03-23T00:00:00.000Z"
 * const { start, end } = getDayRange('2025-03-23T00:00:00.000Z', 'Europe/Paris');
 * WorkoutSession.find({ scheduledDate: { $gte: start, $lte: end } });
 */
export function getDayRange(
  isoDateUTC: string | Date,
  timezone: string,
): { start: Date; end: Date } {
  const inUserTZ = toZonedTime(new Date(isoDateUTC), timezone);
  return {
    start: fromZonedTime(startOfDay(inUserTZ), timezone),
    end: fromZonedTime(endOfDay(inUserTZ), timezone),
  };
}

// ---------------------------------------------------------------------------
// scheduledDate — dates "jour sans heure" (séances planifiées)
// ---------------------------------------------------------------------------

/**
 * Normalise une date en début de journée UTC.
 * À appeler avant de persister un scheduledDate en DB.
 *
 * Garantit que deux séances créées le même jour depuis des timezones
 * différentes ont le même scheduledDate en DB.
 *
 * @example
 * // Front envoie "2025-03-23T22:00:00.000Z" (minuit Paris)
 * toUTCDayStart('2025-03-23T22:00:00.000Z');
 * // → 2025-03-23T00:00:00.000Z
 */
export function toUTCDayStart(date: Date | string): Date {
  const d = new Date(date);
  return new Date(
    Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()),
  );
}

/**
 * Retourne la clé "YYYY-MM-DD" UTC d'une date — utile pour les logs,
 * les indexes de déduplication (NotificationLog) ou les comparaisons jour.
 *
 * @example
 * toDateKey(new Date('2025-03-23T22:00:00.000Z')); // → "2025-03-23"
 */
export function toDateKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

// ---------------------------------------------------------------------------
// reminderTime — heures métier sans date (rappels de séance)
// ---------------------------------------------------------------------------

/**
 * Convertit une heure locale utilisateur (ex: 8h00 à Paris) en Date UTC
 * ancrée sur l'epoch (1970-01-01) pour stockage en DB.
 *
 * Convention : reminderTime en DB = 1970-01-01THH:MM:00.000Z (UTC).
 *
 * @example
 * // User Paris (UTC+2) entre "08:00"
 * reminderTimeToUTC(8, 0, 'Europe/Paris');
 * // → 1970-01-01T06:00:00.000Z
 */
export function reminderTimeToUTC(
  hours: number,
  minutes: number,
  timezone: string,
): Date {
  const localStr = `${EPOCH_DATE}T${pad(hours)}:${pad(minutes)}:00`;
  return fromZonedTime(new Date(localStr), timezone);
}

/**
 * Convertit un reminderTime UTC (stocké en DB) en heures/minutes
 * dans la timezone de l'utilisateur.
 *
 * Utiliser pour afficher l'heure de rappel ou pour la comparaison
 * avec l'heure courante locale.
 *
 * @example
 * // DB : 1970-01-01T06:00:00.000Z
 * reminderTimeToLocal(reminderTime, 'Europe/Paris');
 * // → { hours: 8, minutes: 0 }
 */
export function reminderTimeToLocal(
  reminderTimeUTC: Date,
  timezone: string,
): { hours: number; minutes: number } {
  const local = toZonedTime(reminderTimeUTC, timezone);
  return { hours: local.getHours(), minutes: local.getMinutes() };
}

/**
 * Formate un reminderTime UTC en string "H:mm" dans la timezone utilisateur.
 * Utiliser pour construire les clés de déduplication et les messages de notif.
 *
 * @example
 * // DB : 1970-01-01T06:00:00.000Z, timezone Paris
 * formatReminderTime(reminderTime, 'Europe/Paris'); // → "8:00"
 */
export function formatReminderTime(
  reminderTimeUTC: Date,
  timezone: string,
): string {
  const { hours, minutes } = reminderTimeToLocal(reminderTimeUTC, timezone);
  return `${hours}:${pad(minutes)}`;
}

/**
 * Parse une clé "H:mm" (produite par formatReminderTime) en { hours, minutes }.
 * Ne reconstruit pas de Date — utiliser reminderTimeToLocal pour la logique.
 *
 * @example
 * parseReminderTimeKey('8:00'); // → { hours: 8, minutes: 0 }
 */
export function parseReminderTimeKey(
  key: string,
): { hours: number; minutes: number } | null {
  const [h, m] = key.split(':').map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return null;
  return { hours: h, minutes: m };
}

// ---------------------------------------------------------------------------
// Logique de notification
// ---------------------------------------------------------------------------

/** Marge en secondes autour de l'heure de rappel pour déclencher la notif. */
export const NOTIFICATION_MARGIN_SECONDS = 60;

/**
 * Vérifie si l'heure courante (en timezone user) est dans la fenêtre
 * d'envoi d'un rappel.
 *
 * Compare les secondes depuis minuit pour éviter tout problème de date.
 * reminderTimeUTC est converti dans la timezone user avant comparaison.
 *
 * @example
 * // nowInUserTZ = 08:00:30 Paris, reminderTime DB = 06:00:00Z (= 8h Paris)
 * isNotificationTime(nowInUserTZ, reminderTimeUTC, 'Europe/Paris'); // → true
 */
export function isNotificationTime(
  nowInUserTZ: Date,
  reminderTimeUTC: Date,
  timezone: string,
  marginSeconds = NOTIFICATION_MARGIN_SECONDS,
): boolean {
  const { hours, minutes } = reminderTimeToLocal(reminderTimeUTC, timezone);

  const currentSeconds =
    nowInUserTZ.getHours() * 3600 +
    nowInUserTZ.getMinutes() * 60 +
    nowInUserTZ.getSeconds();

  const reminderSeconds = hours * 3600 + minutes * 60;

  return Math.abs(currentSeconds - reminderSeconds) <= marginSeconds;
}

// ---------------------------------------------------------------------------
// Validation
// ---------------------------------------------------------------------------

/**
 * Vérifie qu'une valeur est une Date valide.
 * Lève une erreur explicite si ce n'est pas le cas.
 * Utiliser dans les services avant persistence.
 *
 * @example
 * const date = assertValidDate(dto.scheduledDate, 'scheduledDate');
 */
export function assertValidDate(value: unknown, fieldName: string): Date {
  const d = new Date(value as string);
  if (isNaN(d.getTime())) {
    throw new Error(`Invalid date for field "${fieldName}": ${String(value)}`);
  }
  return d;
}

// ---------------------------------------------------------------------------
// Helpers internes
// ---------------------------------------------------------------------------

/** Pad un nombre sur 2 chiffres. */
function pad(n: number): string {
  return n.toString().padStart(2, '0');
}
