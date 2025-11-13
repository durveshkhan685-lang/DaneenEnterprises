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
import { BookingRecord } from '../types';

const bookingsCollectionRef = collection(db, 'bookings');

type FirestoreBookingRecord = Omit<BookingRecord, 'bookingDate' | 'id'> & {
  id?: string;
  bookingDate: Timestamp;
};

// Sets up a real-time listener for booking data
export const getBookingsListener = (
  callback: (bookings: BookingRecord[]) => void,
  onError: (error: Error) => void
) => {
  const q = query(bookingsCollectionRef, orderBy('bookingDate', 'desc'));

  const unsubscribe = onSnapshot(
    q,
    (snapshot) => {
      try {
        const bookings = snapshot.docs.map((doc) => {
          const data = doc.data() as FirestoreBookingRecord;
          return {
            ...data,
            id: doc.id,
            // Convert Firestore Timestamp to JavaScript Date object
            bookingDate: data.bookingDate.toDate(),
          };
        });
        callback(bookings);
      } catch (error) {
        console.error("Error processing snapshot:", error);
        onError(new Error("Failed to process booking data."));
      }
    },
    (error) => {
      console.error('Error fetching bookings:', error);
      onError(new Error("Failed to fetch booking data from the database."));
    }
  );

  // Return the unsubscribe function to be called on component unmount
  return unsubscribe;
};

// Adds a new booking record to Firestore
export const addBooking = async (booking: Omit<BookingRecord, 'id'>) => {
  try {
    await addDoc(bookingsCollectionRef, booking);
  } catch (error) {
    console.error('Error adding document: ', error);
    throw new Error('Could not add booking.');
  }
};

// Updates an existing booking record in Firestore
export const updateBooking = async (
  id: string,
  updatedBooking: Partial<Omit<BookingRecord, 'id'>>
) => {
  try {
    const bookingDoc = doc(db, 'bookings', id);
    await updateDoc(bookingDoc, updatedBooking);
  } catch (error) {
    console.error('Error updating document: ', error);
    throw new Error('Could not update booking.');
  }
};

// Deletes a booking record from Firestore
export const deleteBooking = async (id: string) => {
  try {
    const bookingDoc = doc(db, 'bookings', id);
    await deleteDoc(bookingDoc);
  } catch (error) {
    console.error('Error deleting document: ', error);
    throw new Error('Could not delete booking.');
  }
};