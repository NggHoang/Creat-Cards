/* global React */

function NoirCard({ d }) {
  const data = d || window.DEFAULT_CARD_DATA;
  const nameParts = (() => {
    if (!data.highlight) return [data.name, ""];
    const idx = data.name.indexOf(data.highlight);
    if (idx < 0) return [data.name, ""];
    return [data.name.slice(0, idx), data.highlight, data.name.slice(idx + data.highlight.length)];
  })();

  return (
    <div className="nr-card">
      <div className="nr-grain"></div>
      <div className="nr-inner">
        <div className="nr-top">
          <div className="nr-mono">
            <div className="nr-mono-l">PRIVATE COLLECTION</div>
            <div className="nr-mono-r">{data.reference}</div>
          </div>
          <div className="nr-rule-gold"></div>
        </div>

        <div className="nr-hero">
          <div className="nr-hero-media">
            <div className="nr-hero-stripes"></div>
            <div className="nr-hero-cap">[ ẢNH ÁNH ĐÊM — 21 : 9 ]</div>
            <div className="nr-hero-badge">
              <div className="nr-hero-badge-n">{data.price}</div>
              <div className="nr-hero-badge-u">{data.priceUnit.toUpperCase()} ₫</div>
            </div>
          </div>
        </div>

        <div className="nr-headline">
          <div className="nr-eyebrow">{data.eyebrow}</div>
          <h1 className="nr-title">
            {nameParts[0]}
            {nameParts[1] && <span className="nr-gold">{nameParts[1]}</span>}
            {nameParts[2]}
          </h1>
          <div className="nr-sub">{data.tagline}</div>
        </div>

        <div className="nr-gridtop">
          <div className="nr-cell">
            <div className="nr-cell-k">VỊ TRÍ</div>
            <div className="nr-cell-v">{data.address1}<br/>{data.address2}</div>
          </div>
          <div className="nr-cell">
            <div className="nr-cell-k">DIỆN TÍCH</div>
            <div className="nr-cell-v">{data.area} m² sàn / {data.plot} m² đất<br/>{data.floors} tầng · {data.bedrooms} phòng ngủ</div>
          </div>
          <div className="nr-cell">
            <div className="nr-cell-k">PHÁP LÝ</div>
            <div className="nr-cell-v">{data.legalLine1}<br/>{data.legalLine2}</div>
          </div>
          <div className="nr-cell">
            <div className="nr-cell-k">LIÊN HỆ</div>
            <div className="nr-cell-v">
              <span className="nr-gold">{data.salePhone}</span><br/>
              {data.saleName} — Sale
            </div>
          </div>
        </div>

        <div className="nr-rule-gold"></div>

        <div className="nr-twocol">
          <div className="nr-col">
            <div className="nr-h">— Mô tả</div>
            <p className="nr-p">{data.description}</p>
          </div>
          <div className="nr-col">
            <div className="nr-h">— Phân tích đánh giá</div>
            <ul className="nr-list">
              {data.analysis.map((a, i) => (
                <li key={i}>
                  <span className="nr-list-k">{a.label.toUpperCase()}</span>
                  <span className="nr-list-v">{a.text} · <span className="nr-gold">{a.score.toFixed(1)}/10</span></span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="nr-rule-gold"></div>

        <div className="nr-foot">
          <div className="nr-foot-l">
            <div className="nr-foot-brand">{data.brandName}</div>
            <div className="nr-foot-tag">{data.brandTag}</div>
          </div>
          <div className="nr-foot-r">
            <button className="nr-btn">Đặt lịch xem riêng tư →</button>
          </div>
        </div>
      </div>

      <style>{`
        .nr-card {
          width: 820px;
          background: #0c0a08;
          color: #e8dec4;
          font-family: 'Manrope', sans-serif;
          position: relative;
          overflow: hidden;
        }
        .nr-grain {
          position: absolute; inset: 0;
          background-image:
            radial-gradient(ellipse at 20% 0%, rgba(184,144,85,0.08), transparent 50%),
            radial-gradient(ellipse at 80% 100%, rgba(184,144,85,0.06), transparent 50%);
          pointer-events: none;
        }
        .nr-inner {
          position: relative; padding: 32px 36px 28px;
          display: flex; flex-direction: column; gap: 18px;
        }
        .nr-mono {
          display: flex; justify-content: space-between;
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px; letter-spacing: 0.24em; color: #8a7252;
        }
        .nr-rule-gold {
          height: 1px;
          background: linear-gradient(90deg, transparent, #8a6a3a 18%, #b89055 50%, #8a6a3a 82%, transparent);
        }
        .nr-hero-media { aspect-ratio: 21/9; background: #110d0a; position: relative; overflow: hidden; border: 1px solid #25201a; }
        .nr-hero-stripes {
          position: absolute; inset: 0;
          background-image: repeating-linear-gradient(110deg, #0e0b08 0 32px, #14100c 32px 33px);
        }
        .nr-hero-cap {
          position: absolute; inset: 0; display: grid; place-items: center;
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px; letter-spacing: 0.22em; color: #4a4032;
        }
        .nr-hero-badge {
          position: absolute; bottom: 18px; right: 22px;
          background: rgba(12,10,8,0.85);
          backdrop-filter: blur(8px);
          border: 1px solid #8a6a3a;
          padding: 12px 18px;
          display: flex; align-items: baseline; gap: 8px;
        }
        .nr-hero-badge-n {
          font-family: 'Cormorant Garamond', serif;
          font-size: 32px; font-weight: 500; color: #e8dec4; line-height: 1;
        }
        .nr-hero-badge-u {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px; letter-spacing: 0.2em; color: #b89055;
        }

        .nr-headline { text-align: center; padding: 12px 0 6px; }
        .nr-eyebrow {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px; letter-spacing: 0.32em; color: #8a7252; margin-bottom: 14px;
        }
        .nr-title {
          font-family: 'Cormorant Garamond', serif;
          font-weight: 300; font-size: 92px; line-height: 0.9;
          letter-spacing: -0.01em; margin: 0; color: #f0e6cc;
        }
        .nr-gold { color: #c8a061; font-style: italic; }
        .nr-sub {
          font-family: 'Cormorant Garamond', serif; font-style: italic;
          font-size: 17px; color: #8a7252; margin-top: 12px;
        }

        .nr-gridtop { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0; margin-top: 4px; }
        .nr-cell { padding: 6px 18px 6px 0; border-right: 1px solid #25201a; }
        .nr-cell:nth-child(2), .nr-cell:nth-child(3), .nr-cell:nth-child(4) { padding-left: 18px; }
        .nr-cell:last-child { border-right: none; }
        .nr-cell-k {
          font-family: 'JetBrains Mono', monospace;
          font-size: 9.5px; letter-spacing: 0.22em; color: #8a7252; margin-bottom: 10px;
        }
        .nr-cell-v { font-size: 12.5px; line-height: 1.5; color: #d4c69e; }

        .nr-twocol { display: grid; grid-template-columns: 1fr 1fr; gap: 36px; }
        .nr-h {
          font-family: 'Cormorant Garamond', serif; font-style: italic;
          font-size: 20px; color: #c8a061; margin-bottom: 12px;
        }
        .nr-p { font-size: 13px; line-height: 1.7; color: #c4b894; margin: 0; text-wrap: pretty; }
        .nr-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 9px; }
        .nr-list li {
          display: grid; grid-template-columns: 92px 1fr; gap: 12px;
          font-size: 12.5px; color: #c4b894; line-height: 1.5;
        }
        .nr-list-k {
          font-family: 'JetBrains Mono', monospace;
          font-size: 9.5px; letter-spacing: 0.2em; color: #8a7252; padding-top: 3px;
        }
        .nr-foot { display: flex; justify-content: space-between; align-items: center; margin-top: 4px; }
        .nr-foot-brand {
          font-family: 'Cormorant Garamond', serif; font-style: italic;
          font-size: 20px; color: #e8dec4; letter-spacing: 0.06em;
        }
        .nr-foot-tag {
          font-family: 'JetBrains Mono', monospace;
          font-size: 9.5px; letter-spacing: 0.18em; color: #8a7252; margin-top: 2px;
        }
        .nr-btn {
          background: transparent; border: 1px solid #c8a061; color: #c8a061;
          font-family: 'JetBrains Mono', monospace;
          font-size: 10.5px; letter-spacing: 0.22em;
          padding: 14px 22px; text-transform: uppercase; cursor: pointer; transition: all 0.25s;
        }
        .nr-btn:hover { background: #c8a061; color: #0c0a08; }
      `}</style>
    </div>
  );
}

window.NoirCard = NoirCard;
