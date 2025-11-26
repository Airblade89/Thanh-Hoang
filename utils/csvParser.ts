import { Question } from '../types';

export const parseCSV = (content: string): Question[] => {
  const lines = content.split('\n').filter(line => line.trim() !== '');
  const questions: Question[] = [];

  // Assume header: Question,Option1,Option2,Option3,Option4,CorrectAnswer,Type,Topic
  // Skip header if it exists (heuristic check)
  let startIndex = 0;
  if (lines[0].toLowerCase().startsWith('question')) {
    startIndex = 1;
  }

  for (let i = startIndex; i < lines.length; i++) {
    const cols = lines[i].split(',').map(c => c.trim().replace(/^"|"$/g, ''));
    
    if (cols.length >= 6) {
      questions.push({
        id: `custom-${Date.now()}-${i}`,
        question: cols[0],
        options: [cols[1], cols[2], cols[3], cols[4]].filter(o => o),
        correctAnswer: cols[5],
        type: (cols[6] as any) || 'quiz',
        topic: cols[7] || 'Tùy chỉnh'
      });
    }
  }
  return questions;
};

export const generateTemplateCSV = (): string => {
  return `\uFEFFQuestion,Option1,Option2,Option3,Option4,CorrectAnswer,Type,Topic
Con gì kêu meo meo?,Chó,Mèo,Lợn,Gà,Mèo,quiz,Động vật
1 + 1 bằng mấy?,1,2,3,4,2,quiz,Toán học
Màu đỏ tiếng Anh là gì?,Blue,Green,Red,Yellow,Red,quiz,Ngoại ngữ`;
};