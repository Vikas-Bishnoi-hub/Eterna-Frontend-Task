/**
 * WebSocket service for real-time price updates
 * Mock implementation for development
 */

import type { PriceUpdate } from '@/types';

type PriceUpdateCallback = (update: PriceUpdate) => void;

class WebSocketService {
  private listeners: Set<PriceUpdateCallback> = new Set();
  private mockInterval: NodeJS.Timeout | null = null;
  private isConnected = false;
  private tokenIds: string[] = [];

  /**
   * Connect to WebSocket and start receiving updates
   */
  connect(tokenIds: string[]): void {
    if (this.isConnected) return;

    this.tokenIds = tokenIds;
    this.isConnected = true;

    // Start mock WebSocket updates
    this.startMockUpdates();
  }

  /**
   * Disconnect from WebSocket
   */
  disconnect(): void {
    if (this.mockInterval) {
      clearInterval(this.mockInterval);
      this.mockInterval = null;
    }
    this.isConnected = false;
    this.listeners.clear();
  }

  /**
   * Subscribe to price updates
   */
  subscribe(callback: PriceUpdateCallback): () => void {
    this.listeners.add(callback);

    // Return unsubscribe function
    return () => {
      this.listeners.delete(callback);
    };
  }

  /**
   * Mock WebSocket updates with realistic price movements
   */
  private startMockUpdates(): void {
    this.mockInterval = setInterval(() => {
      this.tokenIds.forEach((tokenId) => {
        // Simulate realistic price volatility (-2% to +2% change)
        const changePercent = (Math.random() - 0.5) * 4;
        const price = 100 + Math.random() * 1000; // Mock price between 100-1100

        const update: PriceUpdate = {
          tokenId,
          price,
          changePercent,
          timestamp: Date.now(),
        };

        // Notify all listeners
        this.listeners.forEach((callback) => {
          callback(update);
        });
      });
    }, 3000); // Update every 3 seconds
  }

  /**
   * Check connection status
   */
  getStatus(): boolean {
    return this.isConnected;
  }
}

// Singleton instance
export const wsService = new WebSocketService();
