const dotenv = require('dotenv');
const path = require('path');
dotenv.config({ path: path.join(__dirname, '..', '.env') });

const mongoose = require('mongoose');
const User = require('../models/User');
const Quiz = require('../models/Quiz');
const Result = require('../models/Result');

const MONGODB_URI =
  process.env.MONGODB_URI || 'mongodb://localhost:27017/online-quiz-maker';

const sampleQuizzes = [
  {
    title: 'Introduction to Physics',
    description: 'Test your knowledge of fundamental physics concepts',
    category: 'Science',
    difficulty: 'Easy',
    thumbnail:
      'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&h=400&fit=crop',
    questions: [
      {
        question: 'What is the SI unit of force?',
        options: ['Joule', 'Newton', 'Watt', 'Pascal'],
        correctAnswer: 1,
        marks: 1,
      },
      {
        question: 'What is the acceleration due to gravity on Earth?',
        options: ['8.9 m/s²', '10.2 m/s²', '9.8 m/s²', '11.0 m/s²'],
        correctAnswer: 2,
        marks: 1,
      },
      {
        question: "Which law states that every action has an equal and opposite reaction?",
        options: ["Newton's First Law", "Newton's Second Law", "Newton's Third Law", "Law of Gravitation"],
        correctAnswer: 2,
        marks: 1,
      },
      {
        question: 'What is the speed of light in a vacuum?',
        options: ['300,000 km/s', '150,000 km/s', '450,000 km/s', '600,000 km/s'],
        correctAnswer: 0,
        marks: 1,
      },
      {
        question: 'Which particle has a positive charge?',
        options: ['Electron', 'Neutron', 'Proton', 'Photon'],
        correctAnswer: 2,
        marks: 1,
      },
    ],
    isPublished: true,
  },
  {
    title: 'Algebra Fundamentals',
    description: 'Challenge yourself with basic algebra problems',
    category: 'Mathematics',
    difficulty: 'Medium',
    thumbnail:
      'https://images.unsplash.com/photo-1635372722656-389f87a941b7?w=800&h=400&fit=crop',
    questions: [
      {
        question: 'What is the value of x in the equation 2x + 5 = 15?',
        options: ['3', '5', '7', '10'],
        correctAnswer: 1,
        marks: 1,
      },
      {
        question: 'What is the square root of 144?',
        options: ['10', '11', '12', '14'],
        correctAnswer: 2,
        marks: 1,
      },
      {
        question: 'Simplify: 3(x + 2)',
        options: ['3x + 2', '3x + 4', '3x + 6', 'x + 6'],
        correctAnswer: 2,
        marks: 1,
      },
      {
        question: 'What is 15% of 200?',
        options: ['15', '25', '30', '35'],
        correctAnswer: 2,
        marks: 1,
      },
      {
        question: 'If f(x) = 2x - 3, what is f(5)?',
        options: ['5', '7', '10', '13'],
        correctAnswer: 1,
        marks: 1,
      },
    ],
    isPublished: true,
  },
  {
    title: 'World War II',
    description: 'How well do you know about World War II?',
    category: 'History',
    difficulty: 'Hard',
    thumbnail:
      'https://images.unsplash.com/photo-1461360228754-6e81c478b882?w=800&h=400&fit=crop',
    questions: [
      {
        question: 'In what year did World War II begin?',
        options: ['1935', '1937', '1939', '1941'],
        correctAnswer: 2,
        marks: 1,
      },
      {
        question: 'Which country was the first to be invaded by Germany?',
        options: ['France', 'Poland', 'Czechoslovakia', 'Austria'],
        correctAnswer: 1,
        marks: 1,
      },
      {
        question: 'What was the code name for the Allied invasion of Normandy?',
        options: ['Operation Barbarossa', 'Operation Overlord', 'Operation Market Garden', 'Operation Torch'],
        correctAnswer: 1,
        marks: 1,
      },
      {
        question: 'Which two cities were targeted by atomic bombs?',
        options: ['Tokyo and Osaka', 'Hiroshima and Nagasaki', 'Kyoto and Kobe', 'Osaka and Hiroshima'],
        correctAnswer: 1,
        marks: 1,
      },
      {
        question: 'Who was the British Prime Minister during most of WWII?',
        options: ['Neville Chamberlain', 'Clement Attlee', 'Winston Churchill', 'Anthony Eden'],
        correctAnswer: 2,
        marks: 1,
      },
    ],
    isPublished: true,
  },
  {
    title: 'World Capitals',
    description: 'Test your knowledge of country capitals around the world',
    category: 'Geography',
    difficulty: 'Easy',
    thumbnail:
      'https://cdn.firstcry.com/education/2022/11/30100511/Countries-And-Their-Capitals-For-Kids.jpg',
    questions: [
      {
        question: 'What is the capital of Australia?',
        options: ['Sydney', 'Melbourne', 'Canberra', 'Brisbane'],
        correctAnswer: 2,
        marks: 1,
      },
      {
        question: 'What is the capital of Japan?',
        options: ['Osaka', 'Kyoto', 'Tokyo', 'Yokohama'],
        correctAnswer: 2,
        marks: 1,
      },
      {
        question: 'What is the capital of Brazil?',
        options: ['Rio de Janeiro', 'São Paulo', 'Brasília', 'Salvador'],
        correctAnswer: 2,
        marks: 1,
      },
      {
        question: 'What is the capital of Canada?',
        options: ['Toronto', 'Vancouver', 'Montreal', 'Ottawa'],
        correctAnswer: 3,
        marks: 1,
      },
      {
        question: 'What is the capital of Egypt?',
        options: ['Alexandria', 'Cairo', 'Luxor', 'Giza'],
        correctAnswer: 1,
        marks: 1,
      },
    ],
    isPublished: true,
  },
  {
    title: 'Web Development Basics',
    description: 'Questions about HTML, CSS, and JavaScript fundamentals',
    category: 'Technology',
    difficulty: 'Medium',
    thumbnail:
      'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=400&fit=crop',
    questions: [
      {
        question: 'What does HTML stand for?',
        options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language', 'Hyperlink Text Mode Language'],
        correctAnswer: 0,
        marks: 1,
      },
      {
        question: 'Which CSS property controls text size?',
        options: ['text-size', 'font-style', 'font-size', 'text-style'],
        correctAnswer: 2,
        marks: 1,
      },
      {
        question: 'Which JavaScript method is used to select an element by ID?',
        options: ['getElement()', 'getElementById()', 'querySelector()', 'findElement()'],
        correctAnswer: 1,
        marks: 1,
      },
      {
        question: 'What does CSS stand for?',
        options: ['Cascading Style Sheets', 'Computer Style Sheets', 'Creative Style Sheets', 'Colorful Style Sheets'],
        correctAnswer: 0,
        marks: 1,
      },
      {
        question: 'Which HTML attribute is used to define inline styles?',
        options: ['class', 'styles', 'style', 'font'],
        correctAnswer: 2,
        marks: 1,
      },
    ],
    isPublished: true,
  },
  {
    title: 'Classic Literature',
    description: 'How well do you know classic literary works?',
    category: 'Literature',
    difficulty: 'Medium',
    thumbnail:
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&h=400&fit=crop',
    questions: [
      {
        question: "Who wrote 'Romeo and Juliet'?",
        options: ['Charles Dickens', 'William Shakespeare', 'Jane Austen', 'Mark Twain'],
        correctAnswer: 1,
        marks: 1,
      },
      {
        question: "In '1984', who is the author?",
        options: ['Aldous Huxley', 'George Orwell', 'Ray Bradbury', 'H.G. Wells'],
        correctAnswer: 1,
        marks: 1,
      },
      {
        question: "Who wrote 'Pride and Prejudice'?",
        options: ['Emily Brontë', 'Charlotte Brontë', 'Jane Austen', 'Mary Shelley'],
        correctAnswer: 2,
        marks: 1,
      },
      {
        question: "What is the first book of the Harry Potter series?",
        options: ['Chamber of Secrets', 'Prisoner of Azkaban', 'Philosopher\'s Stone', 'Goblet of Fire'],
        correctAnswer: 2,
        marks: 1,
      },
      {
        question: "Who wrote 'The Great Gatsby'?",
        options: ['Ernest Hemingway', 'F. Scott Fitzgerald', 'John Steinbeck', 'William Faulkner'],
        correctAnswer: 1,
        marks: 1,
      },
    ],
    isPublished: true,
  },
  {
    title: 'Olympic Games History',
    description: 'Test your knowledge about the Olympic Games',
    category: 'Sports',
    difficulty: 'Easy',
    thumbnail:
      'https://eastside-online.org/wp-content/uploads/2021/07/slide-0.jpg',
    questions: [
      {
        question: 'Where were the first modern Olympics held?',
        options: ['Athens', 'Paris', 'London', 'Rome'],
        correctAnswer: 0,
        marks: 1,
      },
      {
        question: 'How often are the Summer Olympics held?',
        options: ['Every 2 years', 'Every 3 years', 'Every 4 years', 'Every 5 years'],
        correctAnswer: 2,
        marks: 1,
      },
      {
        question: 'Which country has won the most Olympic gold medals?',
        options: ['Russia', 'China', 'United States', 'Great Britain'],
        correctAnswer: 2,
        marks: 1,
      },
      {
        question: 'What are the five Olympic rings said to represent?',
        options: ['Five continents', 'Five oceans', 'Five virtues', 'Five founding countries'],
        correctAnswer: 0,
        marks: 1,
      },
      {
        question: 'In which sport would you perform a slam dunk?',
        options: ['Volleyball', 'Basketball', 'Tennis', 'Football'],
        correctAnswer: 1,
        marks: 1,
      },
    ],
    isPublished: true,
  },
  {
    title: 'Movie Trivia',
    description: 'How well do you know your movies?',
    category: 'Entertainment',
    difficulty: 'Hard',
    thumbnail:
      'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&h=400&fit=crop',
    questions: [
      {
        question: "Which film won the first Academy Award for Best Picture?",
        options: ['Sunrise', 'Wings', 'The Jazz Singer', 'Metropolis'],
        correctAnswer: 1,
        marks: 1,
      },
      {
        question: "Who directed 'Jurassic Park'?",
        options: ['James Cameron', 'Steven Spielberg', 'George Lucas', 'Ridley Scott'],
        correctAnswer: 1,
        marks: 1,
      },
      {
        question: "What year was the first 'Star Wars' film released?",
        options: ['1975', '1977', '1979', '1980'],
        correctAnswer: 1,
        marks: 1,
      },
      {
        question: "Which actor played the Joker in 'The Dark Knight'?",
        options: ['Jack Nicholson', 'Jared Leto', 'Heath Ledger', 'Joaquin Phoenix'],
        correctAnswer: 2,
        marks: 1,
      },
      {
        question: "What is the highest-grossing film of all time (adjusted for inflation)?",
        options: ['Avatar', 'Titanic', 'Gone with the Wind', 'Star Wars: A New Hope'],
        correctAnswer: 2,
        marks: 1,
      },
    ],
    isPublished: true,
  },
];

const seed = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('MongoDB Connected for seeding');

    console.log('Dropping existing data...');
    await User.deleteMany({});
    await Quiz.deleteMany({});
    await Result.deleteMany({});
    console.log('Existing data dropped');

    console.log('Creating admin user...');
    const admin = await User.create({
      name: 'Admin',
      email: 'admin@admin.com',
      password: 'password123',
      role: 'admin',
      avatar:
        'https://ui-avatars.com/api/?name=Admin&background=random&color=fff&size=128',
    });

    console.log('Creating regular users...');
    const user1 = await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
      avatar:
        'https://ui-avatars.com/api/?name=John+Doe&background=random&color=fff&size=128',
    });

    const user2 = await User.create({
      name: 'Jane Smith',
      email: 'jane@example.com',
      password: 'password123',
      avatar:
        'https://ui-avatars.com/api/?name=Jane+Smith&background=random&color=fff&size=128',
    });

    const user3 = await User.create({
      name: 'Bob Wilson',
      email: 'bob@example.com',
      password: 'password123',
      avatar:
        'https://ui-avatars.com/api/?name=Bob+Wilson&background=random&color=fff&size=128',
    });

    console.log('Users created');

    const users = [admin, user1, user2, user3];

    console.log('Creating sample quizzes...');
    const quizzes = [];
    for (let i = 0; i < sampleQuizzes.length; i++) {
      const creator = users[i % users.length];
      const quiz = await Quiz.create({
        ...sampleQuizzes[i],
        createdBy: creator._id,
      });
      quizzes.push(quiz);
    }
    console.log(`${quizzes.length} quizzes created`);

    console.log('Creating sample results...');
    const allUsers = [user1, user2, user3];
    for (const quiz of quizzes) {
      for (const user of allUsers) {
        const totalQuestions = quiz.questions.length;
        const correctCount = Math.floor(Math.random() * totalQuestions) + 1;
        const answers = [];
        let correctAnswers = 0;
        let wrongAnswers = 0;

        for (let i = 0; i < totalQuestions; i++) {
          if (i < correctCount) {
            answers.push({
              questionIndex: i,
              selectedAnswer: quiz.questions[i].correctAnswer,
              isCorrect: true,
            });
            correctAnswers++;
          } else {
            const wrongIdx =
              (quiz.questions[i].correctAnswer + 1) % 4;
            answers.push({
              questionIndex: i,
              selectedAnswer: wrongIdx,
              isCorrect: false,
            });
            wrongAnswers++;
          }
        }

        const skippedQuestions = 0;
        const score = correctAnswers;
        const maxScore = totalQuestions;
        const percentage = Math.round((score / maxScore) * 100);
        const timeTaken = Math.floor(Math.random() * 300) + 60;

        const result = await Result.create({
          user: user._id,
          quiz: quiz._id,
          answers,
          score,
          percentage,
          correctAnswers,
          wrongAnswers,
          skippedQuestions,
          timeTaken,
        });
      }
    }
    console.log('Sample results created');

    console.log('\nSeeding completed successfully!');
    console.log('\nSample accounts:');
    console.log('  Admin: admin@admin.com / password123');
    console.log('  User 1: john@example.com / password123');
    console.log('  User 2: jane@example.com / password123');
    console.log('  User 3: bob@example.com / password123');

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seed();
