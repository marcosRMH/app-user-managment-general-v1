import { useState } from 'react';
import { IonContent, IonIcon, IonPage } from '@ionic/react';
import {
  checkmarkCircleOutline,
  chevronForwardOutline,
  closeCircleOutline,
  layersOutline,
  peopleOutline,
} from 'ionicons/icons';
import { useHistory } from 'react-router-dom';
import Toolbar from '../../components/toolbar/toolbar';
import AnimatedBackground from '../../components/background/AnimatedBackground';
import AppLogo, { LogoVariant } from '../../components/brand/AppLogo';
import { mockUsers } from '../../mocks/users';
import './home.css';

const LOGO_PROPOSALS: { variant: LogoVariant; name: string }[] = [
  { variant: 1, name: 'Guardian' },
  { variant: 2, name: 'Nexus' },
  { variant: 3, name: 'Access Ring' },
];

const Home: React.FC = () => {
  const history = useHistory();
  const [logoVariant, setLogoVariant] = useState<LogoVariant>(1);

  const total = mockUsers.length;
  const active = mockUsers.filter((u) => u.status === 'active').length;
  const inactive = total - active;
  const groups = new Set(mockUsers.flatMap((u) => u.groups)).size;

  const stats = [
    { icon: peopleOutline, label: 'Usuarios', value: total, tone: 'accent' },
    { icon: checkmarkCircleOutline, label: 'Activos', value: active, tone: 'success' },
    { icon: closeCircleOutline, label: 'Inactivos', value: inactive, tone: 'danger' },
    { icon: layersOutline, label: 'Grupos', value: groups, tone: 'accent' },
  ] as const;

  return (
    <IonPage className="home-page">
      <Toolbar title="Home" />
      <IonContent fullscreen>
        <AnimatedBackground />
        <div className="home-wrap">
          <header className="home-hero animate-fade-in-down">
            <div className="home-logo">
              <AppLogo variant={logoVariant} size={76} />
            </div>
            <p className="home-eyebrow">Panel de administración</p>
            <h1>Control de Usuarios</h1>
            <p className="home-sub">
              Resumen general de usuarios y métricas del sistema.
            </p>
          </header>

          <section className="home-proposals animate-fade-in-up">
            <span className="home-proposals-label">Propuesta de logo</span>
            <div className="home-proposals-row">
              {LOGO_PROPOSALS.map((proposal) => (
                <button
                  key={proposal.variant}
                  type="button"
                  className={`home-proposal${
                    logoVariant === proposal.variant ? ' home-proposal-active' : ''
                  }`}
                  onClick={() => setLogoVariant(proposal.variant)}
                >
                  <AppLogo variant={proposal.variant} size={34} animated={false} />
                  <span>{proposal.name}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="home-stats">
            {stats.map((stat, index) => (
              <article
                key={stat.label}
                className={`home-stat home-stat-${stat.tone} animate-fade-in-up`}
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <span className="home-stat-icon">
                  <IonIcon icon={stat.icon} />
                </span>
                <span className="home-stat-value">{stat.value}</span>
                <span className="home-stat-label">{stat.label}</span>
              </article>
            ))}
          </section>

          <button
            type="button"
            className="home-cta animate-fade-in-up"
            onClick={() => history.push('/usuarios')}
          >
            <span className="home-cta-icon">
              <IonIcon icon={peopleOutline} />
            </span>
            <span className="home-cta-text">
              <strong>Gestionar usuarios</strong>
              <small>Ver, buscar y revisar el estado de cada cuenta</small>
            </span>
            <IonIcon className="home-cta-arrow" icon={chevronForwardOutline} />
          </button>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Home;
