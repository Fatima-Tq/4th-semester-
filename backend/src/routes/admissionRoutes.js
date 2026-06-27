const express = require('express');
const router = express.Router();
router.get('/', (req, res) => res.json({ message: 'Admission route' }));
module.exports = router;
