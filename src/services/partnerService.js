import { collection, addDoc, getDocs, getDoc, updateDoc, deleteDoc, doc, query, orderBy } from 'firebase/firestore';
import { db } from './firebase';

// Collection reference
const partnersCollection = collection(db, 'partners');

// Get all partners
export const getPartners = async () => {
  try {
    const q = query(partnersCollection, orderBy('name', 'asc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error fetching partners:', error);
    throw error;
  }
};

// Get single partner by ID
export const getPartnerById = async (partnerId) => {
  try {
    const partnerDoc = doc(db, 'partners', partnerId);
    const partnerSnapshot = await getDoc(partnerDoc);
    if (partnerSnapshot.exists()) {
      return {
        id: partnerSnapshot.id,
        ...partnerSnapshot.data()
      };
    }
    return null;
  } catch (error) {
    console.error('Error fetching partner:', error);
    throw error;
  }
};

// Create new partner
export const createPartner = async (partnerData) => {
  try {
    const docRef = await addDoc(partnersCollection, partnerData);
    return {
      id: docRef.id,
      ...partnerData
    };
  } catch (error) {
    console.error('Error creating partner:', error);
    throw error;
  }
};

// Update partner
export const updatePartner = async (partnerId, partnerData) => {
  try {
    const partnerDoc = doc(db, 'partners', partnerId);
    await updateDoc(partnerDoc, partnerData);
    return {
      id: partnerId,
      ...partnerData
    };
  } catch (error) {
    console.error('Error updating partner:', error);
    throw error;
  }
};

// Delete partner
export const deletePartner = async (partnerId) => {
  try {
    const partnerDoc = doc(db, 'partners', partnerId);
    await deleteDoc(partnerDoc);
    return partnerId;
  } catch (error) {
    console.error('Error deleting partner:', error);
    throw error;
  }
};
