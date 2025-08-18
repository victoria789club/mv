// linkService.ts

import { MockLinkService } from './mockLinkService';
import { FirebaseLinkService } from './firebaseLinkService';
import { Logger } from './logger'; // Assuming logger.ts exports a Logger class/instance

interface LinkService {
  getLink(key: string): Promise<string | null>;
}

class LinkServiceManager implements LinkService {
  private useFirebase: boolean = false; // Initial state
  private mockService: MockLinkService;
  private firebaseService: FirebaseLinkService;
  private logger: Logger;

  constructor() {
    this.mockService = new MockLinkService();
    this.firebaseService = new FirebaseLinkService();
    this.logger = new Logger(); // Assuming Logger is instantiable
    // You might want to load the initial state of useFirebase from local storage or Firebase
  }

  async getLink(key: string): Promise<string | null> {
    let link: string | null = null;
    if (this.useFirebase) {
      try {
        link = await this.firebaseService.getLink(key);
        if (link) {
          this.logger.log(`Using Firebase link for key: ${key}`);
        } else {
          this.logger.warn(`Firebase link not found for key: ${key}. Falling back to mock.`);
          link = await this.mockService.getLink(key);
          this.logger.log(`Using mock link (fallback) for key: ${key}`);
        }
      } catch (error) {
        this.logger.error(`Error fetching Firebase link for key: ${key}: ${error}. Falling back to mock.`);
        link = await this.mockService.getLink(key);
        this.logger.log(`Using mock link (fallback) for key: ${key}`);
      }
    } else {
      link = await this.mockService.getLink(key);
      this.logger.log(`Using mock link for key: ${key}`);
    }
    return link;
  }

  setUseFirebase(enabled: boolean): void {
    this.useFirebase = enabled;
    this.logger.log(`Link service switched to ${enabled ? 'Firebase' : 'Mock'} mode.`);
    // You might want to save this state to local storage or Firebase
  }

  getUseFirebaseStatus(): boolean {
    return this.useFirebase;
  }
}

export const linkServiceManager = new LinkServiceManager();