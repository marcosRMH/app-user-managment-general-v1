import { useState } from 'react';
import {
  IonButton,
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonModal,
  IonRadio,
  IonRadioGroup,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import './ModalSelector.css';

export interface ModalSelectorOption {
  value: string;
  label: string;
  description?: string;
}

export interface ModalSelectorProps {
  isOpen: boolean;
  title: string;
  options: ModalSelectorOption[];
  initialValue?: string;
  onClose: () => void;
  onCancel?: () => void;
  onConfirm: (value: string) => void;
}

const ModalSelector: React.FC<ModalSelectorProps> = ({
  isOpen,
  title,
  options,
  initialValue,
  onClose,
  onCancel,
  onConfirm,
}) => {
  const [selected, setSelected] = useState<string>(initialValue ?? '');

  const handleClose = () => {
    setSelected(initialValue ?? '');
    onClose();
  };

  const handleCancel = () => {
    setSelected(initialValue ?? '');
    onCancel?.();
    onClose();
  };

  const handleConfirm = () => {
    if (selected) {
      onConfirm(selected);
    }
    onClose();
  };

  return (
    <IonModal className="modal-selector" isOpen={isOpen} onDidDismiss={handleClose}>
      <IonHeader className="modal-selector-header">
        <IonToolbar className="modal-selector-toolbar">
          <IonTitle className="modal-selector-title">{title}</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="modal-selector-content">
        <IonRadioGroup
          value={selected}
          onIonChange={(e) => setSelected(String(e.target.value))}
        >
          <IonList className="modal-selector-list">
            {options.map((option) => (
              <IonItem className="modal-selector-item" key={option.value}>
                <IonLabel className="modal-selector-label">
                  <h2>{option.label}</h2>
                  {option.description && <p>{option.description}</p>}
                </IonLabel>
                <IonRadio className="modal-selector-radio" value={option.value} />
              </IonItem>
            ))}
          </IonList>
        </IonRadioGroup>
      </IonContent>

      <div className="modal-selector-footer">
        <IonButton
          expand="block"
          disabled={!selected}
          onClick={handleConfirm}
          className="modal-selector-confirm"
        >
          Confirmar
        </IonButton>
        <IonButton
          expand="block"
          fill="clear"
          onClick={handleCancel}
          className="modal-selector-cancel"
        >
          Cancelar
        </IonButton>
      </div>
    </IonModal>
  );
};

export default ModalSelector;
