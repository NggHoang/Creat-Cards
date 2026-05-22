import type { CardData } from '@/lib/types';

export function NoirCard({ d }: { d: CardData }) {
  const nameParts = splitName(d.name, d.highlight);

  return (
    <div className="nr-card">
      <div className="nr-grain" />
      <div className="nr-inner">
        <div className="nr-top">
          <div className="nr-mono">
            <div className="nr-mono-l">PRIVATE COLLECTION</div>
            <div className="nr-mono-r">{d.reference}</div>
          </div>
          <div className="nr-rule-gold" />
        </div>

        <div className="nr-hero">
          <div className="nr-hero-media">
            {d.imageUrl ? (
              <img className="nr-hero-img" src={d.imageUrl} alt={d.name} crossOrigin="anonymous" />
            ) : (
              <>
                <div className="nr-hero-stripes" />
                <div className="nr-hero-cap">[ ẢNH ÁNH ĐÊM — 21 : 9 ]</div>
              </>
            )}
            <div className="nr-hero-badge">
              <div className="nr-hero-badge-n">{d.price}</div>
              <div className="nr-hero-badge-u">{d.priceUnit.toUpperCase()} ₫</div>
            </div>
          </div>
        </div>

        <div className="nr-headline">
          <div className="nr-eyebrow">{d.eyebrow}</div>
          <h1 className="nr-title">
            {nameParts[0]}
            {nameParts[1] && <span className="nr-gold">{nameParts[1]}</span>}
            {nameParts[2]}
          </h1>
          <div className="nr-sub">{d.tagline}</div>
        </div>

        <div className="nr-gridtop">
          <Cell k="VỊ TRÍ">{d.address1}<br />{d.address2}</Cell>
          <Cell k="DIỆN TÍCH">{d.area} m² sàn / {d.plot} m² đất<br />{d.floors} tầng · {d.bedrooms} phòng ngủ</Cell>
          <Cell k="PHÁP LÝ">{d.legalLine1}<br />{d.legalLine2}</Cell>
          <Cell k="LIÊN HỆ"><span className="nr-gold">{d.salePhone}</span><br />{d.saleName} — Sale</Cell>
        </div>

        <div className="nr-rule-gold" />

        <div className="nr-twocol">
          <div className="nr-col">
            <div className="nr-h">— Mô tả</div>
            <p className="nr-p">{d.description}</p>
          </div>
          <div className="nr-col">
            <div className="nr-h">— Phân tích đánh giá</div>
            <ul className="nr-list">
              {d.analysis.map((a, i) => (
                <li key={i}>
                  <span className="nr-list-k">{a.label.toUpperCase()}</span>
                  <span className="nr-list-v">
                    {a.text} · <span className="nr-gold">{a.score.toFixed(1)}/10</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="nr-rule-gold" />

        <div className="nr-foot">
          <div className="nr-foot-l">
            <div className="nr-foot-brand">{d.brandName}</div>
            <div className="nr-foot-tag">{d.brandTag}</div>
          </div>
          <div className="nr-foot-r">
            <button type="button" className="nr-btn">Đặt lịch xem riêng tư →</button>
          </div>
        </div>
      </div>

      <style>{CSS}</style>
    </div>
  );
}

function Cell({ k, children }: { k: string; children: React.ReactNode }) {
  return (
    <div className="nr-cell">
      <div className="nr-cell-k">{k}</div>
      <div className="nr-cell-v">{children}</div>
    </div>
  );
}

function splitName(name: string, highlight: string): [string, string, string] {
  if (!highlight) return [name, '', ''];
  const idx = name.indexOf(highlight);
  if (idx < 0) return [name, '', ''];
  return [name.slice(0, idx), highlight, name.slice(idx + highlight.length)];
}

const CSS = `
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
.nr-hero-img {
  position: absolute; inset: 0;
  width: 100%; height: 100%;
  object-fit: cover;
  display: block;
  z-index: 0;
}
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
  z-index: 2;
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
`;
