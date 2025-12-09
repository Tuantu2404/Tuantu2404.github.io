const express = require('express');
const router = express.Router();
const songController = require('../controllers/songcontroller'); 
const authenticateToken = require('../middleware/authMiddleware'); 

// API GET (Công khai)
router.get('/', songController.getAllSongs);
router.get('/:id', songController.getSongById);

// API POST (Cần bảo vệ)
router.post('/', authenticateToken, songController.createSong); 
router.delete('/:id', authenticateToken, songController.deleteSong);

module.exports = router;