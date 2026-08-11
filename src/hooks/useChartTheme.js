import { useTheme } from '../contexts/ThemeContext';

/**
 * Recharts (and react-hot-toast's inline style objects) can't read Tailwind
 * classes or CSS custom properties, so anything drawn on a <canvas>/SVG with
 * inline colors needs its own light/dark lookup. Kept in one place so charts
 * stay in sync with the rest of the theme.
 */
export function useChartTheme() {
  const { isDark } = useTheme();
  return isDark
    ? {
        grid: '#232842',
        axis: '#9AA0C3',
        tooltipBg: '#141828',
        tooltipBorder: '#232842',
        tooltipText: '#E7E9F5',
        track: '#232842',
      }
    : {
        grid: '#E2E5F1',
        axis: '#646A8A',
        tooltipBg: '#FFFFFF',
        tooltipBorder: '#E2E5F1',
        tooltipText: '#16192B',
        track: '#E2E5F1',
      };
}
