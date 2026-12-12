import {
  IonButton,
  IonButtons,
  IonHeader,
  IonIcon,
  IonToolbar,
} from '@ionic/react';
import { logOutOutline } from 'ionicons/icons';
import AppLogo, { DEFAULT_LOGO_VARIANT } from '../brand/AppLogo';
import ThemeToggle from '../theme-toggle/ThemeToggle';
import PaletteSwitcher from '../theme-toggle/PaletteSwitcher';
import './toolbar.css';

export interface ToolbarProps {
  title: string;
  onLogout?: () => void;
}

const Toolbar: React.FC<ToolbarProps> = ({ title, onLogout }) => (
  <IonHeader className="app-header">
    <IonToolbar className="app-toolbar" aria-label={title}>
      <IonButtons slot="start">
        <span className="app-toolbar-brand">
          <AppLogo variant={DEFAULT_LOGO_VARIANT} size={32} animated={false} />
        </span>
      </IonButtons>
      <IonButtons slot="end">
        <PaletteSwitcher />
        <ThemeToggle />
        {onLogout && (
          <IonButton className="app-toolbar-logout" onClick={onLogout}>
            <IonIcon slot="start" icon={logOutOutline} />
            Cerrar sesión
          </IonButton>
        )}
      </IonButtons>
    </IonToolbar>
  </IonHeader>
);

export default Toolbar;
