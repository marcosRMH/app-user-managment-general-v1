import { useState } from 'react';
import {
  IonButton,
  IonContent,
  IonIcon,
  IonInput,
  IonItem,
  IonPage,
  IonSpinner,
} from '@ionic/react';
import {
  eyeOffOutline,
  eyeOutline,
  keyOutline,
  lockClosedOutline,
  mailOutline,
  personOutline,
  shieldCheckmarkOutline,
} from 'ionicons/icons';
import './Login.css';
import { useHistory } from 'react-router-dom';
import { authService } from '../../services/auth/auth.services'
import { localSession } from '../../services/config-local-session'
import { loginDto, requiresPasswordChange } from '../../models/authDto';
import ModalSelector from '../../components/modal/ModalSelector';
import ModalChangePassword from '../../components/modal/ModalChangePassword';

const HUB = { x: 50, y: 14 };

const CONNECTIONS = [
  { x: 14, y: 34 },
  { x: 86, y: 30 },
  { x: 16, y: 80 },
  { x: 84, y: 78 },
];

const KEY_DURATION = 7;
const KEY_STAGGER = 1.8;

const NET_PARTICLES = [
  { left: 8, top: 12, delay: 0, dur: 9 },
  { left: 22, top: 84, delay: 1.5, dur: 11 },
  { left: 55, top: 6, delay: 0.8, dur: 10 },
  { left: 68, top: 30, delay: 2.2, dur: 12 },
  { left: 90, top: 48, delay: 1, dur: 9.5 },
  { left: 33, top: 60, delay: 3, dur: 13 },
  { left: 75, top: 90, delay: 0.4, dur: 10.5 },
  { left: 48, top: 22, delay: 2.6, dur: 11.5 },
];

const Login: React.FC = () => {
  const history = useHistory();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [passwordChange, setPasswordChange] = useState<{ userName: string; session: string } | null>(null);

  const handleModalConfirm = (value: string) => {
    if (value === 'PORTAL_ADMIN_WEB') {
      history.push('/home');
    }
  };

  const handleLogout = async () => {
    try {
      await authService.logOut(localSession.getAccessToken() ?? '');
    } catch (error) {
      console.error('ERROR LOGOUT', error);
    } finally {
      history.push('/login');
    }
  };

  const keyStyle = (index: number) =>
    ({
      '--dx': `${CONNECTIONS[index].x}%`,
      '--dy': `${CONNECTIONS[index].y}%`,
      animationDuration: `${KEY_DURATION}s`,
      animationDelay: `${index * KEY_STAGGER}s`,
    } as React.CSSProperties);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    const request: loginDto = {
      email: email,
      password: password,
    };

    setIsLoading(true);
    try {
      const response = await authService.login(request);
      const data = response.data?.data;

      if (requiresPasswordChange(data)) {
        // Temporary password: send the user through the change-password flow.
        setPasswordChange({ userName: data.userName, session: data.session });
      } else {
        setShowModal(true);
      }
    } catch (err) {
      console.error('ERROR LOGIN', err);
      setError('No se pudo iniciar sesión. Verifica tus credenciales e intenta de nuevo.');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordChanged = () => {
    // A session is now stored. If the user belongs to groups, let them choose a
    // destination; otherwise (e.g. a freshly onboarded user) go straight in.
    setPasswordChange(null);
    const groups = localSession.getGroups() ?? [];
    if (groups.length > 0) {
      setShowModal(true);
    } else {
      history.push('/home');
    }
  };

  return (
    <IonPage className="login-page">
      <IonContent fullscreen className="login-content">
        <div className="login-bg">
          <span className="login-glow login-glow-a" />
          <span className="login-glow login-glow-b" />
          <span className="login-grid" />

          <svg className="net-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
            {CONNECTIONS.map((conn, index) => (
              <path
                key={`conn-${index}`}
                d={`M ${HUB.x} ${HUB.y} L ${conn.x} ${conn.y}`}
                className="net-path"
                vectorEffect="non-scaling-stroke"
                style={{
                  animationDuration: `${KEY_DURATION}s`,
                  animationDelay: `${index * KEY_STAGGER}s`,
                }}
              />
            ))}
          </svg>

          {CONNECTIONS.map((_, index) => (
            <span key={`key-${index}`} className="conn-key" style={keyStyle(index)}>
              <IonIcon icon={keyOutline} />
            </span>
          ))}

          {CONNECTIONS.map((conn, index) => (
            <div
              key={`node-${index}`}
              className="net-node net-node-conn"
              style={{
                left: `${conn.x}%`,
                top: `${conn.y}%`,
                animationDuration: `${KEY_DURATION}s`,
                animationDelay: `${index * KEY_STAGGER}s`,
              }}
            >
              <IonIcon
                icon={personOutline}
                className="node-person"
                style={{ animationDuration: `${KEY_DURATION}s`, animationDelay: `${index * KEY_STAGGER}s` }}
              />
              <IonIcon
                icon={keyOutline}
                className="node-key"
                style={{ animationDuration: `${KEY_DURATION}s`, animationDelay: `${index * KEY_STAGGER}s` }}
              />
            </div>
          ))}

          <div className="net-node net-node-hub" style={{ left: `${HUB.x}%`, top: `${HUB.y}%` }}>
            <IonIcon icon={shieldCheckmarkOutline} />
          </div>

          {NET_PARTICLES.map((particle, index) => (
            <span
              key={`particle-${index}`}
              className="net-particle"
              style={{
                left: `${particle.left}%`,
                top: `${particle.top}%`,
                animationDelay: `${particle.delay}s`,
                animationDuration: `${particle.dur}s`,
              }}
            />
          ))}
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="animate-fade-in-down login-header">
            <div className="login-logo">
              <IonIcon icon={shieldCheckmarkOutline} />
            </div>
            <h1>Control de Usuarios</h1>
            <p>Panel de administración de usuarios y métricas</p>
          </div>

          <div className="animate-fade-in-up login-card">
            <h2>Iniciar sesión</h2>

            <IonItem className="login-item animate-fade-in-up">
              <IonIcon slot="start" icon={mailOutline} />
              <IonInput
                type="email"
                label="Correo electrónico"
                labelPlacement="floating"
                value={email}
                onIonInput={(e) => setEmail(String(e.target.value))}
                required
              />
            </IonItem>

            <IonItem className="login-item animate-fade-in-up [animation-delay:100ms]">
              <IonIcon slot="start" icon={lockClosedOutline} />
              <IonInput
                type={showPassword ? 'text' : 'password'}
                label="Contraseña"
                labelPlacement="floating"
                value={password}
                onIonInput={(e) => setPassword(String(e.target.value))}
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

            {error && <p className="login-error animate-fade-in-up">{error}</p>}

            <IonButton
              type="submit"
              expand="block"
              disabled={isLoading}
              className="login-submit animate-fade-in-up [animation-delay:200ms]"
            >
              {isLoading ? <IonSpinner name="crescent" /> : 'Ingresar'}
            </IonButton>
          </div>
        </form>
      </IonContent>

      <ModalChangePassword
        isOpen={!!passwordChange}
        userName={passwordChange?.userName ?? ''}
        session={passwordChange?.session ?? ''}
        onClose={() => setPasswordChange(null)}
        onSuccess={handlePasswordChanged}
      />

      <ModalSelector
        isOpen={showModal}
        title="¿A dónde quieres ir?"
        options={(localSession.getGroups() ?? []).map((group) => ({
          value: group,
          label: group,
        }))}
        onClose={() => setShowModal(false)}
        onCancel={handleLogout}
        onConfirm={handleModalConfirm}
      />
    </IonPage>
  );
};

export default Login;
