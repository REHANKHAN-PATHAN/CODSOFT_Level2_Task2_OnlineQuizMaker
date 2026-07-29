const Result = require('../models/Result');
const Quiz = require('../models/Quiz');

exports.submitResult = async (req, res, next) => {
  try {
    const { quizId, answers, timeTaken } = req.body;

    if (!quizId || !answers || timeTaken === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Please provide quizId, answers, and timeTaken',
      });
    }

    const quiz = await Quiz.findById(quizId);
    if (!quiz) {
      return res
        .status(404)
        .json({ success: false, message: 'Quiz not found' });
    }

    if (!quiz.isPublished) {
      return res
        .status(400)
        .json({ success: false, message: 'Quiz is not published' });
    }

    let score = 0;
    let correctAnswers = 0;
    let wrongAnswers = 0;
    const totalQuestions = quiz.questions.length;

    const processedAnswers = answers.map((answer) => {
      const question = quiz.questions[answer.questionIndex];
      if (!question) {
        return {
          questionIndex: answer.questionIndex,
          selectedAnswer: answer.selectedAnswer,
          isCorrect: false,
        };
      }

      const isCorrect = answer.selectedAnswer === question.correctAnswer;
      if (isCorrect) {
        score += question.marks;
        correctAnswers++;
      } else {
        wrongAnswers++;
      }

      return {
        questionIndex: answer.questionIndex,
        selectedAnswer: answer.selectedAnswer,
        isCorrect,
      };
    });

    const answeredCount = correctAnswers + wrongAnswers;
    const skippedQuestions = totalQuestions - answeredCount;

    const maxScore = quiz.questions.reduce(
      (sum, q) => sum + q.marks,
      0
    );
    const percentage = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;

    const result = await Result.create({
      user: req.user._id,
      quiz: quizId,
      answers: processedAnswers,
      score,
      percentage,
      correctAnswers,
      wrongAnswers,
      skippedQuestions,
      timeTaken,
    });

    quiz.totalAttempts += 1;
    const totalScore =
      quiz.averageScore * (quiz.totalAttempts - 1) + percentage;
    quiz.averageScore = Math.round(totalScore / quiz.totalAttempts);
    await quiz.save();

    await result.populate('quiz', 'title category difficulty');

    res.status(201).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

exports.getResults = async (req, res, next) => {
  try {
    const { page = 1, limit = 12 } = req.query;
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const skip = (pageNum - 1) * limitNum;

    const query = { user: req.user._id };
    const total = await Result.countDocuments(query);

    const results = await Result.find(query)
      .populate('quiz', 'title category difficulty thumbnail')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    res.status(200).json({
      success: true,
      data: {
        results,
        pagination: {
          page: pageNum,
          limit: limitNum,
          total,
          pages: Math.ceil(total / limitNum),
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

exports.getResultById = async (req, res, next) => {
  try {
    const result = await Result.findById(req.params.id).populate(
      'quiz',
      'title category difficulty questions'
    );

    if (!result) {
      return res
        .status(404)
        .json({ success: false, message: 'Result not found' });
    }

    if (
      result.user.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this result',
      });
    }

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

exports.getQuizResults = async (req, res, next) => {
  try {
    const { quizId } = req.params;
    const { page = 1, limit = 20 } = req.query;
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const skip = (pageNum - 1) * limitNum;

    const quiz = await Quiz.findById(quizId);
    if (!quiz) {
      return res
        .status(404)
        .json({ success: false, message: 'Quiz not found' });
    }

    const query = { quiz: quizId };
    const total = await Result.countDocuments(query);

    const results = await Result.find(query)
      .populate('user', 'name avatar')
      .sort({ percentage: -1, timeTaken: 1 })
      .skip(skip)
      .limit(limitNum);

    res.status(200).json({
      success: true,
      data: {
        results,
        quiz: {
          title: quiz.title,
          totalAttempts: quiz.totalAttempts,
          averageScore: quiz.averageScore,
        },
        pagination: {
          page: pageNum,
          limit: limitNum,
          total,
          pages: Math.ceil(total / limitNum),
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

exports.getLeaderboard = async (req, res, next) => {
  try {
    const { quizId } = req.params;

    const quiz = await Quiz.findById(quizId);
    if (!quiz) {
      return res
        .status(404)
        .json({ success: false, message: 'Quiz not found' });
    }

    const leaderboard = await Result.aggregate([
      { $match: { quiz: quiz._id } },
      {
        $group: {
          _id: '$user',
          bestScore: { $max: '$percentage' },
          bestTime: { $min: '$timeTaken' },
          attempts: { $sum: 1 },
          latestResult: { $max: '$createdAt' },
        },
      },
      { $sort: { bestScore: -1, bestTime: 1 } },
      { $limit: 20 },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'user',
        },
      },
      { $unwind: '$user' },
      {
        $project: {
          _id: 1,
          bestScore: 1,
          bestTime: 1,
          attempts: 1,
          latestResult: 1,
          'user.name': 1,
          'user.avatar': 1,
        },
      },
    ]);

    res.status(200).json({
      success: true,
      data: {
        leaderboard,
        quiz: {
          title: quiz.title,
          totalAttempts: quiz.totalAttempts,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

exports.getRecentlyPlayed = async (req, res, next) => {
  try {
    const results = await Result.find({ user: req.user._id })
      .populate('quiz', 'title category difficulty thumbnail')
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      success: true,
      data: results,
    });
  } catch (error) {
    next(error);
  }
};

exports.getDashboardStats = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const totalQuizzesCreated = await Quiz.countDocuments({
      createdBy: userId,
    });

    const totalAttempts = await Result.countDocuments({ user: userId });

    const scoreAgg = await Result.aggregate([
      { $match: { user: userId } },
      {
        $group: {
          _id: null,
          avgScore: { $avg: '$percentage' },
          bestScore: { $max: '$percentage' },
          totalTimeTaken: { $sum: '$timeTaken' },
        },
      },
    ]);

    const averageScore =
      scoreAgg.length > 0 ? Math.round(scoreAgg[0].avgScore) : 0;
    const bestScore =
      scoreAgg.length > 0 ? Math.round(scoreAgg[0].bestScore) : 0;

    const recentActivity = await Result.find({ user: userId })
      .populate('quiz', 'title category')
      .sort({ createdAt: -1 })
      .limit(5);

    const publishedQuizzes = await Quiz.countDocuments({
      createdBy: userId,
      isPublished: true,
    });

    res.status(200).json({
      success: true,
      data: {
        totalQuizzesCreated,
        publishedQuizzes,
        totalAttempts,
        averageScore,
        bestScore,
        recentActivity,
      },
    });
  } catch (error) {
    next(error);
  }
};
