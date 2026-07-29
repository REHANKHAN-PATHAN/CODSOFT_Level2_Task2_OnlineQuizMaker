const mongoose = require('mongoose');

const QuestionSchema = new mongoose.Schema({
  question: {
    type: String,
    required: [true, 'Please provide a question'],
    trim: true,
  },
  options: {
    type: [String],
    required: [true, 'Please provide options'],
    validate: {
      validator: function (v) {
        return v.length === 4;
      },
      message: 'Each question must have exactly 4 options',
    },
  },
  correctAnswer: {
    type: Number,
    required: [true, 'Please specify the correct answer index'],
    min: [0, 'Correct answer index must be 0'],
    max: [3, 'Correct answer index must be at most 3'],
  },
  marks: {
    type: Number,
    default: 1,
    min: [1, 'Marks must be at least 1'],
  },
});

const QuizSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a quiz title'],
      trim: true,
      maxlength: [200, 'Title cannot be more than 200 characters'],
    },
    description: {
      type: String,
      default: '',
    },
    category: {
      type: String,
      required: [true, 'Please select a category'],
      enum: {
        values: [
          'Science',
          'Mathematics',
          'History',
          'Geography',
          'Technology',
          'Literature',
          'Sports',
          'Entertainment',
          'General Knowledge',
          'Other',
        ],
        message: '{VALUE} is not a supported category',
      },
    },
    difficulty: {
      type: String,
      required: [true, 'Please select a difficulty level'],
      enum: {
        values: ['Easy', 'Medium', 'Hard'],
        message: '{VALUE} is not a valid difficulty',
      },
    },
    thumbnail: {
      type: String,
      default:
        'https://images.unsplash.com/photo-1513258496099-48168024aec0?w=800&h=400&fit=crop',
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Quiz must have a creator'],
    },
    questions: {
      type: [QuestionSchema],
      default: [],
    },
    isPublished: {
      type: Boolean,
      default: false,
    },
    totalAttempts: {
      type: Number,
      default: 0,
    },
    averageScore: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

QuizSchema.virtual('totalQuestions').get(function () {
  return this.questions?.length || 0;
});

QuizSchema.index({ title: 'text', description: 'text' });
QuizSchema.index({ category: 1, difficulty: 1 });
QuizSchema.index({ createdBy: 1 });
QuizSchema.index({ totalAttempts: -1 });

module.exports = mongoose.model('Quiz', QuizSchema);
