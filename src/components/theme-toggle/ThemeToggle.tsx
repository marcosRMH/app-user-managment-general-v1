import { IonButton, IonIcon } from '@ionic/react';
import { moon, sunny } from 'ionicons/icons';
import { useTheme } from '../../theme/ThemeContext';
import './ThemeToggle.css';

export interface ThemeToggleProps {
  /** Render without the IonButtons wrapper styling tweaks (e.g. inside a plain layout). */
  className?: string;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ className }) => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <IonButton
      fill="clear"
      className={`theme-toggle${className ? ` ${className}` : ''}`}
      onClick={toggleTheme}
      aria-label={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
      title={isDark ? 'Tema claro' : 'Tema oscuro'}
    >
      <IonIcon slot="icon-only" icon={isDark ? sunny : moon} />
    </IonButton>
  );
};

export default ThemeToggle;
