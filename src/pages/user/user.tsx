import { useMemo, useRef, useState } from 'react';
import {
  IonAvatar,
  IonContent,
  IonFab,
  IonFabButton,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonPopover,
  IonRefresher,
  IonRefresherContent,
  IonSearchbar,
  IonSkeletonText,
  IonThumbnail,
  IonToast,
  useIonViewWillEnter,
  useIonViewWillLeave,
} from '@ionic/react';
import {
  addOutline,
  chevronDownOutline,
  createOutline,
  ellipsisVertical,
  eyeOutline,
  personOutline,
  powerOutline,
  trashOutline,
} from 'ionicons/icons';
import Toolbar from '../../components/toolbar/toolbar';
import ModalCreateUser from '../../components/modal/ModalCreateUser';
import AnimatedBackground from '../../components/background/AnimatedBackground';
import { mockUsers, UserListItem } from '../../mocks/users';
import './user.css';

const AVATAR_COLORS = ['#0891b2', '#7c3aed', '#db2777', '#ea580c', '#059669', '#2563eb'];

const getInitials = (name: string): string =>
  name
    .split(' ')
    .map((part) => part.charAt(0))
    .slice(0, 2)
    .join('')
    .toUpperCase();

const getAvatarColor = (id: string): string =>
  AVATAR_COLORS[id.charCodeAt(0) % AVATAR_COLORS.length];

interface MenuState {
  open: boolean;
  event?: Event;
  user: UserListItem | null;
}

const Usuario: React.FC = () => {
  const [users, setUsers] = useState<UserListItem[]>([]);
  const [searchText, setSearchText] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [menu, setMenu] = useState<MenuState>({ open: false, user: null });
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const didFetch = useRef(false);

  const toggleExpand = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  useIonViewWillLeave(() => {
    didFetch.current = false;
  });

  useIonViewWillEnter(() => {
    if (didFetch.current) {
      return;
    }
    didFetch.current = true;

    const fetchUsers = async () => {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 700));
      setUsers(mockUsers);
      setIsLoading(false);
    };

    fetchUsers();
  });

  const filteredUsers = useMemo(() => {
    const query = searchText.trim().toLowerCase();
    if (!query) {
      return users;
    }
    return users.filter(
      (user) =>
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query),
    );
  }, [users, searchText]);

  const handleRefresh = async (event: CustomEvent) => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    setUsers([...mockUsers]);
    setSearchText('');
    event.detail.complete();
  };

  const openMenu = (e: React.MouseEvent, user: UserListItem) => {
    e.stopPropagation();
    setMenu({ open: true, event: e.nativeEvent, user });
  };

  const closeMenu = () => setMenu((m) => ({ ...m, open: false }));

  const toggleStatus = (user: UserListItem) => {
    const nextStatus = user.status === 'active' ? 'inactive' : 'active';
    setUsers((prev) =>
      prev.map((u) => (u.id === user.id ? { ...u, status: nextStatus } : u)),
    );
    setToastMessage(
      `${user.name} ahora está ${nextStatus === 'active' ? 'activo' : 'inactivo'}.`,
    );
    closeMenu();
  };

  const deleteUser = (user: UserListItem) => {
    setUsers((prev) => prev.filter((u) => u.id !== user.id));
    setToastMessage(`${user.name} fue eliminado.`);
    closeMenu();
  };

  const placeholderAction = (label: string, user: UserListItem) => {
    setToastMessage(`${label}: ${user.name}`);
    closeMenu();
  };

  return (
    <IonPage className="user-page">
      <Toolbar title="Usuarios" />
      <IonContent fullscreen>
        <AnimatedBackground />
        <IonSearchbar
          className="user-search"
          value={searchText}
          onIonInput={(e) => setSearchText(e.detail.value ?? '')}
          placeholder="Buscar por nombre o email"
        />
        <IonRefresher slot="fixed" onIonRefresh={handleRefresh}>
          <IonRefresherContent />
        </IonRefresher>

        {isLoading ? (
          <IonList className="user-list">
            {[0, 1, 2, 3, 4].map((i) => (
              <IonItem key={i} lines="none" className="user-item">
                <IonThumbnail slot="start">
                  <IonSkeletonText
                    className="user-skeleton-avatar"
                    animated
                    style={{ width: '44px', height: '44px', borderRadius: '50%' }}
                  />
                </IonThumbnail>
                <IonLabel>
                  <IonSkeletonText
                    className="user-skeleton-line"
                    animated
                    style={{ width: '55%', height: '14px' }}
                  />
                  <IonSkeletonText
                    className="user-skeleton-line"
                    animated
                    style={{ width: '75%', height: '12px', marginTop: '8px' }}
                  />
                </IonLabel>
              </IonItem>
            ))}
          </IonList>
        ) : filteredUsers.length > 0 ? (
          <IonList className="user-list">
            {filteredUsers.map((user) => {
              const isOpen = expanded.has(user.id);
              return (
                <div key={user.id} className="user-row">
                  <IonItem lines="none" className="user-item">
                    <IonAvatar slot="start">
                      <div
                        className="user-avatar"
                        style={{ background: getAvatarColor(user.id) }}
                      >
                        {getInitials(user.name)}
                      </div>
                    </IonAvatar>
                    <IonLabel className="user-label">
                      <h2>
                        <span
                          className={`user-status-dot user-status-${user.status}`}
                          aria-label={user.status === 'active' ? 'Activo' : 'Inactivo'}
                        />
                        {user.name}
                      </h2>
                      <p>{user.email}</p>
                    </IonLabel>
                    <div slot="end" className="user-row-actions">
                      <button
                        type="button"
                        className={`user-chevron${isOpen ? ' user-chevron-open' : ''}`}
                        aria-label={`Ver propiedades de ${user.name}`}
                        aria-expanded={isOpen}
                        onClick={() => toggleExpand(user.id)}
                      >
                        <IonIcon icon={chevronDownOutline} />
                      </button>
                      <button
                        type="button"
                        className="user-menu-btn"
                        aria-label={`Opciones de ${user.name}`}
                        onClick={(e) => openMenu(e, user)}
                      >
                        <IonIcon icon={ellipsisVertical} />
                      </button>
                    </div>
                  </IonItem>

                  {isOpen && (
                    <div className="user-detail">
                      <dl>
                        <div>
                          <dt>ID</dt>
                          <dd>{user.id}</dd>
                        </div>
                        <div>
                          <dt>Correo</dt>
                          <dd>{user.email}</dd>
                        </div>
                        <div>
                          <dt>Rol</dt>
                          <dd>Usuario</dd>
                        </div>
                        <div>
                          <dt>Grupos</dt>
                          <dd>{user.groups.join(', ') || '—'}</dd>
                        </div>
                        <div>
                          <dt>Estado</dt>
                          <dd>{user.status === 'active' ? 'Activo' : 'Inactivo'}</dd>
                        </div>
                        <div>
                          <dt>Creado</dt>
                          <dd>01/01/2025 (ejemplo)</dd>
                        </div>
                        <div>
                          <dt>Último acceso</dt>
                          <dd>Hoy, 09:42 (ejemplo)</dd>
                        </div>
                      </dl>
                    </div>
                  )}
                </div>
              );
            })}
          </IonList>
        ) : (
          <div className="user-empty">
            <IonIcon icon={personOutline} style={{ fontSize: 48 }} />
            <p>No se encontraron usuarios con el filtro aplicado.</p>
          </div>
        )}

        <IonPopover
          className="user-menu-popover"
          isOpen={menu.open}
          event={menu.event}
          onDidDismiss={closeMenu}
          dismissOnSelect
          alignment="end"
          side="bottom"
        >
          <IonContent className="user-menu-content">
            <IonList className="user-menu-list" lines="none">
              <IonItem button detail={false} onClick={() => menu.user && placeholderAction('Ver detalle', menu.user)}>
                <IonIcon slot="start" icon={eyeOutline} />
                <IonLabel>Ver detalle</IonLabel>
              </IonItem>
              <IonItem button detail={false} onClick={() => menu.user && placeholderAction('Editar', menu.user)}>
                <IonIcon slot="start" icon={createOutline} />
                <IonLabel>Editar</IonLabel>
              </IonItem>
              <IonItem button detail={false} onClick={() => menu.user && toggleStatus(menu.user)}>
                <IonIcon slot="start" icon={powerOutline} />
                <IonLabel>
                  {menu.user?.status === 'active' ? 'Desactivar' : 'Activar'}
                </IonLabel>
              </IonItem>
              <IonItem
                button
                detail={false}
                className="user-menu-danger"
                onClick={() => menu.user && deleteUser(menu.user)}
              >
                <IonIcon slot="start" icon={trashOutline} />
                <IonLabel>Eliminar</IonLabel>
              </IonItem>
            </IonList>
          </IonContent>
        </IonPopover>

        <IonFab slot="fixed" vertical="bottom" horizontal="end">
          <IonFabButton className="user-fab" onClick={() => setShowCreate(true)}>
            <IonIcon icon={addOutline} />
          </IonFabButton>
        </IonFab>
      </IonContent>

      <ModalCreateUser
        isOpen={showCreate}
        onClose={() => setShowCreate(false)}
        onCreated={(username) => setToastMessage(`Usuario ${username} creado correctamente.`)}
      />

      <IonToast
        isOpen={!!toastMessage}
        message={toastMessage}
        duration={3000}
        position="top"
        color="success"
        onDidDismiss={() => setToastMessage('')}
      />
    </IonPage>
  );
};

export default Usuario;
