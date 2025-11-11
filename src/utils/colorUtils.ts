export const hexToRgb = (hex: string) => {
  const sanitized = hex.replace('#', '');
  const bigint = parseInt(
    sanitized.length === 3 
      ? sanitized.split('').map(c => c + c).join('') 
      : sanitized, 
    16
  );
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return { r, g, b };
};

export const rgbToHex = (r: number, g: number, b: number) => {
  const toHex = (n: number) => n.toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
};

export const shade = (hex: string, percent: number) => {
  const { r, g, b } = hexToRgb(hex);
  const t = percent < 0 ? 0 : 255;
  const p = Math.abs(percent);
  const R = Math.round((t - r) * p) + r;
  const G = Math.round((t - g) * p) + g;
  const B = Math.round((t - b) * p) + b;
  return rgbToHex(R, G, B);
};

export const gradientFor = (color: string) => {
  const dark = shade(color, -0.35);
  return `linear-gradient(135deg, ${color} 0%, ${dark} 100%)`;
};

export const playerStyleFor = (color: string) => ({
  background: gradientFor(color),
  borderColor: shade(color, 0.2)
} as React.CSSProperties);

export const buttonStyleFor = (color: string) => ({
  background: gradientFor(color)
} as React.CSSProperties);
