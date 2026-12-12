import './AnimatedBackground.css';

export interface AnimatedBackgroundProps {
  /** Extra class to tweak placement from the host page. */
  className?: string;
}

/**
 * Soft, theme-aware animated backdrop: drifting blurred orbs over a faint grid.
 * Purely decorative — hidden from assistive tech and stilled when the user
 * prefers reduced motion.
 */
const AnimatedBackground: React.FC<AnimatedBackgroundProps> = ({ className }) => (
  <div className={`anim-bg${className ? ` ${className}` : ''}`} aria-hidden="true">
    <span className="anim-bg-grid" />
    <span className="anim-bg-orb anim-bg-orb-1" />
    <span className="anim-bg-orb anim-bg-orb-2" />
    <span className="anim-bg-orb anim-bg-orb-3" />
  </div>
);

export default AnimatedBackground;
