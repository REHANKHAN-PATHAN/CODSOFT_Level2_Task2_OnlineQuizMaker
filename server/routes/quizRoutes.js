const express = require('express');
const router = express.Router();
const {
  getQuizzes,
  getQuizById,
  createQuiz,
  updateQuiz,
  deleteQuiz,
  publishQuiz,
  unpublishQuiz,
  getMyQuizzes,
  getPopularQuizzes,
} = require('../controllers/quizController');
const { protect } = require('../middleware/auth');

router.get('/popular', getPopularQuizzes);
router.get('/my-quizzes', protect, getMyQuizzes);

router.get('/', getQuizzes);
router.get('/:id', getQuizById);

router.post('/', protect, createQuiz);
router.put('/:id', protect, updateQuiz);
router.delete('/:id', protect, deleteQuiz);
router.put('/:id/publish', protect, publishQuiz);
router.put('/:id/unpublish', protect, unpublishQuiz);

module.exports = router;
