
import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AgeGroup, Question } from "../types";

// Helper to create visual questions quickly
const q = (id: string, q: string, opts: string[], corr: string, topic: string, visuals: string[], qVisual?: string): Question => ({
  id, question: q, options: opts, correctAnswer: corr, type: 'quiz', topic, optionVisuals: visuals, questionVisual: qVisual
});

// Expanded Fallback Data
const FALLBACK_QUESTIONS: Record<AgeGroup, Question[]> = {
  '2-3': [
    // --- Động vật (Animals) ---
    q('f_ani1', 'Con gì kêu "Gâu gâu"?', ['Chó', 'Mèo', 'Gà', 'Vịt'], 'Chó', 'Động vật', ['🐶', '🐱', '🐔', '🦆']),
    q('f_ani2', 'Con gì thích ăn cà rốt?', ['Thỏ', 'Hổ', 'Cá', 'Chim'], 'Thỏ', 'Động vật', ['🐰', '🐯', '🐟', '🐦']),
    q('f_ani3', 'Con gì có cái vòi dài?', ['Voi', 'Chuột', 'Kiến', 'Ong'], 'Voi', 'Động vật', ['🐘', '🐭', '🐜', '🐝']),
    q('f_ani4', 'Chúa sơn lâm là con gì?', ['Hổ', 'Mèo', 'Lợn', 'Bò'], 'Hổ', 'Động vật', ['🐯', '🐱', '🐷', '🐮']),
    q('f_ani5', 'Con gì bơi dưới nước?', ['Cá', 'Chim', 'Chó', 'Gà'], 'Cá', 'Động vật', ['🐟', '🐦', '🐶', '🐔']),
    
    // --- Hoa quả ---
    q('f_fru1', 'Quả chuối màu gì?', ['Vàng', 'Đỏ', 'Xanh', 'Tím'], 'Vàng', 'Hoa quả', ['🍌', '🍎', '🥦', '🍇']),
    q('f_fru2', 'Quả gì vỏ đỏ ruột trắng?', ['Táo', 'Chuối', 'Nho', 'Cam'], 'Táo', 'Hoa quả', ['🍎', '🍌', '🍇', '🍊']),

    // --- Số đếm (NEW: With Question Visuals) ---
    q('f_count1', 'Có mấy con bướm đang bay?', ['1', '2', '3', '4'], '3', 'Số đếm', ['1️⃣', '2️⃣', '3️⃣', '4️⃣'], '🦋 🦋 🦋'),
    q('f_count2', 'Bé đếm xem có mấy quả táo?', ['2', '3', '4', '5'], '2', 'Số đếm', ['2️⃣', '3️⃣', '4️⃣', '5️⃣'], '🍎 🍎'),
    q('f_count3', 'Có bao nhiêu ngôi sao?', ['1', '5', '3', '4'], '5', 'Số đếm', ['1️⃣', '5️⃣', '3️⃣', '4️⃣'], '⭐ ⭐ ⭐ ⭐ ⭐'),
    q('f_num1', 'Số 1 đâu?', ['1', '2', '3', '4'], '1', 'Số đếm', ['1️⃣', '2️⃣', '3️⃣', '4️⃣']),
    
    // --- Màu sắc ---
    q('f_col1', 'Mặt trời màu gì?', ['Đỏ', 'Xanh', 'Tím', 'Đen'], 'Đỏ', 'Màu sắc', ['☀️', '🔵', '🟣', '⚫']),
    q('f_col2', 'Lá cây màu gì?', ['Xanh lá', 'Đỏ', 'Vàng', 'Hồng'], 'Xanh lá', 'Màu sắc', ['🍃', '🔴', '🟡', '🌸']),
  ],

  '4-5': [
    // --- Toán vui (Math) ---
    q('f_math1', '1 thêm 1 bằng mấy?', ['2', '3', '4', '5'], '2', 'Toán vui', ['2️⃣', '3️⃣', '4️⃣', '5️⃣']),
    q('f_math2', '2 thêm 1 bằng mấy?', ['3', '4', '5', '6'], '3', 'Toán vui', ['3️⃣', '4️⃣', '5️⃣', '6️⃣']),
    
    // --- Giao thông (NEW: With Visuals) ---
    q('f_count_m1', 'Có bao nhiêu chiếc xe?', ['2', '3', '4', '1'], '3', 'Giao thông', ['2️⃣', '3️⃣', '4️⃣', '1️⃣'], '🚗 🚗 🚗'),
    q('f_traf1', 'Đèn đỏ phải làm gì?', ['Dừng lại', 'Đi tiếp', 'Chạy nhanh', 'Bay'], 'Dừng lại', 'Giao thông', ['🛑', '🟢', '🏃', '✈️']),
    q('f_traf2', 'Đèn xanh được làm gì?', ['Đi', 'Dừng', 'Ngủ', 'Ăn'], 'Đi', 'Giao thông', ['🟢', '🛑', '😴', '🍜']),
    
    // --- Chữ cái ---
    q('f_abc1', 'Chữ A trong quả gì?', ['Na', 'Bưởi', 'Cam', 'Quýt'], 'Na', 'Chữ cái', ['🍏', '🍐', '🍊', '🍋']),
    q('f_abc2', 'Con Bò bắt đầu bằng chữ gì?', ['B', 'A', 'C', 'D'], 'B', 'Chữ cái', ['🅱️', '🅰️', '©️', '🇩']),
  ],
  '6-10': [
    { id: 'f7', question: 'Thủ đô của Việt Nam là gì?', options: ['Hồ Chí Minh', 'Đà Nẵng', 'Hà Nội', 'Huế'], correctAnswer: 'Hà Nội', type: 'quiz', topic: 'Địa lý' },
    { id: 'f8', question: '5 x 5 = ?', options: ['10', '25', '30', '15'], correctAnswer: '25', type: 'quiz', topic: 'Toán tư duy' },
    { id: 'f9', question: 'Lá cây quang hợp tạo ra khí gì?', options: ['Oxy', 'Cacbonic', 'Nitơ', 'Hydro'], correctAnswer: 'Oxy', type: 'quiz', topic: 'Khoa học' },
    { id: 'f_hist1', question: 'Ai đánh thắng quân Nam Hán?', options: ['Ngô Quyền', 'Lê Lợi', 'Quang Trung', 'Trần Hưng Đạo'], correctAnswer: 'Ngô Quyền', type: 'quiz', topic: 'Lịch sử VN' },
    { id: 'f_eng1', question: '"Cat" nghĩa là con gì?', options: ['Con chó', 'Con mèo', 'Con chuột', 'Con lợn'], correctAnswer: 'Con mèo', type: 'quiz', topic: 'Tiếng Anh' },
    { id: 'f_astro1', question: 'Hành tinh nào gần Mặt Trời nhất?', options: ['Sao Thủy', 'Sao Hỏa', 'Trái Đất', 'Sao Kim'], correctAnswer: 'Sao Thủy', type: 'quiz', topic: 'Thiên văn' },
  ]
};

const responseSchema: Schema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      question: { type: Type.STRING },
      options: { type: Type.ARRAY, items: { type: Type.STRING } },
      correctAnswer: { type: Type.STRING },
      type: { type: Type.STRING, enum: ['quiz', 'riddle', 'fill-blank'] },
      optionVisuals: { 
        type: Type.ARRAY, 
        items: { type: Type.STRING },
        description: "Mảng chứa emoji tương ứng với từng đáp án. Bắt buộc có nếu là trẻ nhỏ."
      },
      questionVisual: {
        type: Type.STRING,
        description: "Chuỗi Emoji minh họa ngữ cảnh cho câu hỏi. BẮT BUỘC PHẢI CÓ nếu câu hỏi yêu cầu đếm số lượng (ví dụ: '🐦 🐦 🐦' cho câu hỏi đếm 3 con chim)."
      }
    },
    required: ['question', 'options', 'correctAnswer', 'type'],
  }
};

export const fetchQuestions = async (
  apiKey: string,
  ageGroup: AgeGroup,
  topic: string,
  gameType: string,
  history: string[] = [],
  useAI: boolean = true
): Promise<Question[]> => {
  
  // If AI is disabled or no key provided, return fallback immediately
  if (!useAI) {
      console.log("AI is disabled by user setting. Using fallback data.");
      const allFallback = FALLBACK_QUESTIONS[ageGroup];
      const topicFallback = allFallback.filter(q => q.topic === topic);
      return topicFallback.length >= 5 ? topicFallback : allFallback;
  }

  const effectiveKey = apiKey || process.env.API_KEY || '';

  if (!effectiveKey) {
    console.warn("No API Key found, using fallback data.");
    const allFallback = FALLBACK_QUESTIONS[ageGroup];
    const topicFallback = allFallback.filter(q => q.topic === topic);
    return topicFallback.length >= 5 ? topicFallback : allFallback;
  }

  try {
    const ai = new GoogleGenAI({ apiKey: effectiveKey });
    
    // Updated prompt to enforce 4 options and visuals
    let prompt = `Tạo danh sách 5 câu hỏi trắc nghiệm cho trẻ ${ageGroup} tuổi.
    Chủ đề: ${topic}.
    Loại trò chơi: ${gameType}.
    Tránh trùng lặp: ${history.join(', ')}.
    
    YÊU CẦU BẮT BUỘC:
    1. Mỗi câu hỏi PHẢI có chính xác 4 lựa chọn (options). Không được ít hơn hoặc nhiều hơn.
    2. Đáp án đúng phải nằm trong danh sách lựa chọn.
    
    QUAN TRỌNG CHO TRẺ ${ageGroup}:
    1. 'optionVisuals': Cung cấp 1 Emoji minh họa cho MỖI đáp án.
    2. 'questionVisual': NẾU câu hỏi là đếm số lượng (ví dụ: "Có mấy...", "Đếm xem..."), BẠN PHẢI cung cấp chuỗi Emoji minh họa số lượng đó vào trường này (ví dụ: câu hỏi "Có mấy con chim?", đáp án là 3, thì questionVisual phải là "🐦 🐦 🐦").
    
    Trả về định dạng JSON thuần túy theo schema.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.7,
      }
    });

    const rawData = JSON.parse(response.text || '[]');
    
    const questions: Question[] = rawData.map((item: any, index: number) => ({
      id: `gen-${Date.now()}-${index}`,
      question: item.question,
      options: item.options,
      correctAnswer: item.correctAnswer,
      type: item.type || 'quiz',
      topic: topic,
      optionVisuals: item.optionVisuals,
      questionVisual: item.questionVisual
    }));

    if (questions.length === 0) throw new Error("Empty AI response");
    
    return questions;

  } catch (error) {
    console.error("Gemini API Error:", error);
    const allFallback = FALLBACK_QUESTIONS[ageGroup];
    const topicFallback = allFallback.filter(q => q.topic === topic);
    return topicFallback.length >= 5 ? topicFallback : allFallback;
  }
};
