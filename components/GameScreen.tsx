import React, { useState, useEffect } from 'react';
import { Question, GameMode, Attempt, AgeGroup } from '../types';

interface Props {
  questions: Question[];
  mode: GameMode;
  ageGroup: AgeGroup;
  onFinish: (score: number, correctCount: number, topic: string, attempts: Attempt[]) => void;
  onExit: () => void;
  onConfetti: () => void;
  playSound: (type: 'correct' | 'wrong' | 'win') => void;
}

const GameScreen: React.FC<Props> = ({ questions, mode, ageGroup, onFinish, onExit, onConfetti, playSound }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [timer, setTimer] = useState(mode === GameMode.CHALLENGE ? 30 : 0);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [shake, setShake] = useState(false);
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [streak, setStreak] = useState(0);

  const currentQuestion = questions[currentIndex];
  
  // Determine if we should show Kid UI (Large images/grids)
  const isKidMode = ageGroup === '2-3' || ageGroup === '4-5';

  useEffect(() => {
    let interval: number;
    if (mode === GameMode.CHALLENGE && timer > 0 && selectedAnswer === null) {
      interval = window.setInterval(() => {
        setTimer((t) => t - 1);
      }, 1000);
    } else if (mode === GameMode.CHALLENGE && timer === 0 && selectedAnswer === null) {
      handleAnswerTimeOut();
    }
    return () => clearInterval(interval);
  }, [timer, mode, selectedAnswer]);

  const handleAnswerTimeOut = () => {
    handleAnswer('', true); // Treat as wrong due to timeout
  };

  const handleAnswer = (option: string, isTimeout = false) => {
    if (selectedAnswer !== null && !isTimeout) return; // Prevent double click

    setSelectedAnswer(option);
    const correct = option === currentQuestion.correctAnswer;
    setIsCorrect(correct);

    // Record attempt
    setAttempts(prev => [...prev, {
        questionId: currentQuestion.id,
        question: currentQuestion.question,
        userAnswer: option || '(Hết giờ)',
        correctAnswer: currentQuestion.correctAnswer,
        isCorrect: correct,
        timestamp: Date.now()
    }]);

    if (correct) {
      const points = mode === GameMode.CHALLENGE ? 10 : 5;
      setScore(s => s + points);
      setCorrectCount(c => c + 1);
      setStreak(s => {
          const newStreak = s + 1;
          if (newStreak > 0 && newStreak % 5 === 0) {
              onConfetti();
          }
          return newStreak;
      });
      playSound('correct');
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      setStreak(0);
      playSound('wrong');
    }
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsCorrect(null);
      if (mode === GameMode.CHALLENGE) setTimer(30);
    } else {
      onFinish(score, correctCount, currentQuestion.topic || 'General', attempts);
    }
  };

  if (!currentQuestion) return <div>Đang tải...</div>;

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-b from-sky-200 to-indigo-100 ${shake ? 'animate-shake' : ''}`}>
      {/* Header */}
      <div className="w-full max-w-2xl flex justify-between items-center mb-6">
        <button onClick={onExit} className="bg-red-400 hover:bg-red-500 text-white font-bold py-2 px-4 rounded-full shadow-lg">
          ✕ Thoát
        </button>
        
        {mode === GameMode.CHALLENGE && (
          <div className={`text-2xl font-black px-6 py-2 rounded-full ${timer < 10 ? 'bg-red-500 text-white animate-pulse' : 'bg-white text-slate-700'}`}>
            ⏱ {timer}s
          </div>
        )}
        
        <div className="bg-white px-6 py-2 rounded-full font-black text-blue-600 shadow-md">
           ⭐ {score}
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 max-w-2xl w-full text-center relative overflow-hidden border-b-8 border-slate-200">
        <div className="absolute top-0 left-0 w-full h-2 bg-slate-100">
           <div 
             className="h-full bg-green-500 transition-all duration-500" 
             style={{ width: `${((currentIndex + 1) / questions.length) * 100}%`}}
           />
        </div>
        
        <p className="text-gray-400 text-sm font-bold mt-2 uppercase tracking-wide">
          Câu hỏi {currentIndex + 1}/{questions.length} • {currentQuestion.topic}
        </p>

        {/* --- QUESTION VISUAL (Fix for Counting Questions) --- */}
        {currentQuestion.questionVisual && (
          <div className="my-4 p-4 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 animate-bounce-slow">
             <span className="text-7xl md:text-8xl tracking-widest drop-shadow-md select-none">
               {currentQuestion.questionVisual}
             </span>
          </div>
        )}
        {/* ---------------------------------------------------- */}

        <h2 className={`font-black text-slate-800 my-6 leading-tight ${isKidMode ? 'text-4xl' : 'text-3xl'}`}>
          {currentQuestion.question}
        </h2>

        {/* Options Grid */}
        <div className={`grid gap-4 ${isKidMode ? 'grid-cols-2' : 'grid-cols-1'}`}>
          {currentQuestion.options.map((option, idx) => {
             let btnClass = "bg-blue-50 hover:bg-blue-100 text-blue-900 border-blue-200";
             if (selectedAnswer) {
                if (option === currentQuestion.correctAnswer) {
                    btnClass = "bg-green-400 text-white border-green-600 ring-4 ring-green-200";
                } else if (option === selectedAnswer) {
                    btnClass = "bg-red-400 text-white border-red-600";
                } else {
                    btnClass = "opacity-40 bg-gray-100 text-gray-400";
                }
             }

             const visual = currentQuestion.optionVisuals?.[idx];

             return (
               <button
                key={idx}
                onClick={() => handleAnswer(option)}
                disabled={selectedAnswer !== null}
                className={`
                    w-full rounded-2xl font-bold border-b-4 transition-all transform active:scale-95 flex flex-col items-center justify-center
                    ${isKidMode ? 'p-4 h-40' : 'p-4 text-xl'}
                    ${btnClass}
                    ${/* Layout fix for odd options to span full width */ 
                      isKidMode && idx === currentQuestion.options.length - 1 && currentQuestion.options.length % 2 !== 0 ? 'col-span-2' : ''}
                `}
              >
                {/* Visual rendering for kids */}
                {visual && (
                    <span className="text-6xl mb-2 drop-shadow-sm">{visual}</span>
                )}
                <span className={`${isKidMode ? 'text-lg' : ''}`}>{option}</span>
              </button>
             );
          })}
        </div>

        {/* Feedback Area */}
        {selectedAnswer && (
          <div className="mt-8 animate-fade-in-up">
            <p className={`text-2xl font-black mb-4 ${isCorrect ? 'text-green-500' : 'text-red-500'}`}>
              {isCorrect ? '🎉 Hoan hô! Chính xác!' : '😅 Ôi sai rồi!'}
            </p>
            <button 
              onClick={nextQuestion}
              className="bg-slate-800 text-white px-8 py-3 rounded-xl font-bold text-lg hover:bg-slate-900 shadow-lg w-full md:w-auto"
            >
              {currentIndex < questions.length - 1 ? 'Câu tiếp theo ➜' : 'Xem kết quả 🏁'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default GameScreen;