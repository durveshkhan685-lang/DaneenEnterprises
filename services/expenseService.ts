import {
  collection,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  Timestamp,
  query,
  orderBy,
} from 'firebase/firestore';
import { db } from '../firebase/config';
import { ExpenseRecord } from '../types';

const expensesCollectionRef = collection(db, 'expenses');

type FirestoreExpenseRecord = Omit<ExpenseRecord, 'expenseDate' | 'id'> & {
  id?: string;
  expenseDate: Timestamp;
};

// Sets up a real-time listener for expense data
export const getExpensesListener = (
  callback: (expenses: ExpenseRecord[]) => void,
  onError: (error: Error) => void
) => {
  const q = query(expensesCollectionRef, orderBy('expenseDate', 'desc'));

  const unsubscribe = onSnapshot(
    q,
    (snapshot) => {
      try {
        const expenses = snapshot.docs.map((doc) => {
          const data = doc.data() as FirestoreExpenseRecord;
          return {
            ...data,
            id: doc.id,
            // Convert Firestore Timestamp to JavaScript Date object
            expenseDate: data.expenseDate.toDate(),
          };
        });
        callback(expenses);
      } catch (error) {
        console.error("Error processing snapshot:", error);
        onError(new Error("Failed to process expense data."));
      }
    },
    (error) => {
      console.error('Error fetching expenses:', error);
      onError(new Error("Failed to fetch expense data from the database."));
    }
  );

  // Return the unsubscribe function to be called on component unmount
  return unsubscribe;
};

// Adds a new expense record to Firestore
export const addExpense = async (expense: Omit<ExpenseRecord, 'id'>) => {
  try {
    await addDoc(expensesCollectionRef, expense);
  } catch (error) {
    console.error('Error adding document: ', error);
    throw new Error('Could not add expense.');
  }
};

// Updates an existing expense record in Firestore
export const updateExpense = async (
  id: string,
  updatedExpense: Partial<Omit<ExpenseRecord, 'id'>>
) => {
  try {
    const expenseDoc = doc(db, 'expenses', id);
    await updateDoc(expenseDoc, updatedExpense);
  } catch (error) {
    console.error('Error updating document: ', error);
    throw new Error('Could not update expense.');
  }
};

// Deletes an expense record from Firestore
export const deleteExpense = async (id: string) => {
  try {
    const expenseDoc = doc(db, 'expenses', id);
    await deleteDoc(expenseDoc);
  } catch (error) {
    console.error('Error deleting document: ', error);
    throw new Error('Could not delete expense.');
  }
};
