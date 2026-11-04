const palette = {
  white: '#FFFFFF',
  gray50: '#F7F8FA',
  gray100: '#EDEFF3',
  gray200: '#D8DCE3',
  gray400: '#9AA1AC',
  gray600: '#5C636F',
  gray800: '#2E323A',

  blue100: '#E3EEFD',
  blue400: '#5B9BF0',
  blue600: '#2D6FD9',
  blue800: '#1A4B99',

  green100: '#E4F7EC',
  green500: '#3FB871',
  green700: '#237A4B',

  amber100: '#FFF3DA',
  amber400: '#FFB93F',
  amber600: '#E08E00',

  red100: '#FCEAEA',
  red500: '#E15555',
  red700: '#A63333',
};

export const theme = {
  colors: {
    background: palette.gray50,
    surface: palette.white,
    border: palette.gray200,

    textPrimary: palette.gray800,
    textSecondary: palette.gray600,
    textMuted: palette.gray400,

    primary: palette.blue600,
    primaryLight: palette.blue100,
    onPrimary: palette.white,

    success: palette.green500,
    successLight: palette.green100,
    onSuccess: palette.white,

    reward: palette.amber400,
    rewardLight: palette.amber100,
    rewardText: palette.amber600,
    onReward: palette.gray800,

    danger: palette.red500,
    dangerLight: palette.red100,
    onDanger: palette.white,
  },

  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },

  radius: {
    sm: 8,
    md: 12,
    lg: 20,
    pill: 999,
  },

  typography: {
    fontFamily: 'System',
    sizes: {
      caption: 12,
      body: 15,
      subtitle: 17,
      title: 22,
      display: 28,
    },
    weights: {
      regular: '400' as const,
      medium: '500' as const,
      bold: '700' as const,
    },
  },

  shadow: {
    card: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.06,
      shadowRadius: 8,
      elevation: 2,
    },
  },
};

export type Theme = typeof theme;
