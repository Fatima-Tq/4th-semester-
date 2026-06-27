const express = require('express');
const router = express.Router();
router.get('/', (req, res) => res.json({ message: 'HR route' }));
module.exports = router;
