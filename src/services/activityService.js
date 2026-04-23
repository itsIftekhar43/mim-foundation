import { collection, addDoc, getDocs, getDoc, updateDoc, deleteDoc, doc, query, orderBy } from 'firebase/firestore';
import { db } from './firebase';

// Collection reference
const activitiesCollection = collection(db, 'activities');

// Get all activities
export const getActivities = async () => {
  try {
    const q = query(activitiesCollection, orderBy('title', 'asc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error fetching activities:', error);
    throw error;
  }
};

// Get single activity by ID
export const getActivityById = async (activityId) => {
  try {
    const activityDoc = doc(db, 'activities', activityId);
    const activitySnapshot = await getDoc(activityDoc);
    if (activitySnapshot.exists()) {
      return {
        id: activitySnapshot.id,
        ...activitySnapshot.data()
      };
    }
    return null;
  } catch (error) {
    console.error('Error fetching activity:', error);
    throw error;
  }
};

// Create new activity
export const createActivity = async (activityData) => {
  try {
    const docRef = await addDoc(activitiesCollection, activityData);
    return {
      id: docRef.id,
      ...activityData
    };
  } catch (error) {
    console.error('Error creating activity:', error);
    throw error;
  }
};

// Update activity
export const updateActivity = async (activityId, activityData) => {
  try {
    const activityDoc = doc(db, 'activities', activityId);
    await updateDoc(activityDoc, activityData);
    return {
      id: activityId,
      ...activityData
    };
  } catch (error) {
    console.error('Error updating activity:', error);
    throw error;
  }
};

// Delete activity
export const deleteActivity = async (activityId) => {
  try {
    const activityDoc = doc(db, 'activities', activityId);
    await deleteDoc(activityDoc);
    return activityId;
  } catch (error) {
    console.error('Error deleting activity:', error);
    throw error;
  }
};
