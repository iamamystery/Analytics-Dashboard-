// Mock Redis for static demo - no actual Redis connection needed

class MockRedis {
  private cache = new Map<string, string>();

  async get(key: string): Promise<string | null> {
    return this.cache.get(key) || null;
  }

  async setex(key: string, seconds: number, value: string): Promise<void> {
    this.cache.set(key, value);
    // Auto-expire after seconds (optional for demo)
    setTimeout(() => this.cache.delete(key), seconds * 1000);
  }

  async del(...keys: string[]): Promise<number> {
    keys.forEach(key => this.cache.delete(key));
    return keys.length;
  }

  async keys(pattern: string): Promise<string[]> {
    const regex = new RegExp(pattern.replace('*', '.*'));
    return Array.from(this.cache.keys()).filter(k => regex.test(k));
  }
}

export const redis = new MockRedis();

// Cache helper functions - now use in-memory mock
export async function getCache<T>(key: string): Promise<T | null> {
  try {
    const data = await redis.get(key);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

export async function setCache<T>(key: string, value: T, ttlSeconds = 3600): Promise<void> {
  try {
    await redis.setex(key, ttlSeconds, JSON.stringify(value));
  } catch (error) {
    console.error('Cache error:', error);
  }
}

export async function deleteCache(key: string): Promise<void> {
  try {
    await redis.del(key);
  } catch (error) {
    console.error('Cache delete error:', error);
  }
}

export async function deleteCachePattern(pattern: string): Promise<void> {
  try {
    const keys = await redis.keys(pattern);
    if (keys.length > 0) {
      await redis.del(...keys);
    }
  } catch (error) {
    console.error('Cache pattern delete error:', error);
  }
}

// Analytics-specific cache helpers
export const analyticsCache = {
  key: (metric: string, dateRange: string, userId?: string) => 
    `analytics:${metric}:${dateRange}:${userId || 'all'}`,
  ttl: 300, // 5 minutes for real-time data
};

export const userCache = {
  key: (userId: string) => `user:${userId}`,
  ttl: 3600, // 1 hour for user data
};

export const dashboardCache = {
  key: (userId: string) => `dashboard:${userId}`,
  ttl: 600, // 10 minutes for dashboard
};
