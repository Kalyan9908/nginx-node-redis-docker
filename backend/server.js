const express = require('express');
const redis = require('redis');
const app = express();

// Pull configuration from the environment variables
const PORT = process.env.PORT || 5000;
const REDIS_HOST = process.env.REDIS_HOST || 'localhost';
const REDIS_PORT = process.env.REDIS_PORT || 6379;

// Construct the Redis URL dynamically
const redisUrl = `redis://${REDIS_HOST}:${REDIS_PORT}`;
const client = redis.createClient({ url: redisUrl });

client.on('error', err => console.log('Redis Client Error:', err));

client.connect().then(() => {
    console.log(`Successfully connected to Redis at ${redisUrl}!`);
}).catch(err => console.error('Failed to connect to Redis:', err));

app.get('/api/visit', async (req, res) => {
    console.log('--> Incoming request received at /api/visit');
    try {
        const hits = await client.incr('hits');
        console.log(`--> Successfully incremented Redis! New count: ${hits}`);
        res.json({ count: hits });
    } catch (err) {
        console.error('--> Error writing to Redis:', err);
        res.status(500).json({ error: 'Database error' });
    }
});

app.listen(PORT, () => console.log(`Backend bridge running on port ${PORT}`));
