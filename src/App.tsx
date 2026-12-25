import { IonApp, IonRouterOutlet, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { Redirect, Route } from 'react-router-dom';
import Login from './pages/login/Login';
import Tabs from './pages/tabs/tabs';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/**
 * Ionic Dark Mode
 * -----------------------------------------------------
 * For more info, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 */

/* import '@ionic/react/css/palettes/dark.always.css'; */
/* Class-based dark mode: toggled via the .ion-palette-dark class on <html>
   by ThemeProvider / ThemeToggle. Defaults to dark (see index.html boot script). */
import '@ionic/react/css/palettes/dark.class.css';

/* Theme variables */
import './theme/variables.css';

/* Tailwind CSS + custom animations */
import './theme/tailwind.css';

import { ThemeProvider } from './theme/ThemeContext';

setupIonicReact();

// Vite injects BASE_URL ('/' in dev, '/app-user-managment-general-v1/' in the
// GitHub Pages build). react-router expects a basename with no trailing slash.
const ROUTER_BASENAME = import.meta.env.BASE_URL.replace(/\/$/, '');

const App: React.FC = () => (
  <ThemeProvider>
    <IonApp>
      <IonReactRouter basename={ROUTER_BASENAME}>
        <IonRouterOutlet>
          <Route exact path="/login" component={Login} />
          <Route path={['/home', '/usuarios', '/portafolio']} component={Tabs} />
          <Route exact path="/">
            <Redirect to="/login" />
          </Route>
        </IonRouterOutlet>
      </IonReactRouter>
    </IonApp>
  </ThemeProvider>
);

export default App;
