// logger.ts

export class Logger {
  logLinkUsage(linkType: string, url: string): void {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] Link Used - Type: ${linkType}, URL: ${url}`);
    // TODO: Implement more robust logging, e.g., sending to a logging service or Firestore
  }

  logEvent(eventName: string, data?: any): void {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] Event - Name: ${eventName}`, data);
    // TODO: Implement more robust logging for general events
  }

  logError(error: Error, context?: string): void {
    const timestamp = new Date().toISOString();
    console.error(`[${timestamp}] Error - Context: ${context || 'N/A'}`, error);
    // TODO: Implement more robust error logging
  }
}

export const logger = new Logger();