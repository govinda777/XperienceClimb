import React from 'react';
import { render, screen } from '@testing-library/react';
import { CalendarSection } from '../CalendarSection';
import { useTheme } from '@/themes/ThemeProvider';
import { pedraBellaTheme } from '@/themes/configs/pedra-bela';

jest.mock('@/themes/ThemeProvider', () => ({
  useTheme: jest.fn(),
}));

describe('CalendarSection', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2026-12-15T15:00:00-03:00'));

    (useTheme as jest.Mock).mockReturnValue({
      currentTheme: pedraBellaTheme,
    });
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.clearAllMocks();
  });

  it('marks past events as Encerrado / Indisponível with a disabled button', () => {
    render(<CalendarSection />);

    // 28 NOV / 2026 is in the past relative to 2026-12-15
    expect(screen.getByText('Encerrado')).toBeInTheDocument();

    const disabledBtn = screen.getByRole('button', { name: 'Indisponível' });
    expect(disabledBtn).toBeDisabled();
    expect(disabledBtn).toHaveAttribute('aria-disabled', 'true');

    // Future events (19 DEZ / 2026 and 23 JAN / 2027) remain active links
    const activeLinks = screen.getAllByRole('link');
    expect(activeLinks.length).toBe(2);
    expect(screen.getByText('Selecionar Esta Data')).toBeInTheDocument();
    expect(screen.getByText('Lista de Espera WhatsApp')).toBeInTheDocument();
  });
});
