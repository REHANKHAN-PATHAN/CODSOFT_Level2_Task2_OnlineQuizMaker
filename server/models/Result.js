const mongoose = require('mongoose');

const AnswerSchema = new mongoose.Schema({
  questionIndex: {
    type: Number,
    required: true,
  },
  selectedAnswer: {
    type: Number,
    required: true,
    min: 0,
    max: 3,
  },
  isCorrect: {
    type: Boolean,
    required: true,
  },
});

const ResultSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Result must belong to a user'],
    },
    quiz: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Quiz',
      required: [true, 'Result must belong to a quiz'],
    },
    answers: {
      type: [AnswerSchema],
      default: [],
    },
    score: {
      type: Number,
      required: [true, 'Score is required'],
      min: 0,
    },
    percentage: {
      type: Number,
      required: [true, 'Percentage is required'],
      min: 0,
      max: 100,
    },
    correctAnswers: {
      type: Number,
      required: [true, 'Correct answers count is required'],
      min: 0,
    },
    wrongAnswers: {
      type: Number,
      required: [true, 'Wrong answers count is required'],
      min: 0,
    },
    skippedQuestions: {
      type: Number,
      required: [true, 'Skipped questions count is required'],
      min: 0,
    },
    timeTaken: {
      type: Number,
      required: [true, 'Time taken is required'],
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

ResultSchema.index({ user: 1, quiz: 1 });
ResultSchema.index({ quiz: 1, percentage: -1 });
ResultSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model('Result', ResultSchema);
