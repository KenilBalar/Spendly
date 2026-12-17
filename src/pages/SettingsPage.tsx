import {
  IonButton, IonContent, IonHeader, IonItem, IonLabel, IonList, IonPage,
  IonTitle, IonToggle, IonToolbar, useIonAlert,
} from '@ionic/react';
import { useEffect, useState } from 'react';
import { useExpenses } from '../hooks/useExpenses';

const SettingsPage = () => {
  const { clearAll, expenses } = useExpenses();
  const [dark, setDark] = useState(() => localStorage.getItem('spendly.dark') === 'true');
  const [presentAlert] = useIonAlert();

  useEffect(() => {
    document.documentElement.classList.toggle('ion-palette-dark', dark);
    localStorage.setItem('spendly.dark', String(dark));
  }, [dark]);

  const confirmClear = () =>
    presentAlert({
      header: 'Delete all expenses?',
      message: 'This cannot be undone.',
      buttons: [{ text: 'Cancel', role: 'cancel' }, { text: 'Delete', role: 'destructive', handler: clearAll }],
    });

  return (
    <IonPage>
      <IonHeader><IonToolbar><IonTitle>Settings</IonTitle></IonToolbar></IonHeader>
      <IonContent fullscreen>
        <IonList inset>
          <IonItem>
            <IonToggle checked={dark} onIonChange={(e) => setDark(e.detail.checked)}>Dark mode</IonToggle>
          </IonItem>
          <IonItem>
            <IonLabel>Saved expenses</IonLabel>
            <IonLabel slot="end">{expenses.length}</IonLabel>
          </IonItem>
        </IonList>
        <div className="ion-padding">
          <IonButton expand="block" color="danger" fill="outline" onClick={confirmClear} disabled={!expenses.length}>
            Delete all data
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default SettingsPage;
