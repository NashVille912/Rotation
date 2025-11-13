import { Dimensions, Platform } from 'react-native';

// Heurística simple y más robusta para distinguir tablets de teléfonos.
// Usamos la menor dimensión (en dp) y aplicamos un umbral de 600dp
// que es una práctica común en Android/iPad detection.
export const isTablet = (): boolean => {
  const { width, height } = Dimensions.get('window');
  const minDim = Math.min(width, height);

  // Umbral razonable: si la menor dimensión es >= 600dp, lo consideramos tablet
  if (minDim >= 600) return true;

  // Fallbacks platform-specific: iPads suelen tener long sides >= 768
  if (Platform.OS === 'ios' && (width >= 768 || height >= 768)) return true;

  return false;
};

export const getPlayerSize = (): number => {
  // Teléfonos más pequeños usan 44, tablets 80
  return isTablet() ? 80 : 60;
};

export const getPlayerGap = (): number => {
  return isTablet() ? 24 : 8;
};

export const getCourtPadding = (): number => {
  return isTablet() ? 12 : 6;
};
