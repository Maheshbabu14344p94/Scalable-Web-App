const express = require('express');
const router = express.Router();
const notesController = require('../controllers/notesController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, notesController.createNote);
router.get('/', protect, notesController.getNotes);
router.get('/:id', protect, notesController.getNote);
router.put('/:id', protect, notesController.updateNote);
router.delete('/:id', protect, notesController.deleteNote);

module.exports = router;
