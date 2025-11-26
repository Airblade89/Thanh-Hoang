
import React, { useState, useEffect } from 'react';
import { AppSettings, Question } from '../types';
import { parseCSV, generateTemplateCSV } from '../utils/csvParser';

interface Props {
  settings: AppSettings;
  userName: string;
  onUpdateSettings: (s: AppSettings) => void;
  onUpdateName: (name: string) => void;
  onUploadCustomQuestions: (q: Question[]) => void;
  onBack: () => void;
  onGoToDashboard: () => void;
}

const SettingsScreen: React.FC<Props> = ({ settings, userName, onUpdateSettings, onUpdateName, onUploadCustomQuestions, onBack, onGoToDashboard }) => {
  const [apiKey, setApiKey] = useState(settings.apiKey);
  const [editName, setEditName] = useState(userName);

  useEffect(() => {
    setEditName(userName);
  }, [userName]);

  const handleSaveApiKey = () => {
    onUpdateSettings({ ...settings, apiKey });
    alert('Đã lưu API Key!');
  };

  const handleSaveName = () => {
      if (editName.trim()) {
          onUpdateName(editName.trim());
          alert('Đã cập nhật tên bé!');
      }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (evt) => {
        const content = evt.target?.result as string;
        const questions = parseCSV(content);
        if (questions.length > 0) {
          onUploadCustomQuestions(questions);
          alert(`Đã tải lên ${questions.length} câu hỏi thành công!`);
        } else {
          alert('Không tìm thấy câu hỏi hợp lệ trong file.');
        }
      };
      reader.readAsText(file);
    }
  };

  const handleAudioUpload = (key: 'background' | 'correct' | 'wrong', e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
        if (file.size > 2000000) {
            alert("File âm thanh quá lớn! Vui lòng chọn file dưới 2MB để đảm bảo hiệu năng.");
            return;
        }
        const reader = new FileReader();
        reader.onload = (evt) => {
            const base64 = evt.target?.result as string;
            onUpdateSettings({
                ...settings,
                customAudio: {
                    ...settings.customAudio,
                    [key]: base64
                }
            });
            alert(`Đã cập nhật âm thanh: ${key === 'background' ? 'Nhạc nền' : key === 'correct' ? 'Đúng' : 'Sai'}`);
        };
        reader.readAsDataURL(file);
    }
  };

  const clearAudio = (key: 'background' | 'correct' | 'wrong') => {
      const newAudio = { ...settings.customAudio };
      delete newAudio[key];
      onUpdateSettings({ ...settings, customAudio: newAudio });
  };

  const downloadTemplate = () => {
    const content = generateTemplateCSV();
    const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'mau_cau_hoi.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-xl p-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-black text-gray-800">Cài Đặt (Phụ Huynh) ⚙️</h2>
          <button onClick={onBack} className="text-gray-500 hover:text-gray-800 font-bold">Đóng ✕</button>
        </div>

        <div className="space-y-8">
          {/* Profile Section */}
          <div className="bg-pink-50 p-6 rounded-2xl border border-pink-100">
             <h3 className="text-xl font-bold text-pink-800 mb-2">Thông Tin Bé</h3>
             <div className="flex gap-2">
                <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    placeholder="Tên bé..."
                    className="flex-1 p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 outline-none"
                />
                <button onClick={handleSaveName} className="bg-pink-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-pink-600 transition">
                    Lưu
                </button>
             </div>
          </div>

          {/* AI Settings Section */}
          <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
            <h3 className="text-xl font-bold text-blue-800 mb-4">Cấu Hình AI (Trí tuệ nhân tạo)</h3>
            
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="font-semibold text-gray-700 block">Sử dụng AI tạo câu hỏi mới</span>
                <span className="text-xs text-gray-500">Tắt để dùng bộ câu hỏi có sẵn (Offline)</span>
              </div>
              <button 
                onClick={() => onUpdateSettings({ ...settings, useAI: !settings.useAI })}
                className={`w-14 h-8 rounded-full p-1 transition-colors ${settings.useAI ? 'bg-blue-500' : 'bg-gray-300'}`}
              >
                <div className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform ${settings.useAI ? 'translate-x-6' : ''}`} />
              </button>
            </div>

            {settings.useAI && (
              <div className="mt-4 pt-4 border-t border-blue-200 animate-fade-in-down">
                <p className="text-sm text-blue-600 mb-2 font-bold">Google Gemini API Key (Tùy chọn):</p>
                <div className="flex gap-2">
                  <input
                    type="password"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="Nhập API Key của bạn..."
                    className="flex-1 p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <button 
                    onClick={handleSaveApiKey}
                    className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition"
                  >
                    Lưu
                  </button>
                </div>
                <p className="text-xs text-blue-400 mt-2">Nếu không nhập, ứng dụng sẽ dùng Key miễn phí của hệ thống (có giới hạn).</p>
              </div>
            )}
          </div>

          {/* Audio Settings */}
          <div className="bg-purple-50 p-6 rounded-2xl border border-purple-100">
            <h3 className="text-xl font-bold text-purple-800 mb-4">Âm Thanh & Hiệu Ứng</h3>
            
            <div className="flex items-center justify-between mb-4">
              <span className="font-semibold text-gray-700">Nhạc nền</span>
              <button 
                onClick={() => onUpdateSettings({ ...settings, soundEnabled: !settings.soundEnabled })}
                className={`w-14 h-8 rounded-full p-1 transition-colors ${settings.soundEnabled ? 'bg-green-500' : 'bg-gray-300'}`}
              >
                <div className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform ${settings.soundEnabled ? 'translate-x-6' : ''}`} />
              </button>
            </div>

            <div className="flex items-center justify-between mb-6">
              <span className="font-semibold text-gray-700">Hiệu ứng (SFX)</span>
              <button 
                onClick={() => onUpdateSettings({ ...settings, sfxEnabled: !settings.sfxEnabled })}
                className={`w-14 h-8 rounded-full p-1 transition-colors ${settings.sfxEnabled ? 'bg-green-500' : 'bg-gray-300'}`}
              >
                <div className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform ${settings.sfxEnabled ? 'translate-x-6' : ''}`} />
              </button>
            </div>

            <div className="space-y-3 border-t border-purple-200 pt-4">
                 <p className="text-sm font-bold text-purple-900 mb-2">Tải lên âm thanh tùy chỉnh:</p>
                 
                 {/* Correct Sound */}
                 <div className="flex items-center justify-between gap-2">
                    <span className="text-sm w-24">Đúng (mp3):</span>
                    {settings.customAudio.correct ? (
                        <div className="flex gap-2 items-center flex-1">
                            <span className="text-green-600 text-xs truncate">Đã có file</span>
                            <button onClick={() => clearAudio('correct')} className="text-red-500 text-xs font-bold hover:underline">Xóa</button>
                        </div>
                    ) : (
                        <input type="file" accept="audio/*" onChange={(e) => handleAudioUpload('correct', e)} className="text-xs flex-1 text-slate-500 file:mr-2 file:py-1 file:px-2 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-purple-100 file:text-purple-700 hover:file:bg-purple-200"/>
                    )}
                 </div>

                 {/* Wrong Sound */}
                 <div className="flex items-center justify-between gap-2">
                    <span className="text-sm w-24">Sai (mp3):</span>
                    {settings.customAudio.wrong ? (
                        <div className="flex gap-2 items-center flex-1">
                            <span className="text-green-600 text-xs truncate">Đã có file</span>
                            <button onClick={() => clearAudio('wrong')} className="text-red-500 text-xs font-bold hover:underline">Xóa</button>
                        </div>
                    ) : (
                        <input type="file" accept="audio/*" onChange={(e) => handleAudioUpload('wrong', e)} className="text-xs flex-1 text-slate-500 file:mr-2 file:py-1 file:px-2 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-purple-100 file:text-purple-700 hover:file:bg-purple-200"/>
                    )}
                 </div>

                 {/* Background Music */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm w-24">Nhạc nền:</span>
                    {settings.customAudio.background ? (
                        <div className="flex gap-2 items-center flex-1">
                            <span className="text-green-600 text-xs truncate">Đã có file</span>
                            <button onClick={() => clearAudio('background')} className="text-red-500 text-xs font-bold hover:underline">Xóa</button>
                        </div>
                    ) : (
                        <input type="file" accept="audio/*" onChange={(e) => handleAudioUpload('background', e)} className="text-xs flex-1 text-slate-500 file:mr-2 file:py-1 file:px-2 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-purple-100 file:text-purple-700 hover:file:bg-purple-200"/>
                    )}
                 </div>
            </div>
          </div>

          {/* Custom Content */}
          <div className="bg-yellow-50 p-6 rounded-2xl border border-yellow-100">
            <h3 className="text-xl font-bold text-yellow-800 mb-4">Ngân Hàng Câu Hỏi</h3>
            <div className="flex flex-col gap-3">
              <button 
                onClick={downloadTemplate}
                className="text-yellow-700 font-bold underline text-left mb-2 hover:text-yellow-900"
              >
                ⬇ Tải file mẫu (.csv)
              </button>
              <label className="flex items-center justify-center w-full p-4 border-2 border-dashed border-yellow-400 rounded-xl cursor-pointer hover:bg-yellow-100 transition">
                <span className="text-yellow-800 font-bold">📂 Tải lên câu hỏi của bạn</span>
                <input type="file" accept=".csv" onChange={handleFileUpload} className="hidden" />
              </label>
            </div>
          </div>

          {/* Navigation */}
          <div className="pt-4 border-t border-gray-200">
             <button 
                onClick={onGoToDashboard}
                className="w-full bg-slate-800 text-white p-4 rounded-xl font-bold hover:bg-slate-900 transition flex justify-between items-center"
             >
                <span>Xem Báo Cáo Kết Quả Học Tập</span>
                <span>📊</span>
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsScreen;
