import {
  formatCalendarItemDatePtBr,
  getNextConfirmedDateLabel,
  isCalendarEventPast,
  parseCalendarItemDate,
} from '../calendar';

describe('calendar date helpers', () => {
  describe('parseCalendarItemDate', () => {
    it('parses Portuguese month abbreviations and year into ISO date', () => {
      expect(parseCalendarItemDate('28', 'NOV / 2026')).toBe('2026-11-28');
      expect(parseCalendarItemDate('05', 'DEZ / 2026')).toBe('2026-12-05');
      expect(parseCalendarItemDate('19', 'dez/2026')).toBe('2026-12-19');
      expect(parseCalendarItemDate('23', 'JAN / 2027')).toBe('2027-01-23');
      expect(parseCalendarItemDate('01', 'FEV 2027')).toBe('2027-02-01');
    });

    it('returns null for invalid days or unparseable monthYear strings', () => {
      expect(parseCalendarItemDate('31', 'FEV / 2026')).toBeNull();
      expect(parseCalendarItemDate('00', 'JAN / 2027')).toBeNull();
      expect(parseCalendarItemDate('Em breve', '2027')).toBeNull();
      expect(parseCalendarItemDate('10', 'XYZ / 2027')).toBeNull();
    });
  });

  describe('isCalendarEventPast', () => {
    const referenceDate = new Date('2026-12-15T15:00:00-03:00');

    it('returns true when event date is strictly before today in America/Sao_Paulo', () => {
      expect(isCalendarEventPast({ day: '28', monthYear: 'NOV / 2026' }, referenceDate)).toBe(true);
      expect(isCalendarEventPast({ day: '14', monthYear: 'DEZ / 2026' }, referenceDate)).toBe(true);
    });

    it('returns false when event date is today or in the future', () => {
      expect(isCalendarEventPast({ day: '15', monthYear: 'DEZ / 2026' }, referenceDate)).toBe(
        false
      );
      expect(isCalendarEventPast({ day: '19', monthYear: 'DEZ / 2026' }, referenceDate)).toBe(
        false
      );
      expect(isCalendarEventPast({ day: '23', monthYear: 'JAN / 2027' }, referenceDate)).toBe(
        false
      );
    });

    it('returns false for unparseable dates so custom labels are not disabled accidentally', () => {
      expect(isCalendarEventPast({ day: 'TBA', monthYear: '2027' }, referenceDate)).toBe(false);
    });
  });

  describe('formatCalendarItemDatePtBr', () => {
    it('formats parsed calendar items into Portuguese full date labels', () => {
      expect(formatCalendarItemDatePtBr({ day: '19', monthYear: 'DEZ / 2026' })).toBe(
        '19 de Dezembro de 2026'
      );
      expect(formatCalendarItemDatePtBr({ day: '05', monthYear: 'DEZ / 2026' })).toBe(
        '5 de Dezembro de 2026'
      );
      expect(formatCalendarItemDatePtBr({ day: 'TBA', monthYear: '2027' })).toBeNull();
    });
  });

  describe('getNextConfirmedDateLabel', () => {
    const items = [
      { day: '28', monthYear: 'NOV / 2026' },
      { day: '23', monthYear: 'JAN / 2027' },
      { day: '19', monthYear: 'DEZ / 2026' },
    ];

    it('skips past events and returns the earliest upcoming event formatted in PT-BR', () => {
      const ref = new Date('2026-12-15T15:00:00-03:00');
      expect(getNextConfirmedDateLabel(items, ref)).toBe('19 de Dezembro de 2026');
    });

    it('includes an event occurring today as upcoming', () => {
      const ref = new Date('2026-12-19T08:00:00-03:00');
      expect(getNextConfirmedDateLabel(items, ref)).toBe('19 de Dezembro de 2026');
    });

    it('returns null when all events are in the past', () => {
      const ref = new Date('2027-02-01T10:00:00-03:00');
      expect(getNextConfirmedDateLabel(items, ref)).toBeNull();
    });
  });
});
