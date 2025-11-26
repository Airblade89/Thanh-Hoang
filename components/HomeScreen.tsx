import React from 'react';
import { UserStats, AgeGroup, GameMode } from '../types';

interface Props {
  ageGroup: AgeGroup;
  stats: UserStats;
  onStartGame: (topic: string, mode: GameMode, gameType: string) => void;
  onOpenSettings: () => void;
  onChangeAge: () => void;
}

interface TopicDef {
  name: string;
  icon: string;
  color: string;
}

const TOPICS: Record<AgeGroup, TopicDef[]> = {
  '2-3': [
    { name: 'Động vật', icon: '🐶', color: 'bg-orange-100 text-orange-600' },
    { name: 'Màu sắc', icon: '🎨', color: 'bg-pink-100 text-pink-600' },
    { name: 'Số đếm (1-5)', icon: '1️⃣', color: 'bg-blue-100 text-blue-600' },
    { name: 'Gia đình', icon: '👨‍👩‍👧', color: 'bg-green-100 text-green-600' },
    { name: 'Hoa quả', icon: '🍎', color: 'bg-red-100 text-red-600' },
    { name: 'Hình khối', icon: '🔺', color: 'bg-yellow-100 text-yellow-600' },
    { name: 'Phương tiện', icon: '🚗', color: 'bg-purple-100 text-purple-600' },
    { name: 'Cơ thể bé', icon: '👂', color: 'bg-rose-100 text-rose-600' },
    { name: 'Tiếng kêu', icon: '📢', color: 'bg-cyan-100 text-cyan-600' },
    { name: 'Đồ chơi', icon: '🧸', color: 'bg-teal-100 text-teal-600' },
    { name: 'Rau củ', icon: '🥕', color: 'bg-lime-100 text-lime-600' },
    { name: 'Thiên nhiên', icon: '🌳', color: 'bg-emerald-100 text-emerald-600' },
  ],
  '4-5': [
    { name: 'Toán vui', icon: '➕', color: 'bg-blue-100 text-blue-600' },
    { name: 'Chữ cái', icon: '🅰️', color: 'bg-yellow-100 text-yellow-600' },
    { name: 'Giao thông', icon: '🚦', color: 'bg-gray-100 text-gray-600' },
    { name: 'Nghề nghiệp', icon: '👨‍⚕️', color: 'bg-indigo-100 text-indigo-600' },
    { name: 'Thế giới biển', icon: '🐳', color: 'bg-cyan-100 text-cyan-600' },
    { name: 'Cảm xúc', icon: '😊', color: 'bg-pink-100 text-pink-600' },
    { name: 'Thời tiết', icon: '⛅', color: 'bg-sky-100 text-sky-600' },
    { name: 'Côn trùng', icon: '🦋', color: 'bg-orange-100 text-orange-600' },
    { name: 'Đồ dùng', icon: '🎒', color: 'bg-violet-100 text-violet-600' },
    { name: 'Vệ sinh', icon: '🦷', color: 'bg-teal-100 text-teal-600' },
    { name: 'So sánh', icon: '⚖️', color: 'bg-emerald-100 text-emerald-600' },
    { name: 'An toàn', icon: '⛑️', color: 'bg-red-100 text-red-600' },
  ],
  '6-10': [
    { name: 'Khoa học', icon: '🔬', color: 'bg-purple-100 text-purple-600' },
    { name: 'Lịch sử VN', icon: '🇻🇳', color: 'bg-red-100 text-red-600' },
    { name: 'Địa lý', icon: '🌏', color: 'bg-blue-100 text-blue-600' },
    { name: 'Toán tư duy', icon: '📐', color: 'bg-indigo-100 text-indigo-600' },
    { name: 'Tiếng Anh', icon: '🇬🇧', color: 'bg-rose-100 text-rose-600' },
    { name: 'Thiên văn', icon: '🪐', color: 'bg-slate-100 text-slate-600' },
    { name: 'Sinh học', icon: '🧬', color: 'bg-green-100 text-green-600' },
    { name: 'Văn học', icon: '📚', color: 'bg-amber-100 text-amber-600' },
    { name: 'Âm nhạc', icon: '🎵', color: 'bg-pink-100 text-pink-600' },
    { name: 'Công nghệ', icon: '💻', color: 'bg-zinc-100 text-zinc-600' },
    { name: 'Kỹ năng sống', icon: '🤝', color: 'bg-orange-100 text-orange-600' },
    { name: 'Danh nhân', icon: '🗿', color: 'bg-stone-100 text-stone-600' },
  ],
};

const HomeScreen: React.FC<Props> = ({ ageGroup, stats, onStartGame, onOpenSettings, onChangeAge }) => {
  const currentTopics = TOPICS[ageGroup] || [];

  return (
    <div className="min-h-screen bg-indigo-50 p-6 flex flex-col max-w-5xl mx-auto">
      {/* Header */}
      <header className="flex justify-between items-center mb-8">
        <div onClick={onChangeAge} className="cursor-pointer group flex flex-col gap-1">
          <h1 className="text-2xl font-black text-indigo-900">
             Chào {stats.userName || 'Bé Yêu'}! 👋
          </h1>
          <span className="text-sm bg-indigo-200 text-indigo-800 px-3 py-1 rounded-full font-bold group-hover:bg-indigo-300 transition w-fit">
             {ageGroup} tuổi (Đổi)
          </span>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-white px-4 py-2 rounded-full shadow-sm border border-indigo-100">
             <span className="text-xl mr-2">⭐</span>
             <span className="font-bold text-indigo-900 text-lg">{stats.points}</span>
          </div>
          <button 
            onClick={onOpenSettings}
            className="p-3 bg-white rounded-full shadow-sm hover:shadow-md text-indigo-900 border border-indigo-100 transition"
          >
            ⚙️
          </button>
        </div>
      </header>

      {/* Main Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
         {/* Mini Games Section */}
         <div className="bg-gradient-to-br from-pink-500 to-rose-600 rounded-3xl p-6 text-white shadow-xl shadow-pink-200 transform hover:scale-[1.01] transition cursor-pointer relative overflow-hidden group"
             onClick={() => onStartGame('Tổng hợp', GameMode.CHALLENGE, 'quiz')}
         >
             <div className="absolute right-0 top-0 text-9xl opacity-10 group-hover:rotate-12 transition-transform">🔔</div>
             <h2 className="text-2xl font-black mb-2 flex items-center gap-2">🔔 Rung Chuông Vàng</h2>
             <p className="opacity-90 font-medium mb-4 text-sm">Thử thách 30 giây! X2 điểm thưởng.</p>
             <button className="bg-white text-rose-600 px-5 py-2 rounded-full font-bold text-sm hover:bg-rose-50 transition">Chơi ngay</button>
         </div>

         <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl p-6 text-white shadow-xl shadow-orange-200 transform hover:scale-[1.01] transition cursor-pointer relative overflow-hidden group"
             onClick={() => onStartGame('Đố vui', GameMode.STANDARD, 'riddle')}
         >
             <div className="absolute right-0 top-0 text-9xl opacity-10 group-hover:-rotate-12 transition-transform">🧩</div>
             <h2 className="text-2xl font-black mb-2 flex items-center gap-2">🧩 Câu Đố Vui</h2>
             <p className="opacity-90 font-medium mb-4 text-sm">Những câu đố dí dỏm giúp bé thông minh.</p>
             <button className="bg-white text-orange-600 px-5 py-2 rounded-full font-bold text-sm hover:bg-orange-50 transition">Chơi ngay</button>
         </div>
      </div>

      {/* Topics Grid */}
      <div className="flex items-center gap-2 mb-6">
        <h3 className="text-xl font-black text-slate-700">Chủ Đề Học Tập</h3>
        <span className="bg-indigo-100 text-indigo-600 text-xs font-bold px-2 py-1 rounded-lg">{currentTopics.length + 1} chủ đề</span>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-8">
        {currentTopics.map((topic) => (
          <button
            key={topic.name}
            onClick={() => onStartGame(topic.name, GameMode.STANDARD, 'quiz')}
            className={`aspect-[4/3] ${topic.color.split(' ')[0]} rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all border-2 border-transparent hover:border-white/50 flex flex-col items-center justify-center p-3 relative overflow-hidden`}
          >
            <div className="text-4xl mb-2 drop-shadow-sm transform group-hover:scale-110 transition-transform">{topic.icon}</div>
            <span className={`font-bold text-center text-sm sm:text-base leading-tight ${topic.color.split(' ')[1]}`}>{topic.name}</span>
          </button>
        ))}
         <button
            onClick={() => onStartGame('Điền từ', GameMode.STANDARD, 'fill-blank')}
            className="aspect-[4/3] bg-slate-100 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all border-2 border-slate-200 flex flex-col items-center justify-center p-3"
          >
            <div className="text-4xl mb-2">✍️</div>
            <span className="font-bold text-slate-600 text-center text-sm sm:text-base">Điền từ</span>
          </button>
      </div>

      {/* Streak Badge */}
      {stats.currentStreak > 2 && (
        <div className="fixed bottom-6 right-6 animate-bounce z-50">
           <span className="bg-gradient-to-r from-orange-400 to-red-500 text-white px-6 py-3 rounded-full font-black shadow-lg border-2 border-white flex items-center gap-2">
             🔥 Chuỗi thắng: {stats.currentStreak}
           </span>
        </div>
      )}
    </div>
  );
};

export default HomeScreen;