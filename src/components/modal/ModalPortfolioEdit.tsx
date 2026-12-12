import { useEffect, useState } from 'react';
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonInput,
  IonItem,
  IonModal,
  IonTextarea,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { closeOutline } from 'ionicons/icons';
import {
  ExperienceDraft,
  GalleryDraft,
  LangText,
  PortfolioSection,
  ProjectDraft,
  SkillDraft,
} from '../../models/portfolioDto';
import './ModalPortfolioEdit.css';

export type EditPayload =
  | { section: 'about'; data: LangText }
  | { section: 'experience'; data: ExperienceDraft }
  | { section: 'projects'; data: ProjectDraft }
  | { section: 'skills'; data: SkillDraft[] }
  | { section: 'gallery'; data: GalleryDraft };

export interface ModalPortfolioEditProps {
  isOpen: boolean;
  section: PortfolioSection;
  /** Current about text (both languages) to prefill the update form. */
  initialAbout?: LangText;
  /** Existing category labels (current language) to hint the skills form. */
  categorySuggestions?: string[];
  onClose: () => void;
  onSubmit: (payload: EditPayload) => void;
}

const TITLES: Record<PortfolioSection, string> = {
  about: 'Actualizar «Sobre mí»',
  experience: 'Agregar experiencia',
  projects: 'Agregar proyecto',
  skills: 'Agregar habilidad',
  gallery: 'Agregar a galería',
};

const parseList = (value: string): string[] =>
  value.split(',').map((t) => t.trim()).filter(Boolean);

const EMPTY = {
  aboutEs: '', aboutEn: '',
  roleEs: '', roleEn: '', time: '', textEs: '', textEn: '',
  nameEs: '', nameEn: '', tech: '',
  catEs: '', catEn: '', skill: '',
  img: '', descEs: '', descEn: '',
};

const ModalPortfolioEdit: React.FC<ModalPortfolioEditProps> = ({
  isOpen,
  section,
  initialAbout,
  categorySuggestions = [],
  onClose,
  onSubmit,
}) => {
  const [form, setForm] = useState({ ...EMPTY });
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setForm({
        ...EMPTY,
        aboutEs: initialAbout?.es ?? '',
        aboutEn: initialAbout?.en ?? '',
      });
      setError('');
    }
  }, [isOpen, section, initialAbout]);

  const set = (key: keyof typeof EMPTY) => (e: CustomEvent) =>
    setForm((prev) => ({ ...prev, [key]: String((e.target as HTMLInputElement).value ?? '') }));

  const bothLangs = (es: string, en: string) => es.trim() && en.trim();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    const missing = 'Completa el contenido en español e inglés (ambos son obligatorios).';

    try {
      if (section === 'about') {
        if (!bothLangs(form.aboutEs, form.aboutEn)) throw new Error(missing);
        onSubmit({ section: 'about', data: { es: form.aboutEs.trim(), en: form.aboutEn.trim() } });
      } else if (section === 'experience') {
        if (!bothLangs(form.roleEs, form.roleEn) || !bothLangs(form.textEs, form.textEn)) throw new Error(missing);
        onSubmit({
          section: 'experience',
          data: {
            role: { es: form.roleEs.trim(), en: form.roleEn.trim() },
            time: form.time.trim(),
            text: { es: form.textEs.trim(), en: form.textEn.trim() },
          },
        });
      } else if (section === 'projects') {
        if (!bothLangs(form.nameEs, form.nameEn) || !bothLangs(form.textEs, form.textEn)) throw new Error(missing);
        onSubmit({
          section: 'projects',
          data: {
            name: { es: form.nameEs.trim(), en: form.nameEn.trim() },
            tech: parseList(form.tech),
            text: { es: form.textEs.trim(), en: form.textEn.trim() },
          },
        });
      } else if (section === 'skills') {
        if (!bothLangs(form.catEs, form.catEn) || !form.skill.trim()) {
          throw new Error('Indica la categoría en ambos idiomas y al menos una habilidad.');
        }
        const category: LangText = { es: form.catEs.trim(), en: form.catEn.trim() };
        const drafts: SkillDraft[] = parseList(form.skill).map((skill) => ({ category, skill }));
        onSubmit({ section: 'skills', data: drafts });
      } else {
        if (!bothLangs(form.descEs, form.descEn)) throw new Error(missing);
        onSubmit({
          section: 'gallery',
          data: { img: form.img.trim(), desc: { es: form.descEs.trim(), en: form.descEn.trim() } },
        });
      }
      onClose();
    } catch (err) {
      setError((err as Error).message);
    }
  };

  return (
    <IonModal
      className="pf-edit-modal"
      isOpen={isOpen}
      onDidDismiss={onClose}
      breakpoints={[0, 0.95]}
      initialBreakpoint={0.95}
    >
      <IonHeader className="pf-edit-header">
        <IonToolbar className="pf-edit-toolbar">
          <IonTitle className="pf-edit-title">{TITLES[section]}</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={onClose} aria-label="Cerrar">
              <IonIcon slot="icon-only" icon={closeOutline} />
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent className="pf-edit-content">
        <form className="pf-edit-form" onSubmit={handleSubmit}>
          {section === 'about' && (
            <Bilingual
              label="Texto sobre mí"
              textarea
              es={form.aboutEs}
              en={form.aboutEn}
              onEs={set('aboutEs')}
              onEn={set('aboutEn')}
            />
          )}

          {section === 'experience' && (
            <>
              <Bilingual label="Rol / puesto" es={form.roleEs} en={form.roleEn} onEs={set('roleEs')} onEn={set('roleEn')} />
              <Single label="Periodo (ej. 2023 - 2024)" value={form.time} onInput={set('time')} />
              <Bilingual label="Descripción" textarea es={form.textEs} en={form.textEn} onEs={set('textEs')} onEn={set('textEn')} />
            </>
          )}

          {section === 'projects' && (
            <>
              <Bilingual label="Nombre del proyecto" es={form.nameEs} en={form.nameEn} onEs={set('nameEs')} onEn={set('nameEn')} />
              <Single label="Tecnologías (separadas por coma)" value={form.tech} onInput={set('tech')} />
              <Bilingual label="Descripción" textarea es={form.textEs} en={form.textEn} onEs={set('textEs')} onEn={set('textEn')} />
            </>
          )}

          {section === 'skills' && (
            <>
              <Bilingual label="Categoría" es={form.catEs} en={form.catEn} onEs={set('catEs')} onEn={set('catEn')} />
              {categorySuggestions.length > 0 && (
                <p className="pf-edit-hint">Existentes: {categorySuggestions.join(', ')}</p>
              )}
              <Single label="Habilidad(es), separadas por coma" value={form.skill} onInput={set('skill')} />
            </>
          )}

          {section === 'gallery' && (
            <>
              <Single label="Nombre de imagen (ej. img.jpeg)" value={form.img} onInput={set('img')} />
              <Bilingual label="Descripción" textarea es={form.descEs} en={form.descEn} onEs={set('descEs')} onEn={set('descEn')} />
            </>
          )}

          {error && <p className="pf-edit-error">{error}</p>}

          <IonButton type="submit" expand="block" className="pf-edit-submit">
            {section === 'about' ? 'Actualizar preview' : 'Agregar al preview'}
          </IonButton>
        </form>
      </IonContent>
    </IonModal>
  );
};

const Single: React.FC<{
  label: string;
  value: string;
  onInput: (e: CustomEvent) => void;
}> = ({ label, value, onInput }) => (
  <IonItem className="pf-edit-item">
    <IonInput label={label} labelPlacement="floating" value={value} onIonInput={onInput} />
  </IonItem>
);

const Bilingual: React.FC<{
  label: string;
  textarea?: boolean;
  es: string;
  en: string;
  onEs: (e: CustomEvent) => void;
  onEn: (e: CustomEvent) => void;
}> = ({ label, textarea, es, en, onEs, onEn }) => (
  <div className="pf-edit-bilingual">
    <span className="pf-edit-bilingual-label">{label}</span>
    <IonItem className="pf-edit-item">
      {textarea ? (
        <IonTextarea label="Español" labelPlacement="floating" autoGrow value={es} onIonInput={onEs} />
      ) : (
        <IonInput label="Español" labelPlacement="floating" value={es} onIonInput={onEs} />
      )}
    </IonItem>
    <IonItem className="pf-edit-item">
      {textarea ? (
        <IonTextarea label="English" labelPlacement="floating" autoGrow value={en} onIonInput={onEn} />
      ) : (
        <IonInput label="English" labelPlacement="floating" value={en} onIonInput={onEn} />
      )}
    </IonItem>
  </div>
);

export default ModalPortfolioEdit;
