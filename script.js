const paletteEl = document.getElementById('palette');
const generateBtn = document.getElementById('generate');
const SWATCH_COUNT = 5;

function randomHex() {
  const hex = Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0');
  return `#${hex}`;
}

function getLuminance(hex) {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

function generatePalette() {
  paletteEl.innerHTML = '';
  for (let i = 0; i < SWATCH_COUNT; i++) {
    const color = randomHex();
    const textColor = getLuminance(color) > 0.6 ? '#000' : '#fff';

    const swatch = document.createElement('div');
    swatch.className = 'swatch';
    swatch.style.background = color;

    const copiedTag = document.createElement('span');
    copiedTag.className = 'copied-tag';
    copiedTag.textContent = 'Copiado!';
    copiedTag.style.color = textColor;

    const label = document.createElement('span');
    label.className = 'hex-label';
    label.textContent = color.toUpperCase();
    label.style.color = textColor;

    swatch.appendChild(copiedTag);
    swatch.appendChild(label);

    swatch.addEventListener('click', async () => {
      await navigator.clipboard.writeText(color);
      copiedTag.classList.add('show');
      setTimeout(() => copiedTag.classList.remove('show'), 1000);
    });

    paletteEl.appendChild(swatch);
  }
}

generateBtn.addEventListener('click', generatePalette);
document.addEventListener('keydown', (e) => {
  if (e.code === 'Space') {
    e.preventDefault();
    generatePalette();
  }
});

generatePalette();
