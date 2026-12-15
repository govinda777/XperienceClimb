const PT_BR_MONTHS: Record<string, number> = {
  JAN: 1,
  FEV: 2,
  MAR: 3,
  ABR: 4,
  MAI: 5,
  JUN: 6,
  JUL: 7,
  AGO: 8,
  SET: 9,
  OUT: 10,
  NOV: 11,
  DEZ: 12,
};

const BRAZIL_DATE_FORMATTER = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Sao_Paulo',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

/**
 * Parses a calendar item's `day` (e.g. "28") and `monthYear` (e.g. "NOV / 2026")
 * into an ISO `YYYY-MM-DD` date string, or `null` when unparseable.
 */
export function parseCalendarItemDate(day: string, monthYear: string): string | null {
  const dayNum = Number.parseInt(day.trim(), 10);
  if (!Number.isInteger(dayNum) || dayNum < 1 || dayNum > 31) {
    return null;
  }

  const match = monthYear
    .trim()
    .toUpperCase()
    .match(/^([A-Z]{3})\s*\/?\s*(\d{4})$/);
  if (!match) {
    return null;
  }

  const [, monthAbbr, yearStr] = match;
  const monthNum = PT_BR_MONTHS[monthAbbr];
  const yearNum = Number.parseInt(yearStr, 10);
  if (!monthNum || !Number.isInteger(yearNum)) {
    return null;
  }

  const candidate = new Date(Date.UTC(yearNum, monthNum - 1, dayNum));
  if (
    candidate.getUTCFullYear() !== yearNum ||
    candidate.getUTCMonth() !== monthNum - 1 ||
    candidate.getUTCDate() !== dayNum
  ) {
    return null;
  }

  const mm = String(monthNum).padStart(2, '0');
  const dd = String(dayNum).padStart(2, '0');
  return `${yearNum}-${mm}-${dd}`;
}

const PT_BR_FULL_MONTHS = [
  'Janeiro',
  'Fevereiro',
  'Março',
  'Abril',
  'Maio',
  'Junho',
  'Julho',
  'Agosto',
  'Setembro',
  'Outubro',
  'Novembro',
  'Dezembro',
];

/**
 * Formats a calendar item's date in Brazilian Portuguese, e.g. `"19 de Dezembro de 2026"`.
 */
export function formatCalendarItemDatePtBr(event: {
  day: string;
  monthYear: string;
}): string | null {
  const iso = parseCalendarItemDate(event.day, event.monthYear);
  if (!iso) {
    return null;
  }

  const [yearStr, monthStr, dayStr] = iso.split('-');
  const monthName = PT_BR_FULL_MONTHS[Number.parseInt(monthStr, 10) - 1];
  if (!monthName) {
    return null;
  }

  return `${Number.parseInt(dayStr, 10)} de ${monthName} de ${yearStr}`;
}

/**
 * Computes the next upcoming confirmed date label from calendar items relative to
 * today in `America/Sao_Paulo`. Returns `null` if all events are in the past.
 */
export function getNextConfirmedDateLabel(
  items: ReadonlyArray<{ day: string; monthYear: string }>,
  referenceDate: Date = new Date()
): string | null {
  const todayBrazilIso = BRAZIL_DATE_FORMATTER.format(referenceDate);

  const upcoming = items
    .map(item => ({ item, iso: parseCalendarItemDate(item.day, item.monthYear) }))
    .filter((entry): entry is { item: { day: string; monthYear: string }; iso: string } =>
      Boolean(entry.iso && entry.iso >= todayBrazilIso)
    )
    .sort((a, b) => a.iso.localeCompare(b.iso));

  if (upcoming.length === 0) {
    return null;
  }

  return formatCalendarItemDatePtBr(upcoming[0].item);
}

/**
 * Returns `true` when the calendar event date is strictly before today's date
 * in `America/Sao_Paulo` (`YYYY-MM-DD` comparison).
 */
export function isCalendarEventPast(
  event: { day: string; monthYear: string },
  referenceDate: Date = new Date()
): boolean {
  const eventIsoDate = parseCalendarItemDate(event.day, event.monthYear);
  if (!eventIsoDate) {
    return false;
  }

  const todayBrazilIso = BRAZIL_DATE_FORMATTER.format(referenceDate);
  return eventIsoDate < todayBrazilIso;
}
