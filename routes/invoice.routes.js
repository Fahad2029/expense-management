const express = require('express');
const multer = require('multer');
const { requireAuth } = require('../middleware/auth.middleware');
const { ocrInvoice } = require('../controllers/invoice.controller');

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

const router = express.Router();

router.post('/ocr', requireAuth, upload.single('invoice'), ocrInvoice);

module.exports = router;
