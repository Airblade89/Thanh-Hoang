
import React, { useState, useEffect, useCallback, useRef } from 'react';
import AgeSelectionScreen from './components/AgeSelectionScreen';
import NameInputScreen from './components/NameInputScreen';
import HomeScreen from './components/HomeScreen';
import GameScreen from './components/GameScreen';
import SettingsScreen from './components/SettingsScreen';
import DashboardScreen from './components/DashboardScreen';
import { AgeGroup, Screen, UserStats, AppSettings, Question, GameMode, Attempt } from './types';
import { fetchQuestions } from './services/geminiService';
import { playSynthSound, playCustomAudio } from './utils/audio';

const DEFAULT_STATS: UserStats = {
  userName: '',
  totalQuestions: 0,
  correctAnswers: 0,
  points: 0,
  currentStreak: 0,
  bestStreak: 0,
  badges: [],
  topicStats: {},
  recentAttempts: []
};

const DEFAULT_SETTINGS: AppSettings = {
  apiKey: '',
  useAI: true, // Default to AI enabled
  soundEnabled: true,
  sfxEnabled: true,
  customAudio: {}
};

const App: React.FC = () => {
  const [screen, setScreen] = useState<Screen>('NAME_INPUT');
  const [ageGroup, setAgeGroup] = useState<AgeGroup | null>(null);
  const [stats, setStats] = useState<UserStats>(DEFAULT_STATS);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  
  // Game Session State
  const [gameQuestions, setGameQuestions] = useState<Question[]>([]);
  const [currentGameMode, setCurrentGameMode] = useState<GameMode>(GameMode.STANDARD);
  const [customQuestions, setCustomQuestions] = useState<Question[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  
  // Background Audio Ref
  const bgAudioRef = useRef<HTMLAudioElement | null>(null);

  // Load persistence
  useEffect(() => {
    const savedStatsStr = localStorage.getItem('userStats');
    const savedAge = localStorage.getItem('ageGroup') as AgeGroup;
    const savedSettings = localStorage.getItem('appSettings');

    let loadedStats = DEFAULT_STATS;

    if (savedStatsStr) {
        loadedStats = JSON.parse(savedStatsStr);
        setStats(loadedStats);
    }
    
    if (savedSettings) {
        setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(savedSettings) });
    }

    // Determine initial screen
    if (!loadedStats.userName) {
        setScreen('NAME_INPUT');
    } else if (savedAge) {
        setAgeGroup(savedAge);
        setScreen('HOME');
    } else {
        setScreen('AGE_SELECT');
    }
  }, []);

  // Save persistence
  useEffect(() => {
    if (ageGroup) localStorage.setItem('ageGroup', ageGroup);
    localStorage.setItem('userStats', JSON.stringify(stats));
    localStorage.setItem('appSettings', JSON.stringify(settings));
  }, [ageGroup, stats, settings]);

  // Handle Background Music
  useEffect(() => {
    if (settings.soundEnabled && settings.customAudio.background && (screen === 'HOME' || screen === 'GAME')) {
        if (!bgAudioRef.current) {
            bgAudioRef.current = new Audio(settings.customAudio.background);
            bgAudioRef.current.loop = true;
            bgAudioRef.current.volume = 0.3;
        }
        if (bgAudioRef.current.src !== settings.customAudio.background) {
            bgAudioRef.current.src = settings.customAudio.background;
        }
        bgAudioRef.current.play().catch(e => console.log("Auto-play prevented"));
    } else {
        if (bgAudioRef.current) {
            bgAudioRef.current.pause();
        }
    }
    return () => {
        if (bgAudioRef.current && !settings.soundEnabled) bgAudioRef.current.pause();
    }
  }, [settings.soundEnabled, settings.customAudio.background, screen]);


  // Audio Effects
  const playSound = useCallback((type: 'correct' | 'wrong' | 'win') => {
    if (!settings.sfxEnabled) return;

    if (type === 'correct' && settings.customAudio.correct) {
        playCustomAudio(settings.customAudio.correct);
    } else if (type === 'wrong' && settings.customAudio.wrong) {
        playCustomAudio(settings.customAudio.wrong);
    } else {
        playSynthSound(type);
    }
  }, [settings.sfxEnabled, settings.customAudio]);

  const handleNameSubmit = (name: string) => {
      setStats(prev => ({ ...prev, userName: name }));
      setScreen('AGE_SELECT');
  };

  const handleAgeSelect = (age: AgeGroup) => {
    setAgeGroup(age);
    setScreen('HOME');
  };

  const handleChangeAge = () => {
    setAgeGroup(null);
    localStorage.removeItem('ageGroup');
    setScreen('AGE_SELECT');
  }

  const handleStartGame = async (topic: string, mode: GameMode, gameType: string) => {
    setIsLoading(true);
    setCurrentGameMode(mode);
    
    // Check if we have custom questions for this topic
    const relevantCustomQs = customQuestions.filter(q => q.topic === topic || topic === 'Tổng hợp');
    
    let questions: Question[] = [];

    if (relevantCustomQs.length > 0 && Math.random() > 0.5) {
       // 50% chance to mix in custom questions if available
       questions = relevantCustomQs.slice(0, 5);
    } else {
       // Fetch from Gemini or Fallback based on useAI
       const history = (stats.recentAttempts || []).slice(-20).map(a => a.question);
       questions = await fetchQuestions(
           settings.apiKey, 
           ageGroup!, 
           topic, 
           gameType, 
           history,
           settings.useAI
       );
    }

    setGameQuestions(questions);
    setScreen('GAME');
    setIsLoading(false);
  };

  const createConfetti = () => {
    for(let i=0; i<30; i++) {
      const div = document.createElement('div');
      div.className = 'confetti';
      div.style.left = Math.random() * 100 + 'vw';
      div.style.backgroundColor = ['#f00', '#0f0', '#00f', '#ff0'][Math.floor(Math.random()*4)];
      div.style.animationDuration = (Math.random() * 2 + 2) + 's';
      document.body.appendChild(div);
      setTimeout(() => div.remove(), 4000);
    }
  };

  const handleGameFinish = (sessionScore: number, correctCount: number, topic: string, attempts: Attempt[]) => {
    playSound('win');
    
    // Update Stats
    setStats(prev => {
      const newTotal = prev.totalQuestions + gameQuestions.length;
      const newCorrect = prev.correctAnswers + correctCount;
      const newPoints = prev.points + sessionScore;
      
      // Calculate Streak
      const newStreak = correctCount === gameQuestions.length ? prev.currentStreak + correctCount : 0;
      const bestStreak = Math.max(prev.bestStreak, newStreak);
      
      // Badges
      const newBadges = [...prev.badges];
      if (newPoints >= 100 && !newBadges.includes('Trạng Nguyên Nhí')) newBadges.push('Trạng Nguyên Nhí');
      if (bestStreak >= 10 && !newBadges.includes('Thần Đồng')) newBadges.push('Thần Đồng');

      // Topic Stats
      const currentTopicStats = prev.topicStats[topic] || { total: 0, correct: 0 };
      const newTopicStats = {
        ...prev.topicStats,
        [topic]: {
          total: currentTopicStats.total + gameQuestions.length,
          correct: currentTopicStats.correct + correctCount
        }
      };

      // Merge attempts (keep last 50)
      const newHistory = [...attempts, ...(prev.recentAttempts || [])].slice(0, 50);

      return {
        ...prev,
        totalQuestions: newTotal,
        correctAnswers: newCorrect,
        points: newPoints,
        currentStreak: newStreak,
        bestStreak,
        badges: newBadges,
        topicStats: newTopicStats,
        recentAttempts: newHistory
      };
    });

    // Trigger Confetti if perfect score
    if (correctCount === gameQuestions.length) {
       createConfetti();
    }

    setScreen('HOME');
  };

  return (
    <>
      {isLoading && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-2xl flex flex-col items-center animate-bounce">
            <span className="text-4xl mb-2">🤖</span>
            <p className="font-bold text-slate-700">
                {settings.useAI ? 'Đang nhờ AI tạo câu hỏi...' : 'Đang chuẩn bị câu hỏi...'}
            </p>
          </div>
        </div>
      )}

      {screen === 'NAME_INPUT' && <NameInputScreen onSubmit={handleNameSubmit} />}

      {screen === 'AGE_SELECT' && <AgeSelectionScreen onSelect={handleAgeSelect} />}
      
      {screen === 'HOME' && ageGroup && (
        <HomeScreen 
          ageGroup={ageGroup}
          stats={stats}
          onStartGame={handleStartGame}
          onOpenSettings={() => setScreen('SETTINGS')}
          onChangeAge={handleChangeAge}
        />
      )}

      {screen === 'GAME' && ageGroup && (
        <GameScreen 
          questions={gameQuestions}
          mode={currentGameMode}
          ageGroup={ageGroup}
          onFinish={handleGameFinish}
          onExit={() => setScreen('HOME')}
          onConfetti={createConfetti}
          playSound={playSound}
        />
      )}

      {screen === 'SETTINGS' && (
        <SettingsScreen 
          settings={settings}
          userName={stats.userName}
          onUpdateSettings={setSettings}
          onUpdateName={(name) => setStats(prev => ({...prev, userName: name}))}
          onUploadCustomQuestions={(qs) => setCustomQuestions(prev => [...prev, ...qs])}
          onBack={() => setScreen('HOME')}
          onGoToDashboard={() => setScreen('DASHBOARD')}
        />
      )}

      {screen === 'DASHBOARD' && (
        <DashboardScreen 
          stats={stats}
          onBack={() => setScreen('SETTINGS')}
        />
      )}
    </>
  );
};

export default App;
