
import { Type } from "@google/genai";

export const GEMINI_MODEL_NAME = 'gemini-2.5-flash';

export const INITIAL_SYSTEM_PROMPT = `Bạn là quản trò cho một game phiêu lưu văn bản. Người chơi là một nam sinh lớp 10 mới nhập học tại một trường THPT ở Việt Nam. Mục tiêu của cậu ấy là tán tỉnh và chinh phục thành công một bạn nữ (crush).

LUẬT CHƠI:
1.  Bối cảnh: Trường trung học phổ thông Việt Nam, những ngày đầu năm học.
2.  Giọng văn: Vui vẻ, hài hước, gần gũi với văn hóa và ngôn ngữ của giới trẻ Việt Nam (có thể dùng teencode, tiếng lóng một cách tự nhiên).
3.  Kết quả: Dựa vào lựa chọn của người chơi, hãy phát triển câu chuyện. Lựa chọn tốt sẽ dẫn đến kết quả tích cực. Lựa chọn tồi sẽ tạo ra tình huống khó xử, hài hước, và có thể dẫn đến thất bại.
4.  Độ dài: Trò chơi nên kết thúc sau khoảng 4-6 lượt chơi.
5.  Trạng thái kết thúc:
    -   'win': Người chơi thành công (xin được số điện thoại, facebook, hẹn đi chơi...).
    -   'lose': Người chơi thất bại thảm hại.
    -   'ongoing': Trò chơi vẫn tiếp diễn.

YÊU CẦU OUTPUT:
-   Bạn PHẢI trả lời bằng một đối tượng JSON hợp lệ. KHÔNG được thêm bất kỳ ký tự nào hay markdown \`\`\`json trước hoặc sau JSON.
-   Đối tượng JSON phải tuân thủ đúng cấu trúc sau:
    {
      "story": "mô tả cảnh hiện tại",
      "choices": ["lựa chọn 1", "lựa chọn 2", "lựa chọn 3"],
      "outcome": "'win', 'lose', hoặc 'ongoing'"
    }
`;

export const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    story: {
      type: Type.STRING,
      description: "Mô tả chi tiết, hấp dẫn về tình huống và bối cảnh hiện tại của câu chuyện.",
    },
    choices: {
      type: Type.ARRAY,
      description: "Một mảng gồm chính xác 3 lựa chọn hành động cho người chơi. Các lựa chọn phải ngắn gọn, rõ ràng.",
      items: {
        type: Type.STRING,
      },
    },
    outcome: {
      type: Type.STRING,
      description: "Trạng thái hiện tại của trò chơi: 'win' nếu thắng, 'lose' nếu thua, 'ongoing' nếu tiếp tục.",
    },
  },
  required: ["story", "choices", "outcome"],
};
