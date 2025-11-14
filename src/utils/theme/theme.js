import { Appearance } from 'react-native';

const lightColors = {
  primary: '#007BFF',
  background: '#FFFFFF',
  surface: '#F9F9F9',
  text: '#000000',
  secondaryText: '#555555',
  accent: '#4CAF50',
  error: '#FF3B30',
  border: '#E0E0E0',
};

const darkColors = {
  primary: '#007BFF',
  background: '#000000',
  surface: '#121212',
  text: '#FFFFFF',
  secondaryText: '#AAAAAA',
  accent: '#4CAF50',
  error: '#FF453A',
  border: '#333333',
};

const typography = {
  fontFamily: 'Catamaran-Regular',
  heading1: { fontSize: 28, fontWeight: '700' },
  heading2: { fontSize: 22, fontWeight: '600' },
  body: { fontSize: 16, fontWeight: '400' },
  small: { fontSize: 13, fontWeight: '300' },
};

const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

const commonComponents = {
  button: {
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  card: {
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
  },
};

const Theme = {
  light: {
    colors: lightColors,
    typography,
    spacing,
    components: commonComponents,
  },
  dark: {
    colors: darkColors,
    typography,
    spacing,
    components: commonComponents,
  },
};

// Auto-detect theme from system setting
const currentScheme = Appearance.getColorScheme(); // 'light' | 'dark'
const currentTheme =
  currentScheme === 'dark' ? Theme.dark : Theme.light;

export { Theme, currentTheme };
