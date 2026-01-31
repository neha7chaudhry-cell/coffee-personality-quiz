"use client";

import { useState } from "react";
import Image from "next/image";

type Personality = "adventurer" | "classic" | "cozy" | "mindful";

interface Answer {
  text: string;
  icon: string;
  personality: Personality;
}

interface Question {
  question: string;
  answers: Answer[];
}

const questions: Question[] = [
  {
    question: "It's Saturday morning. What's your ideal way to start the day?",
    answers: [
      { text: "Exploring a new neighborhood cafe", icon: "🗺️", personality: "adventurer" },
      { text: "My tried-and-true morning routine", icon: "☀️", personality: "classic" },
      { text: "Slow morning with a book", icon: "📚", personality: "cozy" },
      { text: "Meditation and mindful moments", icon: "🧘", personality: "mindful" },
    ],
  },
  {
    question: "You're meeting a friend for coffee. You suggest...",
    answers: [
      { text: "That place with the unique drinks I found", icon: "✨", personality: "adventurer" },
      { text: "Our regular spot—they know our order", icon: "🏠", personality: "classic" },
      { text: "Somewhere with comfy couches", icon: "🛋️", personality: "cozy" },
      { text: "A quiet café where we can really talk", icon: "💬", personality: "mindful" },
    ],
  },
  {
    question: "What draws you to a coffee shop?",
    answers: [
      { text: "Unique flavor combinations", icon: "🎨", personality: "adventurer" },
      { text: "Consistently great quality", icon: "⭐", personality: "classic" },
      { text: "Warm, inviting atmosphere", icon: "🕯️", personality: "cozy" },
      { text: "A peaceful place to think", icon: "🌿", personality: "mindful" },
    ],
  },
  {
    question: "Pick a word that describes your ideal coffee moment:",
    answers: [
      { text: "Discovery", icon: "🔍", personality: "adventurer" },
      { text: "Reliable", icon: "🎯", personality: "classic" },
      { text: "Comfort", icon: "🤗", personality: "cozy" },
      { text: "Peaceful", icon: "☮️", personality: "mindful" },
    ],
  },
];

const personalities: Record<Personality, { title: string; coffee: string; tagline: string; image: string }> = {
  adventurer: {
    title: "The Adventurer",
    coffee: "Single-Origin Espresso",
    tagline: "You're always seeking the next great discovery. Bold, curious, and never boring.",
    image: "/espresso.jpg",
  },
  classic: {
    title: "The Classic",
    coffee: "Perfect Black Coffee",
    tagline: "You appreciate the simple things done right. Timeless, dependable, and genuine.",
    image: "/black-coffee.jpg",
  },
  cozy: {
    title: "The Cozy Soul",
    coffee: "Oat Milk Latte",
    tagline: "You create warmth wherever you go. Nurturing, welcoming, and heartfelt.",
    image: "/oat-milk-latte.jpg",
  },
  mindful: {
    title: "The Mindful One",
    coffee: "Mocha",
    tagline: "You savor every moment. Thoughtful, present, and balanced.",
    image: "/mocha.jpg",
  },
};

export default function Home() {
  const [gameState, setGameState] = useState<"welcome" | "playing" | "results">("welcome");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<Record<Personality, number>>({
    adventurer: 0,
    classic: 0,
    cozy: 0,
    mindful: 0,
  });
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const handleStart = () => {
    setGameState("playing");
    setCurrentQuestion(0);
    setScores({ adventurer: 0, classic: 0, cozy: 0, mindful: 0 });
  };

  const handleAnswer = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNext = () => {
    if (selectedAnswer === null) return;

    const answer = questions[currentQuestion].answers[selectedAnswer];
    const newScores = { ...scores };
    newScores[answer.personality] += 1;
    setScores(newScores);
    setSelectedAnswer(null);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setGameState("results");
    }
  };

  const getResult = (): Personality => {
    const sortedPersonalities = Object.entries(scores).sort((a, b) => {
      if (b[1] !== a[1]) return b[1] - a[1];
      return a[0].localeCompare(b[0]);
    });
    return sortedPersonalities[0][0] as Personality;
  };

  if (gameState === "welcome") {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="card max-w-lg w-full text-center">
          <div className="text-6xl mb-6">☕</div>
          <h1 className="text-4xl font-bold mb-4" style={{ color: "var(--coffee-brown)" }}>
            Discover Your Coffee Personality
          </h1>
          <p className="text-lg mb-8 opacity-80">
            Answer 4 quick questions to find out which coffee matches your unique personality.
          </p>
          <button onClick={handleStart} className="btn-primary text-lg">
            Start the Quiz
          </button>
        </div>
      </div>
    );
  }

  if (gameState === "playing") {
    const question = questions[currentQuestion];
    const progress = ((currentQuestion + 1) / questions.length) * 100;

    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="card max-w-2xl w-full">
          <div className="mb-6">
            <div className="flex justify-between text-sm mb-2 opacity-70">
              <span>Question {currentQuestion + 1} of {questions.length}</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
          </div>

          <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--coffee-brown)" }}>
            {question.question}
          </h2>

          <div className="grid gap-4 mb-8">
            {question.answers.map((answer, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                className={`answer-option text-left flex items-center gap-4 ${
                  selectedAnswer === index ? "selected" : ""
                }`}
              >
                <span className="text-2xl">{answer.icon}</span>
                <span className="text-lg">{answer.text}</span>
              </button>
            ))}
          </div>

          <button
            onClick={handleNext}
            disabled={selectedAnswer === null}
            className={`btn-primary w-full text-lg ${
              selectedAnswer === null ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {currentQuestion < questions.length - 1 ? "Next Question" : "See My Results"}
          </button>
        </div>
      </div>
    );
  }

  const result = getResult();
  const personality = personalities[result];

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="card max-w-lg w-full text-center">
        <h2 className="text-xl mb-2 opacity-70">Your Coffee Personality is...</h2>
        <h1 className="text-4xl font-bold mb-6" style={{ color: "var(--coffee-brown)" }}>
          {personality.title}
        </h1>

        <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden shadow-lg">
          <Image
            src={personality.image}
            alt={personality.coffee}
            fill
            className="object-cover"
          />
        </div>

        <h3 className="text-2xl font-semibold mb-3" style={{ color: "var(--warm-orange)" }}>
          Your Perfect Brew: {personality.coffee}
        </h3>

        <p className="text-lg mb-8 opacity-80">
          {personality.tagline}
        </p>

        <button onClick={handleStart} className="btn-secondary">
          Retake Quiz
        </button>
      </div>
    </div>
  );
}
