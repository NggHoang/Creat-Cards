/* global React */
const { useState } = React;

// ─────────────────────────────────────────────────────────────
// Form primitives
// ─────────────────────────────────────────────────────────────
function Field({ label, hint, children, action }) {
  return (
    <div className="fld">
      <div className="fld-h">
        <label className="fld-l">{label}</label>
        {action}
      </div>
      {children}
      {hint && <div className="fld-hint">{hint}</div>}
    </div>
  );
}

function Input({ value, onChange, ...rest }) {
  return <input className="inp" value={value} onChange={e => onChange(e.target.value)} {...rest} />;
}
function TextArea({ value, onChange, rows = 4 }) {
  return <textarea className="inp ta" rows={rows} value={value} onChange={e => onChange(e.target.value)} />;
}

function AiButton({ busy, label = "AI viết hộ", onClick }) {
  return (
    <button className={"ai-btn" + (busy ? " busy" : "")} onClick={onClick} disabled={busy} type="button">
      <span className="ai-spark">✦</span>
      {busy ? "đang viết…" : label}
    </button>
  );
}

function Section({ title, action, children }) {
  return (
    <div className="sec">
      <div className="sec-h">
        <span>{title}</span>
        {action}
      </div>
      {children}
    </div>
  );
}

window.StudioForm = function StudioForm({ data, setData, busy, setBusy, flash }) {
  const set = (k) => (v) => setData(d => ({ ...d, [k]: v }));
  const setAnalysis = (i, field, v) => setData(d => ({
    ...d,
    analysis: d.analysis.map((a, j) => j === i ? { ...a, [field]: field === 'score' ? Number(v) : v } : a)
  }));
  const AI = window.RealEstateAI;

  const runAi = async (key, fn) => {
    setBusy(key);
    try { await fn(); } catch (e) { flash('Lỗi AI: ' + (e.message || 'không kết nối được')); }
    finally { setBusy(null); }
  };

  const aiDescribe = () => runAi('describe', async () => {
    set('description')(await AI.describe(data));
    flash('Đã tạo mô tả mới');
  });
  const aiTagline = () => runAi('tagline', async () => {
    set('tagline')(await AI.tagline(data));
    flash('Đã tạo slogan mới');
  });
  const aiAnalysis = () => runAi('analysis', async () => {
    const arr = await AI.analysis(data);
    setData(d => ({ ...d, analysis: arr }));
    flash('Đã tạo phân tích mới');
  });
  const aiFillAll = () => runAi('fillall', async () => {
    const seed = prompt('Mô tả ngắn về sản phẩm bạn muốn AI tạo (để trống = ngẫu nhiên):', '');
    if (seed === null) { setBusy(null); return; }
    const obj = await AI.fillAll(seed);
    setData(d => ({ ...d, ...obj }));
    flash('Đã tạo dữ liệu mẫu mới');
  });

  return (
    <>
      <Section
        title="01 — Thông tin chung"
        action={<AiButton busy={busy === 'fillall'} onClick={aiFillAll} label="AI tạo toàn bộ" />}
      >
        <Field label="Tên sản phẩm">
          <Input value={data.name} onChange={set('name')} />
        </Field>
        <Field label="Phần in nghiêng (highlight)" hint="Một phần trong tên sẽ in nghiêng + đổi màu. Để trống nếu không cần.">
          <Input value={data.highlight} onChange={set('highlight')} />
        </Field>
        <Field label="Phân loại (eyebrow)" hint="Dòng phân loại in hoa, phía trên tên sản phẩm.">
          <Input value={data.eyebrow} onChange={set('eyebrow')} />
        </Field>
        <Field
          label="Slogan / tagline"
          action={<AiButton busy={busy === 'tagline'} onClick={aiTagline} label="AI gợi ý" />}
        >
          <Input value={data.tagline} onChange={set('tagline')} />
        </Field>
        <Field label="Mã tham chiếu">
          <Input value={data.reference} onChange={set('reference')} />
        </Field>
      </Section>

      <Section title="02 — Vị trí">
        <Field label="Địa chỉ — dòng 1">
          <Input value={data.address1} onChange={set('address1')} />
        </Field>
        <Field label="Địa chỉ — dòng 2">
          <Input value={data.address2} onChange={set('address2')} />
        </Field>
      </Section>

      <Section title="03 — Diện tích & giá">
        <div className="grid2">
          <Field label="Sàn xây dựng (m²)">
            <Input value={data.area} onChange={set('area')} />
          </Field>
          <Field label="Diện tích đất (m²)">
            <Input value={data.plot} onChange={set('plot')} />
          </Field>
          <Field label="Số tầng">
            <Input value={data.floors} onChange={set('floors')} />
          </Field>
          <Field label="Phòng ngủ">
            <Input value={data.bedrooms} onChange={set('bedrooms')} />
          </Field>
          <Field label="Giá">
            <Input value={data.price} onChange={set('price')} />
          </Field>
          <Field label="Đơn vị giá">
            <Input value={data.priceUnit} onChange={set('priceUnit')} />
          </Field>
        </div>
      </Section>

      <Section title="04 — Pháp lý">
        <Field label="Dòng 1">
          <Input value={data.legalLine1} onChange={set('legalLine1')} />
        </Field>
        <Field label="Dòng 2">
          <Input value={data.legalLine2} onChange={set('legalLine2')} />
        </Field>
      </Section>

      <Section title="05 — SĐT Sale">
        <Field label="Họ tên nhân viên">
          <Input value={data.saleName} onChange={set('saleName')} />
        </Field>
        <Field label="Chức danh">
          <Input value={data.saleRole} onChange={set('saleRole')} />
        </Field>
        <Field label="Số điện thoại">
          <Input value={data.salePhone} onChange={set('salePhone')} />
        </Field>
        <Field label="Email">
          <Input value={data.saleEmail} onChange={set('saleEmail')} />
        </Field>
      </Section>

      <Section title="06 — Mô tả sản phẩm">
        <Field
          label="Đoạn mô tả"
          hint="3–4 câu, tập trung chất liệu / không gian / bối cảnh."
          action={<AiButton busy={busy === 'describe'} onClick={aiDescribe} />}
        >
          <TextArea value={data.description} onChange={set('description')} rows={6} />
        </Field>
      </Section>

      <Section
        title="07 — Phân tích & đánh giá"
        action={<AiButton busy={busy === 'analysis'} onClick={aiAnalysis} label="AI phân tích" />}
      >
        {data.analysis.map((row, i) => (
          <div className="anl-row" key={i}>
            <div className="anl-row-h">
              <Input value={row.label} onChange={v => setAnalysis(i, 'label', v)} />
              <div className="anl-score">
                <input
                  type="number" step="0.1" min="0" max="10"
                  value={row.score}
                  onChange={e => setAnalysis(i, 'score', e.target.value)}
                  className="inp inp-score"
                />
                <span>/10</span>
              </div>
            </div>
            <Input value={row.text} onChange={v => setAnalysis(i, 'text', v)} />
          </div>
        ))}
      </Section>

      <Section title="08 — Thương hiệu">
        <Field label="Ký hiệu ngắn (logo)">
          <Input value={data.brandShort} onChange={set('brandShort')} />
        </Field>
        <Field label="Tên thương hiệu">
          <Input value={data.brandName} onChange={set('brandName')} />
        </Field>
        <Field label="Tagline thương hiệu">
          <Input value={data.brandTag} onChange={set('brandTag')} />
        </Field>
      </Section>
    </>
  );
};
