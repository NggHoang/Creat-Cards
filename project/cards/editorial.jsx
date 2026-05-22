/* global React */
const { useState } = React;

function EditorialCard() {
  return (
    <div className="ed-card">
      <div className="ed-media">
        <div className="ed-media-inner">
          <div className="ed-media-label">
            <span>PROPERTY · 04</span>
            <span>BIỆT THỰ ĐƠN LẬP</span>
          </div>
          <div className="ed-media-stripes"></div>
          <div className="ed-media-caption">[ ẢNH MẶT TIỀN — 4 :  5 ]</div>
        </div>
        <div className="ed-media-meta">
          <div className="ed-meta-row">
            <span className="ed-meta-k">REF</span>
            <span className="ed-meta-v">VN · 2026 · 0412</span>
          </div>
          <div className="ed-meta-row">
            <span className="ed-meta-k">STATUS</span>
            <span className="ed-meta-v">ĐANG MỞ BÁN</span>
          </div>
        </div>
      </div>

      <div className="ed-body">
        <div className="ed-eyebrow">
          <span className="ed-dot"></span>
          <span>BẤT ĐỘNG SẢN NGHỈ DƯỠNG · ĐÀ LẠT</span>
        </div>

        <h1 className="ed-title">
          Biệt thự<br />
          <em>Đồi Hoa Sứ</em>
        </h1>

        <div className="ed-price">
          <span className="ed-price-num">38<span className="ed-price-unit">,5 tỷ</span></span>
          <span className="ed-price-sub">≈ 82.6 tr / m² đất</span>
        </div>

        <div className="ed-divider"></div>

        <div className="ed-grid">
          <div className="ed-cell">
            <div className="ed-cell-k">Vị trí</div>
            <div className="ed-cell-v">
              Số 12 đường Trần Phú<br />
              Phường 5, Đà Lạt, Lâm Đồng
            </div>
          </div>
          <div className="ed-cell">
            <div className="ed-cell-k">Diện tích</div>
            <div className="ed-cell-v">
              <strong>450 m²</strong> sàn xây dựng<br />
              <strong>850 m²</strong> đất / 3 tầng / 5 PN
            </div>
          </div>
          <div className="ed-cell">
            <div className="ed-cell-k">Pháp lý</div>
            <div className="ed-cell-v">
              Sổ hồng riêng — chính chủ<br />
              Đất ở lâu dài · Sẵn công chứng
            </div>
          </div>
          <div className="ed-cell">
            <div className="ed-cell-k">Liên hệ Sale</div>
            <div className="ed-cell-v">
              <strong>Mr. Trung · 0908 123 456</strong><br />
              Tư vấn 24/7 · Xem nhà trong ngày
            </div>
          </div>
        </div>

        <div className="ed-divider"></div>

        <div className="ed-section">
          <div className="ed-section-h">Mô tả</div>
          <p className="ed-section-p">
            Tọa lạc trên triền đồi thông cổ thụ, biệt thự mang phong cách kiến trúc
            Pháp đương đại với mái dốc, ban công đá granite và khoảng sân vườn 400 m²
            phủ kín hoa sứ trắng. Nội thất hoàn thiện tiêu chuẩn 5 sao với gỗ óc chó,
            đá marble Carrara và hệ thống smart-home Lutron.
          </p>
        </div>

        <div className="ed-section">
          <div className="ed-section-h">Phân tích & đánh giá</div>
          <ul className="ed-bullets">
            <li><span>Vị trí</span>Trục Trần Phú — phố lịch sử, đi bộ 7 phút ra Hồ Xuân Hương.</li>
            <li><span>Sinh lời</span>Giá thuê airbnb 12–18 tr/đêm; ROI ước tính 6.4%/năm.</li>
            <li><span>Thanh khoản</span>Cao — phân khúc &gt; 30 tỷ tại Đà Lạt khan hiếm.</li>
            <li><span>Khuyến nghị</span>★ ★ ★ ★ ★ — phù hợp nghỉ dưỡng & tích sản dài hạn.</li>
          </ul>
        </div>

        <div className="ed-footer">
          <button className="ed-btn ed-btn-primary">Đặt lịch xem nhà</button>
          <button className="ed-btn ed-btn-ghost">Tải brochure PDF</button>
        </div>
      </div>

      <style>{`
        .ed-card {
          width: 1100px;
          display: grid;
          grid-template-columns: 460px 1fr;
          background: #f6f1e8;
          color: #1a1714;
          font-family: 'Manrope', sans-serif;
          font-feature-settings: 'ss01';
        }
        .ed-media {
          background: #1a1714;
          color: #f6f1e8;
          padding: 28px;
          display: flex;
          flex-direction: column;
          gap: 18px;
        }
        .ed-media-inner {
          flex: 1;
          background: #25201b;
          border: 1px solid #3a322a;
          aspect-ratio: 4 / 5;
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 18px;
        }
        .ed-media-stripes {
          position: absolute;
          inset: 0;
          background-image: repeating-linear-gradient(135deg,
            transparent 0 22px,
            rgba(196,162,108,0.05) 22px 23px);
          pointer-events: none;
        }
        .ed-media-label {
          display: flex;
          justify-content: space-between;
          font-family: 'JetBrains Mono', monospace;
          font-size: 9.5px;
          letter-spacing: 0.18em;
          color: #c4a26c;
          position: relative;
          z-index: 1;
        }
        .ed-media-caption {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.16em;
          color: #6b6055;
          text-align: center;
          position: relative;
          z-index: 1;
        }
        .ed-media-meta {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .ed-meta-row {
          display: flex;
          justify-content: space-between;
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.14em;
          padding-bottom: 6px;
          border-bottom: 1px solid #3a322a;
        }
        .ed-meta-k { color: #6b6055; }
        .ed-meta-v { color: #c4a26c; }

        .ed-body {
          padding: 44px 44px 36px;
          display: flex;
          flex-direction: column;
          gap: 18px;
        }
        .ed-eyebrow {
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 10.5px;
          letter-spacing: 0.22em;
          color: #6b6055;
          text-transform: uppercase;
        }
        .ed-dot {
          width: 6px; height: 6px;
          background: #b8884b;
          border-radius: 50%;
        }
        .ed-title {
          font-family: 'Cormorant Garamond', serif;
          font-weight: 400;
          font-size: 72px;
          line-height: 0.95;
          letter-spacing: -0.02em;
          margin: 0;
          color: #1a1714;
        }
        .ed-title em {
          font-style: italic;
          font-weight: 300;
          color: #8a6a3a;
        }
        .ed-price {
          display: flex;
          align-items: baseline;
          gap: 14px;
          margin-top: 4px;
        }
        .ed-price-num {
          font-family: 'Cormorant Garamond', serif;
          font-size: 46px;
          font-weight: 500;
          line-height: 1;
          color: #1a1714;
        }
        .ed-price-unit {
          font-size: 26px;
          font-weight: 400;
          color: #8a6a3a;
        }
        .ed-price-sub {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10.5px;
          letter-spacing: 0.14em;
          color: #6b6055;
        }
        .ed-divider {
          height: 1px;
          background: #d8cdb9;
          margin: 6px 0;
        }
        .ed-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          column-gap: 36px;
          row-gap: 22px;
        }
        .ed-cell-k {
          font-family: 'JetBrains Mono', monospace;
          font-size: 9.5px;
          letter-spacing: 0.22em;
          color: #8a6a3a;
          text-transform: uppercase;
          margin-bottom: 8px;
        }
        .ed-cell-v {
          font-size: 13.5px;
          line-height: 1.55;
          color: #2a241e;
        }
        .ed-cell-v strong {
          font-weight: 600;
          color: #1a1714;
        }

        .ed-section-h {
          font-family: 'Cormorant Garamond', serif;
          font-style: italic;
          font-weight: 400;
          font-size: 22px;
          color: #8a6a3a;
          margin-bottom: 8px;
        }
        .ed-section-p {
          font-size: 13.5px;
          line-height: 1.65;
          color: #2a241e;
          margin: 0;
          text-wrap: pretty;
        }
        .ed-bullets {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .ed-bullets li {
          font-size: 13.5px;
          line-height: 1.55;
          color: #2a241e;
          display: grid;
          grid-template-columns: 92px 1fr;
          gap: 14px;
        }
        .ed-bullets li span {
          font-family: 'JetBrains Mono', monospace;
          font-size: 9.5px;
          letter-spacing: 0.18em;
          color: #8a6a3a;
          text-transform: uppercase;
          padding-top: 3px;
        }
        .ed-footer {
          display: flex;
          gap: 10px;
          margin-top: 10px;
        }
        .ed-btn {
          font-family: 'Manrope', sans-serif;
          font-size: 12px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          padding: 14px 22px;
          border: 1px solid #1a1714;
          background: #1a1714;
          color: #f6f1e8;
          cursor: pointer;
          transition: all 0.2s;
        }
        .ed-btn:hover { background: #8a6a3a; border-color: #8a6a3a; }
        .ed-btn-ghost {
          background: transparent;
          color: #1a1714;
        }
        .ed-btn-ghost:hover { background: #1a1714; color: #f6f1e8; }
      `}</style>
    </div>
  );
}

window.EditorialCard = EditorialCard;
