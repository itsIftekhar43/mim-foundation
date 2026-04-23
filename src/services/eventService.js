// This is abstraction layer (VERY IMPORTANT)

import { collection, addDoc, getDocs, getDoc, updateDoc, deleteDoc, doc, query, orderBy, where } from 'firebase/firestore';
import { db } from './firebase';

// Collection reference
const eventsCollection = collection(db, 'events');

// Get all events
export const getEvents = async () => {
  try {
    const q = query(eventsCollection, orderBy('date', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error fetching events:', error);
    throw error;
  }
};

// Get upcoming events
export const getUpcomingEvents = async () => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const q = query(
      eventsCollection, 
      where('date', '>=', today.toISOString().split('T')[0]),
      orderBy('date', 'asc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error fetching upcoming events:', error);
    throw error;
  }
};

// Get previous events
export const getPreviousEvents = async () => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const q = query(
      eventsCollection, 
      where('date', '<', today.toISOString().split('T')[0]),
      orderBy('date', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error fetching previous events:', error);
    throw error;
  }
};

// Get single event by ID
export const getEventById = async (eventId) => {
  try {
    const eventDoc = doc(db, 'events', eventId);
    const eventSnapshot = await getDoc(eventDoc);
    if (eventSnapshot.exists()) {
      return {
        id: eventSnapshot.id,
        ...eventSnapshot.data()
      };
    }
    return null;
  } catch (error) {
    console.error('Error fetching event:', error);
    throw error;
  }
};

// Create new event
export const createEvent = async (eventData) => {
  try {
    const docRef = await addDoc(eventsCollection, eventData);
    return {
      id: docRef.id,
      ...eventData
    };
  } catch (error) {
    console.error('Error creating event:', error);
    throw error;
  }
};

// Update event
export const updateEvent = async (eventId, eventData) => {
  try {
    const eventDoc = doc(db, 'events', eventId);
    await updateDoc(eventDoc, eventData);
    return {
      id: eventId,
      ...eventData
    };
  } catch (error) {
    console.error('Error updating event:', error);
    throw error;
  }
};

// Delete event
export const deleteEvent = async (eventId) => {
  try {
    const eventDoc = doc(db, 'events', eventId);
    await deleteDoc(eventDoc);
    return eventId;
  } catch (error) {
    console.error('Error deleting event:', error);
    throw error;
  }
};