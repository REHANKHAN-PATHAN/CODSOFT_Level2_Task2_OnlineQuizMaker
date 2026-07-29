const express = require('express');
const router = express.Router();
const {
  submitResult,
  getResults,
  getResultById,
  getQuizResults,
  getLeaderboard,
  getRecentlyPlayed,
  getDashboardStats,
} = require('../controllers/resultController');
const { protect } = require('../middleware/auth');

router.post('/', protect, submitResult);
router.get('/', protect, getResults);
router.get('/recently-played', protect, getRecentlyPlayed);
router.get('/dashboard-stats', protect, getDashboardStats);
router.get('/quiz/:quizId', getQuizResults);
router.get('/quiz/:quizId/leaderboard', getLeaderboard);
router.get('/:id', protect, getResultById);

module.exports = router;
