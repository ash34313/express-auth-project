const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    const authHeader = req.headers['authorization'];
    if (authHeader === 'dummy-token') {
        return res.send({
            message: "Welcome to your protected profile!",
            user: "john" 
        });
    }
    res.status(403).send('Forbidden: Invalid or missing token');
});

module.exports = router;