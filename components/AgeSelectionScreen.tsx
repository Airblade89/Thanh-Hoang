import React from 'react';
import { AgeGroup } from '../types';

interface Props {
  onSelect: (age: AgeGroup) => void;
}

const AgeSelectionScreen: React.FC<Props> = ({ onSelect }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-cyan-300 to-blue-500 p-4">
      <div className="bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-2xl max-w-lg w-full text-center border-4 border-white">
        <h1 className="text-4xl font-black text-blue-600 mb-6 drop-shadow-md">Chào Bé Yêu! 👋</h1>
        <p className="text-xl text-gray-600 mb-8 font-bold">Bé bao nhiêu tuổi rồi nhỉ?</p>
        
        <div className="grid grid-cols-1 gap-4">
          <button 
            onClick={() => onSelect('2-3')}
            className="group relative p-6 bg-yellow-400 hover:bg-yellow-300 rounded-2xl shadow-[0_6px_0_rgb(180,83,9)] active:shadow-none active:translate-y-2 transition-all"
          >
            <span className="text-3xl font-black text-yellow-900 block">2 - 3 Tuổi</span>
            <span className="text-sm font-bold text-yellow-800">Bé học nói & nhận biết</span>
            <span className="absolute -top-2 -right-2 text-4xl group-hover:animate-bounce">🍼</span>
          </button>

          <button 
            onClick={() => onSelect('4-5')}
            className="group relative p-6 bg-green-400 hover:bg-green-300 rounded-2xl shadow-[0_6px_0_rgb(21,128,61)] active:shadow-none active:translate-y-2 transition-all"
          >
            <span className="text-3xl font-black text-green-900 block">4 - 5 Tuổi</span>
            <span className="text-sm font-bold text-green-800">Bé khám phá thế giới</span>
            <span className="absolute -top-2 -right-2 text-4xl group-hover:animate-bounce">🪁</span>
          </button>

          <button 
            onClick={() => onSelect('6-10')}
            className="group relative p-6 bg-purple-400 hover:bg-purple-300 rounded-2xl shadow-[0_6px_0_rgb(107,33,168)] active:shadow-none active:translate-y-2 transition-all"
          >
            <span className="text-3xl font-black text-purple-900 block">6 - 10 Tuổi</span>
            <span className="text-sm font-bold text-purple-800">Bé học điều hay lẽ phải</span>
            <span className="absolute -top-2 -right-2 text-4xl group-hover:animate-bounce">🎒</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AgeSelectionScreen;