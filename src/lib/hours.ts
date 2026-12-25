import { formatTime, inflectTime } from './turkish';

/** `days` counts from 0 = Sunday; times are "HH:MM", Istanbul time. */
export type OpeningHours = { days: readonly number[]; open: string; close: string };

const DAY_NAMES = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
const MONDAY_FIRST = [1, 2, 3, 4, 5, 6, 0];

const slotOn = (hours: readonly OpeningHours[], day: number) =>
  hours.find((slot) => slot.days.includes(day));

/** Consecutive days with the same hours become one row: "Pazartesi–Cuma", "10.00 – 17.00". */
export function weeklyHours(hours: readonly OpeningHours[]) {
  const rows: { first: number; last: number; value: string }[] = [];
  for (const day of MONDAY_FIRST) {
    const slot = slotOn(hours, day);
    const value = slot
      ? `${formatTime(slot.open)}\u2009–\u2009${formatTime(slot.close)}`
      : 'Kapalı';
    const previous = rows.at(-1);
    if (previous?.value === value) previous.last = day;
    else rows.push({ first: day, last: day, value });
  }
  return rows.map(({ first, last, value }) => ({
    label: first === last ? DAY_NAMES[first] : `${DAY_NAMES[first]}–${DAY_NAMES[last]}`,
    value,
  }));
}

const toMinutes = (time: string) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

function istanbulNow() {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Istanbul',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(new Date())
      .map(({ type, value }) => [type, value]),
  );
  return {
    day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.weekday),
    minutes: toMinutes(`${parts.hour}:${parts.minute}`),
  };
}

/** "Şu an açık · 17.00’ye kadar"; with a label, "Atölye açık · …". */
export function openStatus(hours: readonly OpeningHours[], label = '') {
  const { day, minutes } = istanbulNow();
  const subject = label || 'Şu an';
  const today = slotOn(hours, day);

  if (today && minutes < toMinutes(today.open)) {
    const when = label ? `${label} bugün` : 'Bugün';
    return { open: false, text: `${when} ${inflectTime(today.open, 'locative')} açılıyor` };
  }
  if (today && minutes < toMinutes(today.close)) {
    return { open: true, text: `${subject} açık · ${inflectTime(today.close, 'dative')} kadar` };
  }
  for (let ahead = 1; ahead <= 7; ahead++) {
    const next = slotOn(hours, (day + ahead) % 7);
    if (!next) continue;
    const when = ahead === 1 ? 'Yarın' : DAY_NAMES[(day + ahead) % 7];
    const opening = inflectTime(next.open, 'locative');
    return { open: false, text: `${subject} kapalı · ${when} ${opening} açılıyor` };
  }
  return { open: false, text: `${subject} kapalı` };
}
