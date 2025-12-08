require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const transactionsRoute = require('./routes/transactions');

const app = express();
const cors = require('cors');
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173'
}));
app.use(express.json());

const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/retailsales';
mongoose.connect(MONGO).then(() => console.log('Mongo connected')).catch(console.error);

app.use('/api/transactions', transactionsRoute);

app.get('/health', (req, res) => res.send('ok'));

const PORT = process.env.PORT || 4001;
app.listen(PORT, () => {
    console.log('Server running on', PORT);

    const internalUrl = process.env.RENDER_EXTERNAL_HOSTNAME
        ? `https://${process.env.RENDER_EXTERNAL_HOSTNAME}/health`
        : null;

    if (internalUrl) {
        console.log(`Keep-alive mechanism enabled for ${internalUrl}`);
        const https = require('https');

        setInterval(() => {
            https.get(internalUrl, (resp) => {
                if (resp.statusCode === 200) {
                    console.log('Keep-alive ping successful');
                } else {
                    console.error('Keep-alive ping failed with status:', resp.statusCode);
                }
            }).on('error', (err) => {
                console.error('Keep-alive ping error:', err.message);
            });
        }, 14 * 60 * 1000);
    }
});
