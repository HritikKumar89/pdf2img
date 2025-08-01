const express = require('express')
const router = express.Router()
const upload = require('../middleware/upload')
const convertController = require('../controllers/convertController')

// POST /convert
router.post('/', upload.single('pdf'), convertController.convertPDF)

module.exports = router