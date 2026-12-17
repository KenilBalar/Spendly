import {
  IonContent,
  IonFab,
  IonFabButton,
  IonHeader,
  IonIcon,
  IonItem,
  IonItemOption,
  IonItemOptions,
  IonItemSliding,
  IonLabel,
  IonList,
  IonNote,
  IonPage,
  IonSearchbar,
  IonTitle,
  IonToolbar,
  IonCard,
  IonRefresher,
  IonRefresherContent,
  IonSpinner,
  IonText,
  IonCardContent,
  IonCardSubtitle,
  IonCardTitle,
  useIonToast,
} from "@ionic/react";
import { add, trash } from "ionicons/icons";
import { useState } from "react";
import AddExpenseModal from "../components/AddExpenseModal";
import { useExpenses } from "../hooks/useExpenses";
import { formatEuro, thisMonth, totalOf } from "../utils";

const ExpensesPage = () => {
  const { expenses, removeExpense, loading, error, reload } = useExpenses();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [presentToast] = useIonToast();

  const filtered = expenses.filter((e) =>
    `${e.title} ${e.category}`.toLowerCase().includes(query.toLowerCase()),
  );

  const remove = async (id: number) => {
    try {
      await removeExpense(id);
      presentToast({
        message: "Expense deleted",
        duration: 1500,
        position: "bottom",
      });
    } catch {
      presentToast({
        message: "Could not delete the expense",
        duration: 2000,
        color: "danger",
      });
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Expenses</IonTitle>
        </IonToolbar>
        <IonToolbar>
          <IonSearchbar
            placeholder="Search"
            value={query}
            onIonInput={(e) => setQuery(e.detail.value ?? "")}
          />
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonRefresher
          slot="fixed"
          onIonRefresh={async (e) => {
            await reload();
            e.detail.complete();
          }}
        >
          <IonRefresherContent />
        </IonRefresher>
        {error && (
          <IonText color="danger">
            <p className="empty">{error}</p>
          </IonText>
        )}
        <IonCard color="primary">
          <IonCardContent>
            <IonCardSubtitle>Spent this month</IonCardSubtitle>
            <IonCardTitle>
              {formatEuro(totalOf(thisMonth(expenses)))}
            </IonCardTitle>
          </IonCardContent>
        </IonCard>

        {loading ? (
          <div className="empty">
            <IonSpinner />
          </div>
        ) : filtered.length === 0 ? (
          <p className="empty">No expenses yet. Tap + to add your first one.</p>
        ) : (
          <IonList inset>
            {filtered.map((e) => (
              <IonItemSliding key={e.id}>
                <IonItem>
                  <IonLabel>
                    <h2>{e.title}</h2>
                    <p>
                      {e.category} ·{" "}
                      {new Date(e.date).toLocaleDateString("de-DE")}
                    </p>
                  </IonLabel>
                  <IonNote slot="end" color="dark">
                    {formatEuro(e.amount)}
                  </IonNote>
                </IonItem>
                <IonItemOptions side="end">
                  <IonItemOption color="danger" onClick={() => remove(e.id)}>
                    <IonIcon slot="icon-only" icon={trash} />
                  </IonItemOption>
                </IonItemOptions>
              </IonItemSliding>
            ))}
          </IonList>
        )}

        <IonFab slot="fixed" vertical="bottom" horizontal="end">
          <IonFabButton onClick={() => setOpen(true)} aria-label="Add expense">
            <IonIcon icon={add} />
          </IonFabButton>
        </IonFab>
        <AddExpenseModal isOpen={open} onClose={() => setOpen(false)} />
      </IonContent>
    </IonPage>
  );
};

export default ExpensesPage;
