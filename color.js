const hexInput = document.getElementById('hex');
const rgbInput = document.getElementById('rgb');
const hslInput = document.getElementById('hsl');
const colorPreview = document.getElementById('color-preview');

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
}

function rgbToHex(r, g, b) {
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

function rgbToHsl(r, g, b) {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;

  if (max === min) {
    h = s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }

  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}

function hslToRgb(h, s, l) {
  h /= 360;
  s /= 100;
  l /= 100;
  const hue2rgb = (p, q, t) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1/6) return p + (q - p) * 6 * t;
    if (t < 1/2) return q;
    if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
    return p;
  };
  let r, g, b;
  if (s === 0) {
    r = g = b = l;
  } else {
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1/3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1/3);
  }
  return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
}

function updateFromHex() {
  const rgb = hexToRgb(hexInput.value);
  if (rgb) {
    rgbInput.value = `${rgb.r}, ${rgb.g}, ${rgb.b}`;
    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    hslInput.value = `${hsl[0]}, ${hsl[1]}%, ${hsl[2]}%`;
    colorPreview.style.background = hexInput.value;
  }
}

function updateFromRgb() {
  const match = rgbInput.value.match(/(\d+),\s*(\d+),\s*(\d+)/);
  if (match) {
    const r = parseInt(match[1]), g = parseInt(match[2]), b = parseInt(match[3]);
    hexInput.value = rgbToHex(r, g, b);
    const hsl = rgbToHsl(r, g, b);
    hslInput.value = `${hsl[0]}, ${hsl[1]}%, ${hsl[2]}%`;
    colorPreview.style.background = `rgb(${r}, ${g}, ${b})`;
  }
}

function updateFromHsl() {
  const match = hslInput.value.match(/(\d+),\s*(\d+)%,\s*(\d+)%/);
  if (match) {
    const h = parseInt(match[1]), s = parseInt(match[2]), l = parseInt(match[3]);
    const rgb = hslToRgb(h, s, l);
    rgbInput.value = `${rgb[0]}, ${rgb[1]}, ${rgb[2]}`;
    hexInput.value = rgbToHex(rgb[0], rgb[1], rgb[2]);
    colorPreview.style.background = `hsl(${h}, ${s}%, ${l}%)`;
  }
}

hexInput.addEventListener('input', updateFromHex);
rgbInput.addEventListener('input', updateFromRgb);
hslInput.addEventListener('input', updateFromHsl);
