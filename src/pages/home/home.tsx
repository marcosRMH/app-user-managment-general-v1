import { IonContent, IonPage } from '@ionic/react';
import Toolbar from '../../components/toolbar/toolbar';

const Home: React.FC = () => (
  <IonPage>
    <Toolbar title="Home" />
    <IonContent fullscreen>
      <div className="ion-padding">
        <h1>Bienvenido</h1>
        <p>Panel de administración de usuarios.</p>
      </div>
    </IonContent>
  </IonPage>
);

export default Home;
