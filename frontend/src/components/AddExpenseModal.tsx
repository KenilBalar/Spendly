import {
  IonButton, IonButtons, IonContent, IonHeader, IonInput, IonItem, IonList,
  IonModal, IonSelect, IonSelectOption, IonTitle, IonToolbar, IonText,
} from '@ionic/react';
import { useState } from 'react';
import { CATEGORIES, Category } from '../types';
import { useExpenses } from '../hooks/useExpenses';

interface Props { isOpen: boolean; onClose: () => void; }

const today = () => new Date().toISOString().slice(0, 10);

const AddExpenseModal = ({ isOpen, onClose }: Props) => {
  const { addExpense } = useExpenses();
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<Category>('Food');
  const [date, setDate] = useState(today());
  const [error, setError] = useState('');

  const reset = () => { setTitle(''); setAmount(''); setCategory('Food'); setDate(today()); setError(''); };

  const [saving, setSaving] = useState(false);

  const save = async () => {
    const value = parseFloat(amount.replace(',', '.'));
    if (!title.trim()) return setError('Please enter a title.');
    if (isNaN(value) || value <= 0) return setError('Please enter an amount greater than 0.');
    setSaving(true);
    try {
      await addExpense({ title: title.trim(), amount: Math.round(value * 100) / 100, category, date });
      reset();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save the expense.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <IonModal isOpen={isOpen} onDidDismiss={() => { reset(); onClose(); }}>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start"><IonButton onClick={onClose}>Cancel</IonButton></IonButtons>
          <IonTitle>New expense</IonTitle>
          <IonButtons slot="end"><IonButton strong onClick={save} disabled={saving}>Save</IonButton></IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonList inset>
          <IonItem>
            <IonInput label="Title" labelPlacement="stacked" placeholder="e.g. Groceries"
              value={title} onIonInput={(e) => setTitle(e.detail.value ?? '')} />
          </IonItem>
          <IonItem>
            <IonInput label="Amount (€)" labelPlacement="stacked" inputmode="decimal" placeholder="0,00"
              value={amount} onIonInput={(e) => setAmount(e.detail.value ?? '')} />
          </IonItem>
          <IonItem>
            <IonSelect label="Category" value={category} onIonChange={(e) => setCategory(e.detail.value)}>
              {CATEGORIES.map((c) => <IonSelectOption key={c} value={c}>{c}</IonSelectOption>)}
            </IonSelect>
          </IonItem>
          <IonItem>
            <IonInput label="Date" labelPlacement="stacked" type="date"
              value={date} onIonInput={(e) => setDate(e.detail.value ?? today())} />
          </IonItem>
        </IonList>
        {error && <IonText color="danger"><p className="ion-padding-horizontal">{error}</p></IonText>}
      </IonContent>
    </IonModal>
  );
};

export default AddExpenseModal;
