import { IonAlert } from '@ionic/react';

export interface ModalLogoutProps {
  isOpen: boolean;
  onDismiss: () => void;
}

const ModalLogout: React.FC<ModalLogoutProps> = ({ isOpen, onDismiss }) => (
  <IonAlert
    isOpen={isOpen}
    header="Sesión cerrada"
    message="La sesión se cerró correctamente."
    buttons={[{ text: 'Aceptar' }]}
    onDidDismiss={onDismiss}
  />
);

export default ModalLogout;
