import { useMemo, useRef, useState } from 'react';
import {
  IonContent,
  IonIcon,
  IonPage,
  IonRefresher,
  IonRefresherContent,
  IonSpinner,
  useIonViewWillEnter,
} from '@ionic/react';
import {
  addOutline,
  alertCircleOutline,
  closeOutline,
  createOutline,
  imageOutline,
  layersOutline,
  personCircleOutline,
  sparklesOutline,
  timeOutline,
} from 'ionicons/icons';
import Toolbar from '../../components/toolbar/toolbar';
import AnimatedBackground from '../../components/background/AnimatedBackground';
import ModalPortfolioEdit, { EditPayload } from '../../components/modal/ModalPortfolioEdit';
import { portfolioService } from '../../services/portfolio/portfolio.services';
import {
  CarouselItem,
  LangText,
  PortfolioData,
  PortfolioDrafts,
  PortfolioLang,
  PortfolioSection,
  ProjectItem,
  SkillGroup,
} from '../../models/portfolioDto';
import { buildPortfolioView } from './portfolio.utils';
import './portfolio.css';

const EMPTY_DRAFTS: PortfolioDrafts = {
  about: null,
  experience: [],
  projects: [],
  skills: [],
  gallery: [],
};

const Portfolio: React.FC = () => {
  const [raw, setRaw] = useState<PortfolioData | null>(null);
  const [lang, setLang] = useState<PortfolioLang>('es');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [drafts, setDrafts] = useState<PortfolioDrafts>(EMPTY_DRAFTS);
  const [editSection, setEditSection] = useState<PortfolioSection | null>(null);
  const didFetch = useRef(false);

  const loadPortfolio = async () => {
    setIsLoading(true);
    setError('');
    try {
      const response = await portfolioService.getPortfolio('es');
      setRaw(response.data?.data ?? null);
    } catch (err) {
      console.error('ERROR PORTFOLIO', err);
      setError('No se pudo cargar el portafolio. Intenta de nuevo.');
    } finally {
      setIsLoading(false);
    }
  };

  useIonViewWillEnter(() => {
    if (didFetch.current) {
      return;
    }
    didFetch.current = true;
    loadPortfolio();
  });

  const handleRefresh = async (event: CustomEvent) => {
    await loadPortfolio();
    event.detail.complete();
  };

  const view = useMemo(() => buildPortfolioView(raw ?? undefined, lang), [raw, lang]);
  const aboutBoth = useMemo<LangText>(
    () => ({
      es: buildPortfolioView(raw ?? undefined, 'es').aboutMe,
      en: buildPortfolioView(raw ?? undefined, 'en').aboutMe,
    }),
    [raw],
  );

  // Draft skill groups (grouped by the active-language category label)
  const draftSkillGroups = useMemo(() => {
    const map = new Map<string, { group: SkillGroup; indices: number[] }>();
    drafts.skills.forEach((d, i) => {
      const key = d.category[lang];
      const entry = map.get(key) ?? { group: { group: key, items: [] }, indices: [] };
      entry.group.items.push(d.skill);
      entry.indices.push(i);
      map.set(key, entry);
    });
    return [...map.values()];
  }, [drafts.skills, lang]);

  const aboutText = drafts.about ? drafts.about[lang] : view.aboutMe;
  const hasSkills = view.skills.length + draftSkillGroups.length > 0;
  const hasExperience = view.experience.length + drafts.experience.length > 0;
  const hasProjects = view.projects.length + drafts.projects.length > 0;
  const hasCarousel = view.carousel.length + drafts.gallery.length > 0;

  const handleSubmit = (payload: EditPayload) => {
    setDrafts((prev) => {
      switch (payload.section) {
        case 'about':
          return { ...prev, about: payload.data };
        case 'experience':
          return { ...prev, experience: [...prev.experience, payload.data] };
        case 'projects':
          return { ...prev, projects: [...prev.projects, payload.data] };
        case 'skills':
          return { ...prev, skills: [...prev.skills, ...payload.data] };
        case 'gallery':
          return { ...prev, gallery: [...prev.gallery, payload.data] };
        default:
          return prev;
      }
    });
    setEditSection(null);
  };

  const removeFrom = (key: 'experience' | 'projects' | 'gallery', index: number) =>
    setDrafts((prev) => ({ ...prev, [key]: prev[key].filter((_, i) => i !== index) }));

  const removeSkillGroup = (indices: number[]) =>
    setDrafts((prev) => ({
      ...prev,
      skills: prev.skills.filter((_, i) => !indices.includes(i)),
    }));

  return (
    <IonPage className="portfolio-page">
      <Toolbar title="Portafolio" />
      <IonContent fullscreen>
        <AnimatedBackground />

        <div className="pf-wrap">
          <header className="pf-head animate-fade-in-down">
            <div>
              <p className="pf-eyebrow">Portafolio · DynamoDB</p>
              <h1>Datos del portafolio</h1>
            </div>
            <div className="pf-lang" role="group" aria-label="Idioma">
              {(['es', 'en'] as PortfolioLang[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  className={`pf-lang-btn${lang === code ? ' pf-lang-active' : ''}`}
                  onClick={() => setLang(code)}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>
          </header>

          <IonRefresher slot="fixed" onIonRefresh={handleRefresh}>
            <IonRefresherContent />
          </IonRefresher>

          {isLoading ? (
            <div className="pf-state">
              <IonSpinner name="crescent" />
              <p>Cargando portafolio…</p>
            </div>
          ) : error ? (
            <div className="pf-state pf-state-error">
              <IonIcon icon={alertCircleOutline} />
              <p>{error}</p>
            </div>
          ) : (
            <>
              <Section
                icon={personCircleOutline}
                title="Sobre mí"
                actionIcon={createOutline}
                actionLabel="Actualizar sobre mí"
                onAction={() => setEditSection('about')}
              >
                <p className={`pf-about${drafts.about ? ' pf-about-draft' : ''}`}>
                  {drafts.about && (
                    <span className="pf-draft-inline">
                      <span className="pf-draft-badge">Borrador</span>
                      <button
                        type="button"
                        className="pf-draft-remove"
                        aria-label="Revertir"
                        onClick={() => setDrafts((p) => ({ ...p, about: null }))}
                      >
                        <IonIcon icon={closeOutline} />
                      </button>
                    </span>
                  )}
                  {aboutText || 'Sin contenido.'}
                </p>
              </Section>

              {hasSkills && (
                <Section
                  icon={sparklesOutline}
                  title="Habilidades"
                  actionIcon={addOutline}
                  actionLabel="Agregar habilidad"
                  onAction={() => setEditSection('skills')}
                >
                  <div className="pf-skill-groups">
                    {view.skills.map((group) => (
                      <SkillGroupView key={group.group} group={group} />
                    ))}
                    {draftSkillGroups.map((entry, i) => (
                      <SkillGroupView
                        key={`draft-skill-${i}`}
                        group={entry.group}
                        onRemove={() => removeSkillGroup(entry.indices)}
                      />
                    ))}
                  </div>
                </Section>
              )}

              {hasExperience && (
                <Section
                  icon={timeOutline}
                  title="Experiencia"
                  actionIcon={addOutline}
                  actionLabel="Agregar experiencia"
                  onAction={() => setEditSection('experience')}
                >
                  <div className="pf-cards">
                    {view.experience.map((exp, i) => (
                      <article key={`exp-${i}`} className="pf-card">
                        <div className="pf-card-top">
                          <h3>{exp.role}</h3>
                          {exp.time && <span className="pf-time">{exp.time}</span>}
                        </div>
                        <p>{exp.text}</p>
                      </article>
                    ))}
                    {drafts.experience.map((d, i) => (
                      <article key={`exp-draft-${i}`} className="pf-card pf-card-draft">
                        <DraftHead onRemove={() => removeFrom('experience', i)} />
                        <div className="pf-card-top">
                          <h3>{d.role[lang]}</h3>
                          {d.time && <span className="pf-time">{d.time}</span>}
                        </div>
                        <p>{d.text[lang]}</p>
                      </article>
                    ))}
                  </div>
                </Section>
              )}

              {hasProjects && (
                <Section
                  icon={layersOutline}
                  title={`Proyectos (${view.projects.length + drafts.projects.length})`}
                  actionIcon={addOutline}
                  actionLabel="Agregar proyecto"
                  onAction={() => setEditSection('projects')}
                >
                  <div className="pf-cards">
                    {view.projects.map((project, i) => (
                      <ProjectCard key={`proj-${i}`} project={project} />
                    ))}
                    {drafts.projects.map((d, i) => (
                      <ProjectCard
                        key={`proj-draft-${i}`}
                        project={{ name: d.name[lang], text: d.text[lang], tech: d.tech }}
                        onRemove={() => removeFrom('projects', i)}
                      />
                    ))}
                  </div>
                </Section>
              )}

              {hasCarousel && (
                <Section
                  icon={imageOutline}
                  title="Galería"
                  actionIcon={addOutline}
                  actionLabel="Agregar a galería"
                  onAction={() => setEditSection('gallery')}
                >
                  <div className="pf-cards">
                    {view.carousel.map((item, i) => (
                      <GalleryCard key={`car-${i}`} item={item} />
                    ))}
                    {drafts.gallery.map((d, i) => (
                      <GalleryCard
                        key={`car-draft-${i}`}
                        item={{ img: d.img, desc: d.desc[lang] }}
                        onRemove={() => removeFrom('gallery', i)}
                      />
                    ))}
                  </div>
                </Section>
              )}
            </>
          )}
        </div>
      </IonContent>

      <ModalPortfolioEdit
        isOpen={editSection !== null}
        section={editSection ?? 'about'}
        initialAbout={drafts.about ?? aboutBoth}
        categorySuggestions={view.skills.map((g) => g.group)}
        onClose={() => setEditSection(null)}
        onSubmit={handleSubmit}
      />
    </IonPage>
  );
};

/* --- building blocks --- */

interface SectionProps {
  icon: string;
  title: string;
  actionIcon?: string;
  actionLabel?: string;
  onAction?: () => void;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ icon, title, actionIcon, actionLabel, onAction, children }) => (
  <section className="pf-section animate-fade-in-up">
    <div className="pf-section-head">
      <span className="pf-section-icon">
        <IonIcon icon={icon} />
      </span>
      <h2>{title}</h2>
      {onAction && actionIcon && (
        <button type="button" className="pf-section-action" aria-label={actionLabel} onClick={onAction}>
          <IonIcon icon={actionIcon} />
        </button>
      )}
    </div>
    {children}
  </section>
);

const DraftHead: React.FC<{ onRemove: () => void }> = ({ onRemove }) => (
  <div className="pf-draft-head">
    <span className="pf-draft-badge">Borrador</span>
    <button type="button" className="pf-draft-remove" aria-label="Quitar" onClick={onRemove}>
      <IonIcon icon={closeOutline} />
    </button>
  </div>
);

const SkillGroupView: React.FC<{ group: SkillGroup; onRemove?: () => void }> = ({ group, onRemove }) => (
  <div className={`pf-skill-group${onRemove ? ' pf-skill-group-draft' : ''}`}>
    {onRemove && <DraftHead onRemove={onRemove} />}
    <h3>{group.group}</h3>
    <div className="pf-chips">
      {group.items.map((item) => (
        <span key={item} className="pf-chip">{item}</span>
      ))}
    </div>
  </div>
);

const ProjectCard: React.FC<{ project: ProjectItem; onRemove?: () => void }> = ({ project, onRemove }) => (
  <article className={`pf-card${onRemove ? ' pf-card-draft' : ''}`}>
    {onRemove && <DraftHead onRemove={onRemove} />}
    <h3>{project.name}</h3>
    <p>{project.text}</p>
    {project.tech.length > 0 && (
      <div className="pf-chips">
        {project.tech.map((t) => (
          <span key={t} className="pf-chip pf-chip-accent">{t}</span>
        ))}
      </div>
    )}
  </article>
);

const GalleryCard: React.FC<{ item: CarouselItem; onRemove?: () => void }> = ({ item, onRemove }) => (
  <article className={`pf-card${onRemove ? ' pf-card-draft' : ''}`}>
    {onRemove && <DraftHead onRemove={onRemove} />}
    {item.img && (
      <span className="pf-img-tag">
        <IonIcon icon={imageOutline} />
        {item.img}
      </span>
    )}
    <p>{item.desc}</p>
  </article>
);

export default Portfolio;
