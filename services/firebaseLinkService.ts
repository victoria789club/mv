// services/firebaseLinkService.ts

import { collection, doc, getDoc, getFirestore } from 'firebase/firestore';
import { getRemoteConfig, fetchAndActivate, getValue, onSnapshot } from 'firebase/remote-config';
import { app } from '../firebaseConfig'; // Assuming firebaseConfig.ts exports `app`

const db = getFirestore(app);
const remoteConfig = getRemoteConfig(app);

// Optional: Set minimum fetch interval for Remote Config
remoteConfig.settings.minimumFetchIntervalMillis = 3600000; // 1 hour

interface LinkData {
  url: string;
  enabled: boolean;
  // Add other metadata as needed
}

export class FirebaseLinkService {
  async getLinkFromFirestore(linkId: string): Promise<LinkData | null> {
    try {
      const linkDocRef = doc(db, 'links', linkId); // Assuming a 'links' collection
      const linkDocSnap = await getDoc(linkDocRef);

      if (linkDocSnap.exists()) {
        return linkDocSnap.data() as LinkData;
      } else {
        console.warn(`Link document with ID "${linkId}" not found in Firestore.`);
        return null;
      }
    } catch (error) {
      console.error('Error fetching link from Firestore:', error);
      return null;
    }
  }

  async getLinkFromRemoteConfig(key: string): Promise<string | null> {
    try {
      await fetchAndActivate(remoteConfig);
      const linkValue = getValue(remoteConfig, key);

      if (linkValue.asString()) {
        return linkValue.asString();
      } else {
        console.warn(`Remote Config key "${key}" not found or has no value.`);
        return null;
      }
    } catch (error) {
      console.error('Error fetching link from Remote Config:', error);
      return null;
    }
  }

  getCasinoLinkFromFirestore(userId: string, callback: (link: string | undefined) => void): () => void {
    const ref = doc(db, 'casinoLinks', userId); // Using getFirestore(app) and doc from this file
    return onSnapshot(ref, (docSnap) => {
      const link = docSnap.data()?.link as string | undefined; // Type assertion
      callback(link);
    }, (error) => {
      console.error("Error in realtime casino link fetch:", error);
      // Optionally handle error with the callback if needed
      callback(undefined); // Indicate error or no link
    });
  }

  async getCasinoLinkFromRemoteConfig(): Promise<string | null> {
    return this.getLinkFromRemoteConfig('casino_link'); // Assuming 'casino_link' is the Remote Config key
  }

  // Example function to get a specific movie link using Firestore
  async getMovieLinkFirestore(): Promise<string | null> {
    const linkData = await this.getLinkFromFirestore('movie'); // Assuming 'movie' is a document ID
    return linkData?.enabled ? linkData.url : null;
  }

  // Example function to get a specific movie link using Remote Config
  async getMovieLinkRemoteConfig(): Promise<string | null> {
    return this.getLinkFromRemoteConfig('movie_link'); // Assuming 'movie_link' is a Remote Config key
  }

  // You can add more methods here to fetch different types of links
}

// Export an instance for easier use
export const firebaseLinkService = new FirebaseLinkService();