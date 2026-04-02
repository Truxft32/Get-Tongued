require("dotenv").config();
const connectDB = require("./config/db");

const Lesson = require("./models/Lesson");
const Word = require("./models/Word");
const Quiz = require("./models/Quiz");
const Favorite = require("./models/Favorite");
const Comment = require("./models/Comment");
const Progress = require("./models/Progress");

const seedData = async () => {
  try {
    await connectDB();

    await Favorite.deleteMany();
    await Comment.deleteMany();
    await Progress.deleteMany();
    await Quiz.deleteMany();
    await Word.deleteMany();
    await Lesson.deleteMany();

    const lessons = await Lesson.insertMany([
      {
        title: "Greetings",
        description: "Основные приветствия и простые фразы",
        content: "Hello, Hi, Good morning, Good evening, How are you?",
        language: "English",
        level: "A1",
        category: "basic",
        order: 1
      },
      {
        title: "Daily Words",
        description: "Повседневные слова для начинающих",
        content: "Yes, No, Please, Thank you, Sorry",
        language: "English",
        level: "A1",
        category: "basic",
        order: 2
      },
      {
        title: "Begrüßungen",
        description: "Базовые приветствия на немецком",
        content: "Hallo, Guten Morgen, Guten Abend, Wie geht's?",
        language: "German",
        level: "A1",
        category: "basic",
        order: 1
      },
      {
        title: "Alltagswörter",
        description: "Повседневные слова на немецком",
        content: "Ja, Nein, Bitte, Danke, Entschuldigung",
        language: "German",
        level: "A1",
        category: "basic",
        order: 2
      },
      {
        title: "Saludos",
        description: "Основные приветствия на испанском",
        content: "Hola, Buenos días, Buenas tardes, ¿Cómo estás?",
        language: "Spanish",
        level: "A1",
        category: "basic",
        order: 1
      },
      {
        title: "Palabras básicas",
        description: "Базовые повседневные слова на испанском",
        content: "Sí, No, Por favor, Gracias, Perdón",
        language: "Spanish",
        level: "A1",
        category: "basic",
        order: 2
      }
    ]);

    const map = {};
    lessons.forEach((lesson) => {
      map[`${lesson.language}-${lesson.order}`] = lesson._id;
    });

    await Word.insertMany([
      { lessonId: map["English-1"], word: "Hello", translation: "Привет", transcription: "[həˈləʊ]", example: "Hello, how are you?" },
      { lessonId: map["English-1"], word: "Good morning", translation: "Доброе утро", transcription: "[ɡʊd ˈmɔːnɪŋ]", example: "Good morning, teacher!" },
      { lessonId: map["English-1"], word: "How are you?", translation: "Как дела?", transcription: "[haʊ ɑː juː]", example: "Hi! How are you?" },

      { lessonId: map["English-2"], word: "Please", translation: "Пожалуйста", transcription: "[pliːz]", example: "Please, help me." },
      { lessonId: map["English-2"], word: "Thank you", translation: "Спасибо", transcription: "[θæŋk juː]", example: "Thank you for your help." },
      { lessonId: map["English-2"], word: "Sorry", translation: "Извини", transcription: "[ˈsɒri]", example: "Sorry, I am late." },

      { lessonId: map["German-1"], word: "Hallo", translation: "Привет", transcription: "[haˈloː]", example: "Hallo! Wie geht's?" },
      { lessonId: map["German-1"], word: "Guten Morgen", translation: "Доброе утро", transcription: "[ˌɡuːtn̩ ˈmɔʁɡn̩]", example: "Guten Morgen, Anna!" },
      { lessonId: map["German-1"], word: "Wie geht's?", translation: "Как дела?", transcription: "[viː ɡeːts]", example: "Hallo, wie geht's?" },

      { lessonId: map["German-2"], word: "Bitte", translation: "Пожалуйста", transcription: "[ˈbɪtə]", example: "Bitte, komm herein." },
      { lessonId: map["German-2"], word: "Danke", translation: "Спасибо", transcription: "[ˈdaŋkə]", example: "Danke für deine Hilfe." },
      { lessonId: map["German-2"], word: "Entschuldigung", translation: "Извините", transcription: "[ɛntˈʃʊldɪɡʊŋ]", example: "Entschuldigung, wo ist der Bahnhof?" },

      { lessonId: map["Spanish-1"], word: "Hola", translation: "Привет", transcription: "[ˈola]", example: "Hola, ¿cómo estás?" },
      { lessonId: map["Spanish-1"], word: "Buenos días", translation: "Доброе утро", transcription: "[ˈbwenoz ˈdi.as]", example: "Buenos días, profesora." },
      { lessonId: map["Spanish-1"], word: "¿Cómo estás?", translation: "Как дела?", transcription: "[ˈkomo esˈtas]", example: "Hola, ¿cómo estás hoy?" },

      { lessonId: map["Spanish-2"], word: "Por favor", translation: "Пожалуйста", transcription: "[poɾ faˈβoɾ]", example: "Por favor, abre la puerta." },
      { lessonId: map["Spanish-2"], word: "Gracias", translation: "Спасибо", transcription: "[ˈɡɾasjas]", example: "Gracias por todo." },
      { lessonId: map["Spanish-2"], word: "Perdón", translation: "Извини", transcription: "[peɾˈðon]", example: "Perdón, llegué tarde." }
    ]);

    await Quiz.insertMany([
      { lessonId: map["English-1"], question: "Что значит 'Hello'?", options: ["Пока", "Привет", "Спасибо", "Добрый вечер"], correctAnswer: "Привет" },
      { lessonId: map["English-1"], question: "Как сказать 'Доброе утро'?", options: ["Good evening", "Hello", "Good morning", "Sorry"], correctAnswer: "Good morning" },
      { lessonId: map["English-2"], question: "Что значит 'Thank you'?", options: ["Извини", "Пожалуйста", "Спасибо", "Да"], correctAnswer: "Спасибо" },

      { lessonId: map["German-1"], question: "Что значит 'Hallo'?", options: ["Спасибо", "Привет", "Пожалуйста", "Пока"], correctAnswer: "Привет" },
      { lessonId: map["German-1"], question: "Как сказать 'Доброе утро' по-немецки?", options: ["Guten Abend", "Guten Morgen", "Bitte", "Danke"], correctAnswer: "Guten Morgen" },
      { lessonId: map["German-2"], question: "Что значит 'Danke'?", options: ["Спасибо", "Извините", "Пожалуйста", "Нет"], correctAnswer: "Спасибо" },

      { lessonId: map["Spanish-1"], question: "Что значит 'Hola'?", options: ["Привет", "Спасибо", "Пожалуйста", "Доброе утро"], correctAnswer: "Привет" },
      { lessonId: map["Spanish-1"], question: "Как сказать 'Доброе утро' по-испански?", options: ["Buenas noches", "Hola", "Buenos días", "Gracias"], correctAnswer: "Buenos días" },
      { lessonId: map["Spanish-2"], question: "Что значит 'Gracias'?", options: ["Привет", "Спасибо", "Пожалуйста", "Извините"], correctAnswer: "Спасибо" }
    ]);

    console.log("Seed completed successfully");
    process.exit();
  } catch (error) {
    console.error("Seed error:", error.message);
    process.exit(1);
  }
};

seedData();
