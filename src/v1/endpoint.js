const express = require('express');
const xmlbuilder = require('xmlbuilder');
const { pool } = require('../database');

const router = express.Router();

router.get('/', async (req, res, next) => {
    try {
        const [rows] = await pool.query(
            'SELECT status, host, api_host, portal_host, n3ds_host FROM endpoints LIMIT 1'
        );

        if (!rows || rows.length === 0) {
            throw new Error('NO_ENDPOINT');
        }

        const endpoints = rows[0];

        const xml = xmlbuilder.create({
            result: {
                has_error: 0,
                version: 1,
                endpoint: {
                    host: endpoints.host,
                    api_host: endpoints.api_host,
                    portal_host: endpoints.portal_host,
                    n3ds_host: endpoints.n3ds_host
                }
            }
        }).end({ pretty: true });

        res.status(200).set({
            'Content-Type': 'application/xml',
            'X-Dispatch': 'Olive::Web::Discovery::V1::Endpoint-index',
            'Connection': 'close'
        }).send(xml);

    } catch (err) {
        next(err);
    }
});

module.exports = router;