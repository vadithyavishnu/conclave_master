const http = require('http');
const WebSocket = require('ws');
const express = require('express');
const cors = require('cors');
const { setupWSConnection, setPersistence } = require('y-websocket/bin/utils');
const Y = require('yjs');
const Redis = require('ioredis');

const app = express();
app.use(cors());

const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

// Setup Redis Client for Caching
// Using a short timeout so the app continues quickly if Redis is unavailable.
const redis = new Redis({
  host: process.env.REDIS_HOST || '127.0.0.1',
  port: process.env.REDIS_PORT || 6379,
  maxRetriesPerRequest: 1,
  connectTimeout: 500,
  retryStrategy: (times) => {
    // Only retry 3 times, then stop to prevent spam
    if (times > 3) return null;
    return Math.min(times * 50, 2000);
  },
});

redis.on('error', (err) => {
  console.log('[Redis] Error or unavailable. Application will continue without cache.');
});

redis.on('connect', () => {
  console.log('[Redis] Connected successfully.');
});

// Cache Configuration
const REDIS_TTL = 60 * 60 * 24; // 24 hours in seconds

setPersistence({
  bindState: async (docName, ydoc) => {
    try {
      if (redis.status !== 'ready') return;
      
      const cachedState = await redis.getBuffer(`doc:${docName}:state`);
      if (cachedState) {
        console.log(`[Cache Hit] Loaded ${docName} from Redis.`);
        Y.applyUpdate(ydoc, cachedState);
      } else {
        console.log(`[Cache Miss] No state found for ${docName} in Redis.`);
      }
      
      // In a real app, we would fetch from DB here if cache miss
    } catch (error) {
      console.error(`[Redis Error] Failed to read ${docName} from cache:`, error);
    }
  },
  writeState: async (docName, ydoc) => {
    try {
      if (redis.status !== 'ready') return;
      
      // Serialize the Yjs document state to binary
      const state = Y.encodeStateAsUpdate(ydoc);
      
      // Store in Redis with TTL
      await redis.setex(`doc:${docName}:state`, REDIS_TTL, Buffer.from(state));
      // console.log(`[Cache Updated] Saved ${docName} to Redis.`);
    } catch (error) {
      console.error(`[Redis Error] Failed to write ${docName} to cache:`, error);
    }
  }
});

wss.on('connection', (conn, req) => {
  console.log('[WebSocket] Client connected');
  setupWSConnection(conn, req);
});

const PORT = process.env.PORT || 1234;
server.listen(PORT, () => {
  console.log(`Collaborative server running on http://localhost:${PORT}`);
});
