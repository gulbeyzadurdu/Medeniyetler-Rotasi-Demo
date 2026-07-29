export const SYSTEM_THEME = {
  colors: {
    primary: '#1B4332',
    secondary: '#D4A373',
    accent: '#2A9D8F',
    warning: '#F4A261',
    alert_sos: '#E63946',
    background: '#FCFDF9',
    surface: '#FFFFFF',
    text_main: '#111827',
    text_muted: '#6B7280',
    dead_zone: '#991B1B',
    border: '#E5E7EB',
  },
  typography: {
    fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
    minTouchTarget: '48px',
  },
} as const;

export type ThemeColor = keyof typeof SYSTEM_THEME.colors;
