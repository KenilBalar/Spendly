import {
  IonContent, IonHeader, IonItem, IonLabel, IonList, IonNote, IonPage,
  IonProgressBar, IonTitle, IonToolbar,
} from '@ionic/react';
import { useExpenses } from '../hooks/useExpenses';
import { CATEGORIES } from '../types';
import { formatEuro, totalOf, totalsByCategory } from '../utils';

const StatsPage = () => {
  const { expenses } = useExpenses();
  const total = totalOf(expenses);
  const byCategory = totalsByCategory(expenses);

  return (
    <IonPage>
      <IonHeader><IonToolbar><IonTitle>Statistics</IonTitle></IonToolbar></IonHeader>
      <IonContent fullscreen>
        <IonList inset>
          <IonItem>
            <IonLabel><strong>Total (all time)</strong></IonLabel>
            <IonNote slot="end" color="dark"><strong>{formatEuro(total)}</strong></IonNote>
          </IonItem>
          {CATEGORIES.map((c) => (
            <IonItem key={c}>
              <IonLabel>
                <h3>{c}</h3>
                <IonProgressBar value={total ? byCategory[c] / total : 0} />
              </IonLabel>
              <IonNote slot="end">{formatEuro(byCategory[c])}</IonNote>
            </IonItem>
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
};

export default StatsPage;
