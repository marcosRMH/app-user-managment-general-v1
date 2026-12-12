import { useMemo, useState } from 'react';
import {
  IonButton,
  IonContent,
  IonHeader,
  IonIcon,
  IonInput,
  IonItem,
  IonModal,
  IonSpinner,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import {
  checkmarkCircle,
  ellipseOutline,
  eyeOffOutline,
  eyeOutline,
  keyOutline,
  lockClosedOutline,
} from 'ionicons/icons';
import { authService } from '../../services/auth/auth.services';
import { confirmPasswordDto } from '../../models/authDto';
import './ModalChangePassword.css';

export interface ModalChangePasswordProps {
  isOpen: boolean;
  userName: string;
  session: string;
  onClose: () => void;
  /** Called after the temporary password is changed and a session is established. */
  onSuccess: () => void;
}

interface Rule {
  label: string;
  test: (value: string) => boolean;
}

const RULES: Rule[] = [
  { label: 'Al menos 8 caracteres', test: (v) => v.length >= 8 },
  { label: 'Una letra mayúscula', test: (v) => /[A-Z]/.test(v) },
  { label: 'Una letra minúscula', test: (v) => /[a-z]/.test(v) },
  { label: 'Un número', test: (v) => /\d/.test(v) },
  { label: 'Un símbolo', test: (v) => /[^A-Za-z0-9]/.test(v) },
];

const ModalChangePassword: React.FC<ModalChangePasswordProps> = ({
  isOpen,
  userName,
  session,
  onClose,
  onSuccess,
}) => {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const ruleState = useMemo(() => RULES.map((rule) => rule.test(password)), [password]);
  const allRulesPass = ruleState.every(Boolean);
  const matches = confirm.length > 0 && password === confirm;
  const canSubmit = allRulesPass && matches && !isSubmitting;

  const resetForm = () => {
    setPassword('');
    setConfirm('');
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

    if (!allRulesPass) {
      setError('La contraseña no cumple con todos los requisitos.');
      return;
    }
    if (!matches) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    const payload: confirmPasswordDto = {
      username: userName,
      newPassword: password,
      session,
    };

    setIsSubmitting(true);
    try {
      await authService.confirmPassword(payload);
      resetForm();
      onSuccess();
    } catch (err) {
      console.error('ERROR CONFIRM PASSWORD', err);
      setError('No se pudo cambiar la contraseña. La sesión puede haber expirado; inicia sesión de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <IonModal
      className="change-pw-modal"
      isOpen={isOpen}
      onDidDismiss={handleClose}
      backdropDismiss={false}
      breakpoints={[0, 0.95]}
      initialBreakpoint={0.95}
    >
      <IonHeader className="change-pw-header">
        <IonToolbar className="change-pw-toolbar">
          <IonTitle className="change-pw-title">Cambiar contraseña</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="change-pw-content">
        <form className="change-pw-form" onSubmit={handleSubmit}>
          <div className="change-pw-intro">
            <span className="change-pw-badge">
              <IonIcon icon={keyOutline} />
            </span>
            <p>
              Tu contraseña es temporal. Define una nueva contraseña para continuar.
            </p>
          </div>

          <IonItem className="change-pw-item">
            <IonIcon slot="start" icon={lockClosedOutline} />
            <IonInput
              type={showPassword ? 'text' : 'password'}
              label="Nueva contraseña"
              labelPlacement="floating"
              value={password}
              onIonInput={(e) => setPassword(String(e.target.value ?? ''))}
              required
            />
            <IonButton slot="end" fill="clear" onClick={() => setShowPassword((v) => !v)}>
              <IonIcon slot="icon-only" icon={showPassword ? eyeOffOutline : eyeOutline} />
            </IonButton>
          </IonItem>

          <IonItem className="change-pw-item">
            <IonIcon slot="start" icon={lockClosedOutline} />
            <IonInput
              type={showPassword ? 'text' : 'password'}
              label="Confirmar contraseña"
              labelPlacement="floating"
              value={confirm}
              onIonInput={(e) => setConfirm(String(e.target.value ?? ''))}
              required
            />
          </IonItem>

          <ul className="change-pw-rules">
            {RULES.map((rule, index) => (
              <li
                key={rule.label}
                className={ruleState[index] ? 'change-pw-rule-ok' : ''}
              >
                <IonIcon icon={ruleState[index] ? checkmarkCircle : ellipseOutline} />
                {rule.label}
              </li>
            ))}
            <li className={matches ? 'change-pw-rule-ok' : ''}>
              <IonIcon icon={matches ? checkmarkCircle : ellipseOutline} />
              Las contraseñas coinciden
            </li>
          </ul>

          {error && <p className="change-pw-error">{error}</p>}

          <IonButton
            type="submit"
            expand="block"
            disabled={!canSubmit}
            className="change-pw-submit"
          >
            {isSubmitting ? <IonSpinner name="crescent" /> : 'Guardar y continuar'}
          </IonButton>
        </form>
      </IonContent>
    </IonModal>
  );
};

export default ModalChangePassword;
