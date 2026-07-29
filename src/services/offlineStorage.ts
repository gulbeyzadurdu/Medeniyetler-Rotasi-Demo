import Dexie, { type Table } from 'dexie';
import type { UserProfile, UserStamp } from '../types';

interface CachedTile {
  id: string;
  url: string;
  data: ArrayBuffer;
  cachedAt: number;
  routeId?: string;
}

interface OfflineRoute {
  id: string;
  routeId: string;
  geojson: object;
  cachedAt: number;
}

interface OfflineSyncQueue {
  id?: number;
  type: 'location' | 'sos' | 'stamp';
  payload: object;
  createdAt: number;
}

class MedeniyetlerDB extends Dexie {
  tiles!: Table<CachedTile>;
  routes!: Table<OfflineRoute>;
  syncQueue!: Table<OfflineSyncQueue>;
  stamps!: Table<UserStamp>;

  constructor() {
    super('MedeniyetlerRotasiDB');
    this.version(1).stores({
      tiles: 'id, routeId, cachedAt',
      routes: 'id, routeId, cachedAt',
      syncQueue: '++id, type, createdAt',
      stamps: 'stampId, routeId, unlockedAt',
    });
  }
}

export const db = new MedeniyetlerDB();

export const offlineStorage = {
  async saveStamp(stamp: UserStamp) {
    await db.stamps.put(stamp);
  },

  async getStamps(): Promise<UserStamp[]> {
    return db.stamps.orderBy('unlockedAt').reverse().toArray();
  },

  async queueSync(type: OfflineSyncQueue['type'], payload: object) {
    await db.syncQueue.add({ type, payload, createdAt: Date.now() });
  },

  async flushSyncQueue(): Promise<number> {
    const items = await db.syncQueue.toArray();
    if (items.length === 0) return 0;
    // In a real app, send to API here
    await db.syncQueue.clear();
    return items.length;
  },

  async cacheRouteGeojson(routeId: string, geojson: object) {
    await db.routes.put({ id: routeId, routeId, geojson, cachedAt: Date.now() });
  },

  async getCachedRoute(routeId: string) {
    return db.routes.get(routeId);
  },

  async getCachedRouteIds(): Promise<string[]> {
    const all = await db.routes.toArray();
    return all.map(r => r.routeId);
  },

  async clearOldTiles(olderThanMs: number = 7 * 24 * 60 * 60 * 1000) {
    const cutoff = Date.now() - olderThanMs;
    await db.tiles.where('cachedAt').below(cutoff).delete();
  },

  async getStorageInfo(): Promise<{ tiles: number; routes: number; queue: number }> {
    return {
      tiles: await db.tiles.count(),
      routes: await db.routes.count(),
      queue: await db.syncQueue.count(),
    };
  },
};
