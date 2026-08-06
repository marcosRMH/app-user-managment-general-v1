import { useMemo, useRef, useState } from 'react';
import {
  IonAvatar,
  IonBadge,
  IonContent,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonRefresher,
  IonRefresherContent,
  IonSearchbar,
  IonSkeletonText,
  IonThumbnail,
  useIonViewWillEnter,
  useIonViewWillLeave,
} from '@ionic/react';
import { personOutline } from 'ionicons/icons';
import Toolbar from '../../components/toolbar/toolbar';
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

const Usuario: React.FC = () => {
  const [users, setUsers] = useState<UserListItem[]>([]);
  const [searchText, setSearchText] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const didFetch = useRef(false);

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

  return (
    <IonPage className="user-page">
      <Toolbar title="Usuarios" />
      <IonContent fullscreen>
        <IonSearchbar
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
              <IonItem key={i} className="user-skeleton-item">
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
            {filteredUsers.map((user) => (
              <IonItem key={user.id} className="user-item">
                <IonAvatar slot="start">
                  <div
                    className="user-avatar"
                    style={{ background: getAvatarColor(user.id) }}
                  >
                    {getInitials(user.name)}
                  </div>
                </IonAvatar>
                <IonLabel className="user-label">
                  <h2>{user.name}</h2>
                  <p>{user.email}</p>
                </IonLabel>
                <div slot="end" className="ion-text-end">
                  {user.groups[0] && (
                    <IonBadge className="user-badge">{user.groups[0]}</IonBadge>
                  )}
                  <IonBadge
                    className={`user-badge user-status-${user.status}`}
                  >
                    {user.status === 'active' ? 'Activo' : 'Inactivo'}
                  </IonBadge>
                </div>
              </IonItem>
            ))}
          </IonList>
        ) : (
          <div className="user-empty">
            <IonIcon icon={personOutline} style={{ fontSize: 48 }} />
            <p>No se encontraron usuarios con el filtro aplicado.</p>
          </div>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Usuario;
