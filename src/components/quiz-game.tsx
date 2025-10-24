import React, { useState } from 'react';

interface Question {
  question: string;
  options: string[];
  correct: number;
}

const questions: Question[] = [
  {
    question: "Framework nào được sử dụng để tạo portfolio này?",
    options: ["Vue.js", "React", "Angular", "Svelte"],
    correct: 1
  },
  {
    question: "Thư viện 3D nào được sử dụng?",
    options: ["Babylon.js", "Three.js", "A-Frame", "PlayCanvas"],
    correct: 1
  },
  {
    question: "Ngôn ngữ lập trình chính là gì?",
    options: ["JavaScript", "TypeScript", "Python", "Java"],
    correct: 1
  },
  {
    question: "Framework CSS nào được sử dụng?",
    options: ["Bootstrap", "Tailwind CSS", "Material-UI", "Bulma"],
    correct: 1
  }
];

const QuizGame: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleAnswer = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    if (answerIndex === questions[currentQuestion].correct) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setShowResult(false);
    setIsOpen(false);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-full shadow-lg transition-all duration-300 flex items-center gap-2"
        title="Chơi quiz về developer"
      >
        <span>🧠</span>
        <span className="hidden sm:inline">Quiz</span>
      </button>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-gray-800 rounded-2xl p-6 max-w-md w-full max-h-[80vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-white">Quiz về Developer</h3>
          <button
            onClick={() => setIsOpen(false)}
            className="text-gray-400 hover:text-white text-2xl"
          >
            ×
          </button>
        </div>

        {!showResult ? (
          <>
            <div className="mb-4">
              <div className="text-sm text-gray-400 mb-2">
                Câu {currentQuestion + 1} / {questions.length}
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div
                  className="bg-purple-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                ></div>
              </div>
            </div>

            <h4 className="text-lg font-semibold text-white mb-4">
              {questions[currentQuestion].question}
            </h4>

            <div className="space-y-2 mb-6">
              {questions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={selectedAnswer !== null}
                  className={`w-full p-3 rounded-lg text-left transition-all duration-200 ${
                    selectedAnswer === index
                      ? index === questions[currentQuestion].correct
                        ? 'bg-green-600 text-white'
                        : 'bg-red-600 text-white'
                      : selectedAnswer !== null && index === questions[currentQuestion].correct
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-700 hover:bg-gray-600 text-white'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>

            {selectedAnswer !== null && (
              <button
                onClick={nextQuestion}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-lg transition-colors"
              >
                {currentQuestion < questions.length - 1 ? 'Câu tiếp theo' : 'Xem kết quả'}
              </button>
            )}
          </>
        ) : (
          <div className="text-center">
            <div className="text-6xl mb-4">
              {score === questions.length ? '🎉' : score >= questions.length / 2 ? '👍' : '😅'}
            </div>
            <h4 className="text-2xl font-bold text-white mb-2">
              Điểm số: {score}/{questions.length}
            </h4>
            <p className="text-gray-300 mb-6">
              {score === questions.length
                ? 'Xuất sắc! Bạn biết rất nhiều về web development!'
                : score >= questions.length / 2
                ? 'Tốt lắm! Bạn có kiến thức cơ bản về web development!'
                : 'Không sao, hãy tiếp tục học hỏi!'}
            </p>
            <button
              onClick={resetQuiz}
              className="bg-purple-600 hover:bg-purple-700 text-white py-2 px-6 rounded-lg transition-colors"
            >
              Chơi lại
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizGame;

