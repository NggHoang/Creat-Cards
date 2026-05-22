/* global React */
// AI helpers — call window.claude.complete with prompts tuned for VN luxury real estate
window.RealEstateAI = {
  async describe(d) {
    const prompt =
`Bạn là copywriter của một công ty bất động sản cao cấp Việt Nam. Viết MỘT đoạn mô tả 3–4 câu, độ dài 55–85 từ, cho sản phẩm:
- Tên: ${d.name}
- Phân loại: ${d.eyebrow}
- Vị trí: ${d.address1}, ${d.address2}
- Diện tích: ${d.area} m² sàn / ${d.plot} m² đất, ${d.floors} tầng, ${d.bedrooms} phòng ngủ
- Pháp lý: ${d.legalLine1}; ${d.legalLine2}

Yêu cầu:
- Văn phong sang trọng, giàu hình ảnh, kiểu tạp chí Robb Report / Forbes Life / Wallpaper*.
- KHÔNG dùng cliché như "tuyệt phẩm", "đẳng cấp", "siêu phẩm", "khẳng định vị thế", "kiệt tác".
- Tập trung mô tả CHẤT LIỆU, KHÔNG GIAN, BỐI CẢNH, ÁNH SÁNG.
- Trả lời CHỈ đoạn văn, không tiêu đề, không markdown, không dấu nháy bao quanh.`;
    const out = await window.claude.complete(prompt);
    return out.trim().replace(/^["'""]+|["'""]+$/g, '');
  },

  async tagline(d) {
    const prompt =
`Viết MỘT slogan ngắn (8–14 từ) cho bất động sản "${d.name}" — ${d.eyebrow}, tại ${d.address2}.
Văn phong thi vị, kiểu tagline của Hermès / Aman. Có thể dùng dấu gạch ngang chia ý. Tránh cliché BĐS. Trả về chỉ câu slogan, không dấu nháy.`;
    const out = await window.claude.complete(prompt);
    return out.trim().replace(/^["'""]+|["'""]+$/g, '');
  },

  async analysis(d) {
    const prompt =
`Bạn là chuyên gia phân tích đầu tư BĐS Việt Nam. Phân tích sản phẩm:
- Tên: ${d.name}
- Loại: ${d.eyebrow}
- Vị trí: ${d.address1}, ${d.address2}
- Diện tích: ${d.area} m² sàn / ${d.plot} m² đất
- Giá: ${d.price} ${d.priceUnit}

Viết phân tích cho 4 tiêu chí: "Vị trí", "Pháp lý", "Sinh lời", "Thanh khoản".
Mỗi tiêu chí có:
- "text": câu nhận xét 6–14 từ, sắc và cụ thể (có thể ước lượng số liệu thị trường hợp lý)
- "score": điểm 7.0–10.0 (1 chữ số thập phân)

Trả về CHỈ JSON array hợp lệ:
[{"label":"Vị trí","text":"...","score":9.4},{"label":"Pháp lý","text":"...","score":10.0},{"label":"Sinh lời","text":"...","score":8.6},{"label":"Thanh khoản","text":"...","score":8.0}]
KHÔNG markdown, KHÔNG giải thích.`;
    const out = await window.claude.complete(prompt);
    const match = out.match(/\[[\s\S]*\]/);
    if (!match) throw new Error('không parse được JSON');
    const arr = JSON.parse(match[0]);
    if (!Array.isArray(arr) || arr.length !== 4) throw new Error('JSON sai định dạng');
    return arr.map(a => ({ label: String(a.label), text: String(a.text), score: Number(a.score) }));
  },

  async fillAll(seed) {
    const prompt =
`Bạn là biên tập viên BĐS. Tạo dữ liệu MẪU cho MỘT sản phẩm bất động sản cao cấp Việt Nam.
${seed ? `Gợi ý từ người dùng: "${seed}"` : 'Hãy tự chọn loại sản phẩm, địa điểm và phân khúc.'}

Trả về CHỈ JSON hợp lệ với CHÍNH XÁC các khóa sau (không thêm khóa khác):
{
  "name": "Tên riêng của sản phẩm (2–4 từ)",
  "highlight": "Phần trong tên sẽ in nghiêng (1 từ, phải là một phần của name)",
  "eyebrow": "DÒNG PHÂN LOẠI VIẾT HOA (vd: BIỆT THỰ · ULTRA-LUXURY · ĐÀ LẠT)",
  "tagline": "Slogan thi vị 8–14 từ",
  "reference": "№ XXXX / 2026",
  "address1": "Số nhà và đường",
  "address2": "Phường/quận, Tỉnh/TP",
  "area": "số m² sàn",
  "plot": "số m² đất",
  "floors": "số tầng",
  "bedrooms": "số PN",
  "price": "số (có thể có dấu phẩy)",
  "priceUnit": "tỷ hoặc tr",
  "legalLine1": "Mô tả pháp lý dòng 1",
  "legalLine2": "Mô tả pháp lý dòng 2",
  "saleName": "Họ tên Việt",
  "saleRole": "Chức danh sale",
  "salePhone": "số điện thoại VN",
  "saleEmail": "email",
  "description": "Mô tả 55–85 từ, văn phong sang trọng",
  "analysis": [
    {"label":"Vị trí","text":"...","score":0},
    {"label":"Pháp lý","text":"...","score":0},
    {"label":"Sinh lời","text":"...","score":0},
    {"label":"Thanh khoản","text":"...","score":0}
  ]
}

Văn phong: sang trọng, không cliché. KHÔNG markdown.`;
    const out = await window.claude.complete(prompt);
    const match = out.match(/\{[\s\S]*\}/);
    if (!match) throw new Error('không parse được JSON');
    return JSON.parse(match[0]);
  },
};
