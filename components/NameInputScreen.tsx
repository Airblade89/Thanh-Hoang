import React, { useState } from 'react';

interface Props {
  onSubmit: (name: string) => void;
}

const NameInputScreen: React.FC<Props> = ({ onSubmit }) => {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onSubmit(name.trim());
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-pink-300 to-purple-500 p-4">
      <div className="bg-white/95 backdrop-blur-sm p-8 rounded-3xl shadow-2xl max-w-md w-full text-center border-4 border-white animate-fade-in-up">
        <span className="text-6xl mb-4 block">👋</span>
        <h1 className="text-3xl font-black text-purple-600 mb-2">Chào bé yêu!</h1>
        <p className="text-lg text-gray-600 mb-8 font-bold">Tên của bé là gì nhỉ?</p>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nhập tên bé..."
            className="p-4 rounded-xl border-2 border-purple-200 text-center text-2xl font-bold text-purple-800 placeholder-purple-200 focus:outline-none focus:border-purple-500 transition-colors"
            autoFocus
          />
          <button 
            type="submit"
            disabled={!name.trim()}
            className="bg-purple-600 text-white p-4 rounded-xl font-black text-xl hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_4px_0_rgb(107,33,168)] active:shadow-none active:translate-y-1"
          >
            Tiếp Tục ➜
          </button>
        </form>
      </div>
    </div>
  );
};

export default NameInputScreen;