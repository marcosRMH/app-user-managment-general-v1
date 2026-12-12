import { useState } from 'react';
import {
  IonIcon,
  IonLabel,
  IonLoading,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
} from '@ionic/react';
import { briefcaseOutline, homeOutline, logOutOutline, peopleOutline } from 'ionicons/icons';
import { Redirect, Route, useHistory } from 'react-router-dom';
import Home from '../home/home';
import User from '../user/user';
import Portfolio from '../portfolio/portfolio';
import ModalLogout from '../../components/modal/modal-logout';
import { authService } from '../../services/auth/auth.services';
import { localSession } from '../../services/config-local-session';
import './tabs.css';

const Tabs: React.FC = () => {
  const history = useHistory();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [showLogoutAlert, setShowLogoutAlert] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await authService.logOut(localSession.getAccessToken() ?? '');
    } catch (error) {
      console.error('ERROR LOGOUT', error);
    } finally {
      setIsLoggingOut(false);
      setShowLogoutAlert(true);
    }
  };

  const handleLogoutAlertDismiss = () => {
    setShowLogoutAlert(false);
    history.push('/login');
  };

  return (
    <IonTabs>
      <IonRouterOutlet>
        <Redirect exact path="/" to="/home" />
        <Route exact path="/home" component={Home} />
        <Route exact path="/usuarios" component={User} />
        <Route exact path="/portafolio" component={Portfolio} />
      </IonRouterOutlet>

      <IonTabBar slot="bottom" className="tabs-bar">
        <IonTabButton tab="home" href="/home">
          <IonIcon icon={homeOutline} />
          <IonLabel>Home</IonLabel>
        </IonTabButton>
        <IonTabButton tab="usuarios" href="/usuarios">
          <IonIcon icon={peopleOutline} />
          <IonLabel>Usuarios</IonLabel>
        </IonTabButton>
        <IonTabButton tab="portafolio" href="/portafolio">
          <IonIcon icon={briefcaseOutline} />
          <IonLabel>Portafolio</IonLabel>
        </IonTabButton>
        <IonTabButton
          tab="logout"
          className="tabs-bar-logout"
          onClick={(event) => {
            event.preventDefault();
            handleLogout();
          }}
        >
          <IonIcon icon={logOutOutline} />
          <IonLabel>Cerrar sesión</IonLabel>
        </IonTabButton>
      </IonTabBar>

      <IonLoading
        isOpen={isLoggingOut}
        message="Cerrando sesión..."
        spinner="crescent"
      />

      <ModalLogout isOpen={showLogoutAlert} onDismiss={handleLogoutAlertDismiss} />
    </IonTabs>
  );
};

export default Tabs;
