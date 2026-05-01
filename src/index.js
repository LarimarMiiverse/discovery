const express = require('express');
const path = require('path');
const dotenv = require('dotenv');
const logger = require('./logger');

dotenv.config();

const app = express();

const endpoint = require('./v1/endpoint');

app.use('/v1/endpoint', endpoint);

app.listen(process.env.PORT, () => {
    logger.success(`Discovery olv started on port ${process.env.PORT}`);
});