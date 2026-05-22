import type { CardData } from '@/lib/types';

export function PortraitCard({ d }: { d: CardData }) {
  const nameParts = splitName(d.name, d.highlight);

  return (
    <div className="pt-card">
      <div className="pt-header">
        <div className="pt-brand">
          <div className="pt-brand-mark">{d.brandShort}</div>
          <div className="pt-brand-name">
            <div>{d.brandName}</div>
            <div className="pt-brand-sub">{d.brandTag}</div>
          </div>
        </div>
        <div className="pt-ref">{d.reference}</div>
      </div>

      <div className="pt-media">
        {d.imageUrl ? (
          <img className="pt-media-img" src={d.imageUrl} alt={d.name} crossOrigin="anonymous" />
        ) : (
          <>
            <div className="pt-stripes" />
            <div className="pt-media-caption">ẢNH MẶT TIỀN — 16 : 9</div>
          </>
        )}
        <div className="pt-media-tag">★ NEW LISTING</div>
        <div className="pt-media-corner tl" />
        <div className="pt-media-corner tr" />
        <div className="pt-media-corner bl" />
        <div className="pt-media-corner br" />
      </div>

      <div className="pt-title-row">
        <div className="pt-eyebrow">{d.eyebrow}</div>
        <h1 className="pt-title">
          {nameParts[0]}
          {nameParts[1] && <em>{nameParts[1]}</em>}
          {nameParts[2]}
        </h1>
        <div className="pt-loc">{d.address1} · {d.address2}</div>
      </div>

      <div className="pt-rule" />

      <div className="pt-stats">
        <Stat n={d.area} u="m²" k="Diện tích sàn" />
        <Stat n={d.bedrooms} u="PN" k="Phòng ngủ" />
        <Stat n={d.price} u={d.priceUnit} k="Giá bán" />
        <Stat n={d.floors} u="F" k="Số tầng" />
      </div>

      <div className="pt-rule" />

      <div className="pt-info">
        <InfoRow k="PHÁP LÝ" v={`${d.legalLine1} · ${d.legalLine2}`} />
        <InfoRow k="DIỆN TÍCH ĐẤT" v={`${d.plot} m² · ${d.floors} tầng · ${d.bedrooms} phòng ngủ`} />
        <InfoRow k="ĐỊA CHỈ" v={`${d.address1}, ${d.address2}`} />
      </div>

      <div className="pt-rule" />

      <div className="pt-desc">
        <div className="pt-section-h">Mô tả sản phẩm</div>
        <p>{d.description}</p>
      </div>

      <div className="pt-analysis">
        <div className="pt-section-h">Phân tích &amp; đánh giá</div>
        <div className="pt-anl-grid">
          {d.analysis.map((a, i) => (
            <div className="pt-anl" key={i}>
              <div className="pt-anl-h">{a.label}</div>
              <div className="pt-anl-bar">
                <div style={{ width: `${(a.score / 10) * 100}%` }} />
              </div>
              <div className="pt-anl-v">{a.score.toFixed(1)} / 10 · {a.text}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-rule" />

      <div className="pt-contact">
        <div className="pt-contact-l">
          <div className="pt-contact-name">{d.saleName}</div>
          <div className="pt-contact-role">{d.saleRole}</div>
        </div>
        <div className="pt-contact-r">
          <div className="pt-contact-phone">{d.salePhone}</div>
          <div className="pt-contact-mail">{d.saleEmail}</div>
        </div>
      </div>

      <style>{CSS}</style>
    </div>
  );
}

function Stat({ n, u, k }: { n: string; u: string; k: string }) {
  return (
    <div className="pt-stat">
      <div><span className="pt-stat-n">{n}</span><span className="pt-stat-u">{u}</span></div>
      <div className="pt-stat-k">{k}</div>
    </div>
  );
}

function InfoRow({ k, v }: { k: string; v: string }) {
  return (
    <div className="pt-info-row">
      <div className="pt-info-k">{k}</div>
      <div className="pt-info-v">{v}</div>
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
.pt-card {
  width: 520px;
  background: #faf7f1;
  color: #1f1c18;
  font-family: 'Manrope', sans-serif;
  padding: 36px 36px 30px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  border: 1px solid #e1d8c5;
}
.pt-header { display: flex; justify-content: space-between; align-items: flex-start; }
.pt-brand { display: flex; align-items: center; gap: 12px; }
.pt-brand-mark {
  width: 40px; height: 40px;
  border: 1px solid #1f1c18;
  display: grid; place-items: center;
  font-family: 'Cormorant Garamond', serif;
  font-size: 16px; font-style: italic; letter-spacing: 0.02em;
  flex-shrink: 0;
}
.pt-brand-name {
  font-family: 'JetBrains Mono', monospace;
  font-size: 10px; letter-spacing: 0.16em; line-height: 1.3;
}
.pt-brand-sub { color: #8a7e6a; margin-top: 2px; }
.pt-ref {
  font-family: 'JetBrains Mono', monospace;
  font-size: 10px; letter-spacing: 0.16em; color: #8a7e6a;
}
.pt-media { aspect-ratio: 16/9; background: #2a2419; position: relative; overflow: hidden; }
.pt-media-img {
  position: absolute; inset: 0;
  width: 100%; height: 100%;
  object-fit: cover;
  display: block;
  z-index: 0;
}
.pt-stripes {
  position: absolute; inset: 0;
  background-image: repeating-linear-gradient(120deg, #2a2419 0 26px, #322a1d 26px 27px);
}
.pt-media-tag {
  position: absolute; top: 14px; left: 14px;
  background: #b89055; color: #1f1c18;
  font-family: 'JetBrains Mono', monospace;
  font-size: 9.5px; letter-spacing: 0.18em;
  padding: 6px 10px; z-index: 2;
}
.pt-media-caption {
  position: absolute; inset: 0; display: grid; place-items: center;
  font-family: 'JetBrains Mono', monospace;
  font-size: 10px; letter-spacing: 0.2em; color: #6b5f4a; z-index: 1;
}
.pt-media-corner { position: absolute; width: 14px; height: 14px; border: 1px solid #b89055; z-index: 2; }
.pt-media-corner.tl { top: 10px; left: 10px; border-right: none; border-bottom: none; }
.pt-media-corner.tr { top: 10px; right: 10px; border-left: none; border-bottom: none; }
.pt-media-corner.bl { bottom: 10px; left: 10px; border-right: none; border-top: none; }
.pt-media-corner.br { bottom: 10px; right: 10px; border-left: none; border-top: none; }
.pt-title-row { display: flex; flex-direction: column; gap: 8px; }
.pt-eyebrow {
  font-family: 'JetBrains Mono', monospace;
  font-size: 10px; letter-spacing: 0.22em; color: #8a6a3a;
}
.pt-title {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 400; font-size: 44px; line-height: 1;
  letter-spacing: -0.015em; margin: 0;
}
.pt-title em { font-style: italic; font-weight: 300; color: #8a6a3a; }
.pt-loc { font-size: 12.5px; color: #4a4239; line-height: 1.5; }
.pt-rule { height: 1px; background: #d8cdb5; }
.pt-stats { display: grid; grid-template-columns: repeat(4, 1fr); }
.pt-stat {
  display: flex; flex-direction: column; align-items: flex-start;
  padding: 4px 0 4px 12px; position: relative;
}
.pt-stat:first-child { padding-left: 0; }
.pt-stat + .pt-stat::before {
  content: ''; position: absolute; left: 0; top: 6px; bottom: 6px; width: 1px; background: #d8cdb5;
}
.pt-stat-n {
  font-family: 'Cormorant Garamond', serif;
  font-size: 38px; font-weight: 500; line-height: 1; color: #1f1c18;
}
.pt-stat-u {
  font-family: 'Cormorant Garamond', serif;
  font-size: 18px; font-style: italic; color: #8a6a3a; margin-left: 4px;
}
.pt-stat-k {
  font-family: 'JetBrains Mono', monospace;
  font-size: 9px; letter-spacing: 0.18em; color: #8a7e6a; margin-top: 8px;
}
.pt-info { display: flex; flex-direction: column; gap: 10px; }
.pt-info-row { display: grid; grid-template-columns: 110px 1fr; gap: 18px; align-items: baseline; }
.pt-info-k {
  font-family: 'JetBrains Mono', monospace;
  font-size: 9.5px; letter-spacing: 0.2em; color: #8a6a3a;
}
.pt-info-v { font-size: 12.5px; line-height: 1.55; color: #2a251e; }
.pt-section-h {
  font-family: 'Cormorant Garamond', serif; font-style: italic;
  font-size: 19px; color: #8a6a3a; margin-bottom: 8px;
}
.pt-desc p { margin: 0; font-size: 12.5px; line-height: 1.65; color: #2a251e; text-wrap: pretty; }
.pt-anl-grid { display: grid; grid-template-columns: 1fr 1fr; column-gap: 28px; row-gap: 14px; }
.pt-anl-h {
  font-family: 'JetBrains Mono', monospace;
  font-size: 9.5px; letter-spacing: 0.18em; color: #4a4239; margin-bottom: 6px;
}
.pt-anl-bar { height: 2px; background: #e8dec4; position: relative; margin-bottom: 6px; }
.pt-anl-bar div { height: 100%; background: #8a6a3a; }
.pt-anl-v {
  font-family: 'JetBrains Mono', monospace;
  font-size: 9.5px; letter-spacing: 0.1em; color: #6b6055;
}
.pt-contact { display: flex; justify-content: space-between; align-items: flex-end; margin-top: 4px; }
.pt-contact-name {
  font-family: 'Cormorant Garamond', serif; font-size: 22px; font-style: italic; color: #1f1c18;
}
.pt-contact-role {
  font-family: 'JetBrains Mono', monospace;
  font-size: 9.5px; letter-spacing: 0.14em; color: #8a7e6a; margin-top: 2px;
}
.pt-contact-r { text-align: right; }
.pt-contact-phone {
  font-family: 'Cormorant Garamond', serif; font-size: 24px; font-weight: 500;
  color: #8a6a3a; letter-spacing: 0.02em;
}
.pt-contact-mail {
  font-family: 'JetBrains Mono', monospace;
  font-size: 9.5px; letter-spacing: 0.14em; color: #8a7e6a; margin-top: 2px;
}
`;
