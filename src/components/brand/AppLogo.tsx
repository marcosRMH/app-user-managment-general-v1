import './AppLogo.css';

export type LogoVariant = 1 | 2 | 3;

/** Logo used across the app chrome (toolbar, etc.). Change here once chosen. */
export const DEFAULT_LOGO_VARIANT: LogoVariant = 1;

export interface AppLogoProps {
  variant?: LogoVariant;
  size?: number;
  animated?: boolean;
  className?: string;
}

const AppLogo: React.FC<AppLogoProps> = ({
  variant = 1,
  size = 72,
  animated = true,
  className,
}) => {
  const classes = `app-logo app-logo-v${variant}${animated ? ' app-logo-animated' : ''}${
    className ? ` ${className}` : ''
  }`;

  return (
    <svg
      className={classes}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      role="img"
      aria-label="Logotipo Control de Usuarios"
      xmlns="http://www.w3.org/2000/svg"
    >
      {variant === 1 && <Guardian />}
      {variant === 2 && <Nexus />}
      {variant === 3 && <AccessRing />}
    </svg>
  );
};

export default AppLogo;

/* ---------- Propuesta 1 — Guardian (escudo + usuario) ---------- */
const Guardian: React.FC = () => (
  <>
    <path
      className="logo-shield"
      d="M32 5 L54 13 V30 C54 44.5 44 54 32 59 C20 54 10 44.5 10 30 V13 Z"
      fill="var(--app-accent-soft)"
      stroke="var(--app-accent)"
      strokeWidth="2.6"
      strokeLinejoin="round"
    />
    <circle className="logo-pulse" cx="32" cy="29" r="12" stroke="var(--app-accent)" strokeWidth="1.4" opacity="0.5" />
    <circle cx="32" cy="25" r="5.2" fill="var(--app-accent)" />
    <path
      d="M22.5 42 C22.5 34.5 27 31 32 31 C37 31 41.5 34.5 41.5 42"
      fill="var(--app-accent)"
    />
  </>
);

/* ---------- Propuesta 2 — Nexus (hexágono + nodos) ---------- */
const Nexus: React.FC = () => (
  <>
    <path
      className="logo-hex"
      d="M32 6 L53 18 V42 L32 54 L11 42 V18 Z"
      fill="var(--app-accent-soft)"
      stroke="var(--app-accent)"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <g stroke="var(--app-accent)" strokeWidth="2" opacity="0.65">
      <line x1="32" y1="30" x2="32" y2="16" />
      <line x1="32" y1="30" x2="46" y2="40" />
      <line x1="32" y1="30" x2="18" y2="40" />
    </g>
    <circle className="logo-node logo-node-a" cx="32" cy="16" r="3.6" fill="var(--app-accent)" />
    <circle className="logo-node logo-node-b" cx="46" cy="40" r="3.6" fill="var(--app-accent)" />
    <circle className="logo-node logo-node-c" cx="18" cy="40" r="3.6" fill="var(--app-accent)" />
    <circle cx="32" cy="30" r="6" fill="var(--app-accent)" />
    <circle cx="32" cy="30" r="2.4" fill="var(--app-surface-2)" />
  </>
);

/* ---------- Propuesta 3 — Access Ring (anillo + usuario + check) ---------- */
const AccessRing: React.FC = () => (
  <>
    <circle
      className="logo-ring"
      cx="32"
      cy="32"
      r="26"
      stroke="var(--app-accent)"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeDasharray="10 7"
      opacity="0.75"
    />
    <circle cx="32" cy="32" r="18" fill="var(--app-accent-soft)" stroke="var(--app-accent)" strokeWidth="1.6" opacity="0.9" />
    <circle cx="32" cy="27" r="5" fill="var(--app-accent)" />
    <path d="M23.5 42 C23.5 35.5 27.5 32.5 32 32.5 C36.5 32.5 40.5 35.5 40.5 42" fill="var(--app-accent)" />
    <g className="logo-badge">
      <circle cx="49" cy="49" r="9" fill="var(--app-success)" />
      <path d="M45 49 L48 52 L53.5 46" stroke="var(--app-accent-contrast)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  </>
);
