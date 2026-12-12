import { Palette, useTheme } from '../../theme/ThemeContext';
import './PaletteSwitcher.css';

interface PaletteOption {
  value: Palette;
  name: string;
  /** Two-tone preview (approx. of the palette's orbs). */
  preview: string;
}

const OPTIONS: PaletteOption[] = [
  { value: 'a', name: 'Cian · Índigo', preview: 'linear-gradient(135deg, #06b6d4 0%, #6366f1 100%)' },
  { value: 'b', name: 'Cian · Ámbar', preview: 'linear-gradient(135deg, #06b6d4 0%, #f59e0b 100%)' },
  { value: 'c', name: 'Teal mono', preview: 'linear-gradient(135deg, #0891b2 0%, #2dd4bf 100%)' },
];

const PaletteSwitcher: React.FC = () => {
  const { palette, setPalette } = useTheme();

  return (
    <span className="palette-switcher" role="group" aria-label="Tema de color">
      {OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          className={`palette-swatch${palette === option.value ? ' palette-swatch-active' : ''}`}
          style={{ background: option.preview }}
          onClick={() => setPalette(option.value)}
          aria-label={`Paleta ${option.name}`}
          aria-pressed={palette === option.value}
          title={option.name}
        />
      ))}
    </span>
  );
};

export default PaletteSwitcher;
