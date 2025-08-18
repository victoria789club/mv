// src/services/db.js
import { getFirestore, collection, getDocs, addDoc, updateDoc, deleteDoc, doc, getDoc, query, where } from "firebase/firestore";
import { app } from "../firebase"; // Assuming you have initialized Firebase app in firebase.js

const db = getFirestore(app);

// Example function to get all documents from a collection
export async function getCollection(collectionName) {
  try {
    const querySnapshot = await getDocs(collection(db, collectionName));
    const data = [];
    querySnapshot.forEach((doc) => {
      data.push({ id: doc.id, ...doc.data() });
    });
    return data;
  } catch (error) {
    console.error("Error getting collection: ", error);
    throw error;
  }
}

// Example function to add a new document to a collection
export async function addDocument(collectionName, data) {
  try {
    const docRef = await addDoc(collection(db, collectionName), data);
    console.log("Document written with ID: ", docRef.id);
    return docRef.id;
  } catch (error) {
    console.error("Error adding document: ", error);
    throw error;
  }
}

// Example function to update a document in a collection
export async function updateDocument(collectionName, docId, data) {
  try {
    const docRef = doc(db, collectionName, docId);
    await updateDoc(docRef, data);
    console.log("Document with ID ", docId, " updated successfully");
  } catch (error) {
    console.error("Error updating document: ", error);
    throw error;
  }
}

// Example function to delete a document from a collection
export async function deleteDocument(collectionName, docId) {
  try {
    await deleteDoc(doc(db, collectionName, docId));
    console.log("Document with ID ", docId, " deleted successfully");
  } catch (error) {
    console.error("Error deleting document: ", error);
    throw error;
  }
}

// You can add more specific functions here as needed
// For example, getting a single document by ID, querying with filters, etc.