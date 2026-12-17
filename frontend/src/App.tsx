import {
  IonApp, IonIcon, IonLabel, IonRouterOutlet, IonTabBar, IonTabButton, IonTabs, setupIonicReact,
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { barChart, list, settings } from 'ionicons/icons';
import { Redirect, Route } from 'react-router-dom';
import { ExpenseProvider } from './hooks/useExpenses';
import ExpensesPage from './pages/ExpensesPage';
import SettingsPage from './pages/SettingsPage';
import StatsPage from './pages/StatsPage';

import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/palettes/dark.class.css';
import './theme/variables.css';

setupIonicReact();

const App = () => (
  <IonApp>
    <ExpenseProvider>
      <IonReactRouter>
        <IonTabs>
          <IonRouterOutlet>
            <Route exact path="/expenses" component={ExpensesPage} />
            <Route exact path="/stats" component={StatsPage} />
            <Route exact path="/settings" component={SettingsPage} />
            <Route exact path="/"><Redirect to="/expenses" /></Route>
          </IonRouterOutlet>
          <IonTabBar slot="bottom">
            <IonTabButton tab="expenses" href="/expenses">
              <IonIcon icon={list} /><IonLabel>Expenses</IonLabel>
            </IonTabButton>
            <IonTabButton tab="stats" href="/stats">
              <IonIcon icon={barChart} /><IonLabel>Stats</IonLabel>
            </IonTabButton>
            <IonTabButton tab="settings" href="/settings">
              <IonIcon icon={settings} /><IonLabel>Settings</IonLabel>
            </IonTabButton>
          </IonTabBar>
        </IonTabs>
      </IonReactRouter>
    </ExpenseProvider>
  </IonApp>
);

export default App;
