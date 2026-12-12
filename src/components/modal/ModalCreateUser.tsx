import { useState } from 'react';
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonInput,
  IonItem,
  IonModal,
  IonSegment,
  IonSegmentButton,
  IonSpinner,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import {
  closeOutline,
  eyeOffOutline,
  eyeOutline,
  lockClosedOutline,
  mailOutline,
} from 'ionicons/icons';
import { usersService } from '../../services/users/users.services';
import { createUserDto } from '../../models/userDto';
import './ModalCreateUser.css';

export interface ModalCreateUserProps {
  isOpen: boolean;
  onClose: () => void;
  /** Called after a user is created successfully. */
  onCreated?: (username: string) => void;
}

type Role = 'user' | 'admin';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ModalCreateUser: React.FC<ModalCreateUserProps> = ({ isOpen, onClose, onCreated }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<Role>('user');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const resetForm = () => {
    setEmail('');
    setPassword('');
    setRole('user');
    setShowPassword(false);
    setError('');
  };

  const handleClose = () => {
    if (isSubmitting) {
      return;
    }
    resetForm();
    onClose();
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    const trimmedEmail = email.trim();
    if (!EMAIL_RE.test(trimmedEmail)) {
      setError('Introduce un correo electrónico válido.');
      return;
    }
    if (password.length < 8) {
      setError('La contraseña temporal debe tener al menos 8 caracteres.');
      return;
    }

    const payload: createUserDto = {
      username: trimmedEmail,
      temporaryPassword: password,
      userAttributes: {
        email: trimmedEmail,
        'custom:role': role,
      },
    };

    setIsSubmitting(true);
    try {
      await usersService.createUser(payload);
      onCreated?.(trimmedEmail);
      resetForm();
      onClose();
    } catch (err) {
      console.error('ERROR CREATE USER', err);
      setError('No se pudo crear el usuario. Revisa los datos e intenta de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <IonModal
      className="create-user-modal"
      isOpen={isOpen}
      onDidDismiss={handleClose}
      breakpoints={[0, 0.9]}
      initialBreakpoint={0.9}
    >
      <IonHeader className="create-user-header">
        <IonToolbar className="create-user-toolbar">
          <IonTitle className="create-user-title">Registrar usuario</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={handleClose} disabled={isSubmitting} aria-label="Cerrar">
              <IonIcon slot="icon-only" icon={closeOutline} />
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent className="create-user-content">
        <form className="create-user-form" onSubmit={handleSubmit}>
          <IonItem className="create-user-item">
            <IonIcon slot="start" icon={mailOutline} />
            <IonInput
              type="email"
              label="Correo electrónico"
              labelPlacement="floating"
              autocapitalize="off"
              value={email}
              onIonInput={(e) => setEmail(String(e.target.value ?? ''))}
              required
            />
          </IonItem>

          <IonItem className="create-user-item">
            <IonIcon slot="start" icon={lockClosedOutline} />
            <IonInput
              type={showPassword ? 'text' : 'password'}
              label="Contraseña temporal"
              labelPlacement="floating"
              value={password}
              onIonInput={(e) => setPassword(String(e.target.value ?? ''))}
              required
            />
            <IonButton
              slot="end"
              fill="clear"
              onClick={() => setShowPassword((value) => !value)}
            >
              <IonIcon slot="icon-only" icon={showPassword ? eyeOffOutline : eyeOutline} />
            </IonButton>
          </IonItem>

          <div className="create-user-field">
            <span className="create-user-field-label">Rol</span>
            <IonSegment
              className="create-user-segment"
              value={role}
              onIonChange={(e) => setRole((e.detail.value as Role) ?? 'user')}
            >
              <IonSegmentButton value="user">Usuario</IonSegmentButton>
              <IonSegmentButton value="admin">Administrador</IonSegmentButton>
            </IonSegment>
          </div>

          {error && <p className="create-user-error">{error}</p>}

          <IonButton
            type="submit"
            expand="block"
            disabled={isSubmitting}
            className="create-user-submit"
          >
            {isSubmitting ? <IonSpinner name="crescent" /> : 'Crear usuario'}
          </IonButton>
        </form>
      </IonContent>
    </IonModal>
  );
};

export default ModalCreateUser;
