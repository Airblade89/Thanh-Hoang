import React from 'react';
import { UserStats } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface Props {
  stats: UserStats;
  onBack: () => void;
}

const DashboardScreen: React.FC<Props> = ({ stats, onBack }) => {
  const chartData = Object.entries(stats.topicStats).map(([topic, data]) => {
    // Explicitly cast data to expected type as Object.entries might return unknown
    const statsData = data as { total: number; correct: number };
    return {
      name: topic,
      correct: statsData.correct,
      total: statsData.total,
      accuracy: statsData.total > 0 ? Math.round((statsData.correct / statsData.total) * 100) : 0
    };
  });

  const accuracy = stats.totalQuestions > 0 
    ? Math.round((stats.correctAnswers / stats.totalQuestions) * 100) 
    : 0;

  // Recent attempts, sorted by time (newest first), take last 20
  const history = [...(stats.recentAttempts || [])].sort((a, b) => b.timestamp - a.timestamp).slice(0, 20);

  return (
    <div className="min-h-screen bg-slate-100 p-6">
       <div className="max-w-5xl mx-auto">
        <button onClick={onBack} className="mb-6 text-blue-600 font-bold hover:underline flex items-center">
            ← Quay lại
        </button>

        <h1 className="text-3xl font-black text-slate-800 mb-8">Bảng Điều Khiển Phụ Huynh 📈</h1>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm border-l-8 border-blue-500">
                <h3 className="text-gray-500 font-bold text-sm uppercase">Tổng câu hỏi</h3>
                <p className="text-4xl font-black text-blue-600 mt-2">{stats.totalQuestions}</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border-l-8 border-green-500">
                <h3 className="text-gray-500 font-bold text-sm uppercase">Câu đúng</h3>
                <p className="text-4xl font-black text-green-600 mt-2">{stats.correctAnswers}</p>
            </div>
             <div className="bg-white p-6 rounded-2xl shadow-sm border-l-8 border-purple-500">
                <h3 className="text-gray-500 font-bold text-sm uppercase">Độ chính xác</h3>
                <p className="text-4xl font-black text-purple-600 mt-2">{accuracy}%</p>
            </div>
        </div>

        {/* Chart */}
        <div className="bg-white p-6 rounded-3xl shadow-lg mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-6">Hiệu suất theo chủ đề</h3>
            <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} />
                        <YAxis axisLine={false} tickLine={false} />
                        <Tooltip 
                            cursor={{fill: '#f3f4f6'}}
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                        />
                        <Bar dataKey="correct" name="Đúng" stackId="a" fill="#22c55e" radius={[0, 0, 4, 4]} />
                        <Bar dataKey="total" name="Tổng" stackId="a" fill="#e2e8f0" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             {/* Badges */}
            <div className="bg-white p-6 rounded-3xl shadow-lg">
                <h3 className="text-xl font-bold text-gray-800 mb-6">Huy hiệu đạt được 🏅</h3>
                <div className="flex flex-wrap gap-4">
                    {stats.badges.length === 0 && <p className="text-gray-400 italic">Chưa có huy hiệu nào.</p>}
                    {stats.badges.map((badge, index) => (
                        <span key={index} className="px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full font-bold border border-yellow-200 shadow-sm">
                            {badge}
                        </span>
                    ))}
                </div>
            </div>

            {/* Recent History Table */}
            <div className="bg-white p-6 rounded-3xl shadow-lg overflow-hidden">
                <h3 className="text-xl font-bold text-gray-800 mb-6">Lịch sử trả lời gần đây</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50 text-gray-600 uppercase font-bold">
                            <tr>
                                <th className="px-4 py-3 rounded-l-lg">Câu hỏi</th>
                                <th className="px-4 py-3">Trả lời</th>
                                <th className="px-4 py-3 text-center">Kết quả</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {history.length === 0 && (
                                <tr>
                                    <td colSpan={3} className="px-4 py-4 text-center text-gray-400">Chưa có dữ liệu.</td>
                                </tr>
                            )}
                            {history.map((att, idx) => (
                                <tr key={idx} className="hover:bg-gray-50">
                                    <td className="px-4 py-3 font-medium text-gray-800 max-w-[200px] truncate" title={att.question}>
                                        {att.question}
                                    </td>
                                    <td className="px-4 py-3 text-gray-600">
                                        <div className="flex flex-col">
                                            <span className={att.isCorrect ? 'text-green-600 font-bold' : 'text-red-500 font-bold'}>{att.userAnswer}</span>
                                            {!att.isCorrect && <span className="text-xs text-gray-400">Đúng: {att.correctAnswer}</span>}
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 text-center">
                                        {att.isCorrect ? '✅' : '❌'}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
       </div>
    </div>
  );
};

export default DashboardScreen;
