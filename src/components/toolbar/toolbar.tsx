import {
  IonButton,
  IonButtons,
  IonHeader,
  IonIcon,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { logOutOutline } from 'ionicons/icons';

export interface ToolbarProps {
  title: string;
  onLogout?: () => void;
}

const Toolbar: React.FC<ToolbarProps> = ({ title, onLogout }) => (
  <IonHeader>
    <IonToolbar>
      <IonTitle size="large">{title}</IonTitle>
      {onLogout && (
        <IonButtons slot="end">
          <IonButton onClick={onLogout}>
            <IonIcon slot="start" icon={logOutOutline} />
            Cerrar sesión
          </IonButton>
        </IonButtons>
      )}
    </IonToolbar>
  </IonHeader>
);

export default Toolbar;
