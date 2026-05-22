'use client';

import type { CardData } from '@/lib/types';
import { ImageUploader } from './ImageUploader';

interface Props {
  cardId: string;
  ownerId: string;
  data: CardData;
  imagePath: string | null;
  setData: (updater: (d: CardData) => CardData) => void;
  setImagePath: (path: string | null) => void;
  flash?: (msg: string) => void;
}

export function StudioForm({ cardId, ownerId, data, imagePath, setData, setImagePath, flash }: Props) {
  const set = <K extends keyof CardData>(k: K) => (v: CardData[K]) =>
    setData((d) => ({ ...d, [k]: v }));

  const setAnalysis = (i: number, field: 'label' | 'text' | 'score', v: string) =>
    setData((d) => ({
      ...d,
      analysis: d.analysis.map((a, j) =>
        j === i ? { ...a, [field]: field === 'score' ? Number(v) : v } : a,
      ),
    }));

  return (
    <>
      <Section title="01 — Thông tin chung">
        <Field label="Tên sản phẩm">
          <Input value={data.name} onChange={set('name')} />
        </Field>
        <Field
          label="Phần in nghiêng (highlight)"
          hint="Một phần trong tên sẽ in nghiêng + đổi màu. Để trống nếu không cần."
        >
          <Input value={data.highlight} onChange={set('highlight')} />
        </Field>
        <Field
          label="Phân loại (eyebrow)"
          hint="Dòng phân loại in hoa, phía trên tên sản phẩm."
        >
          <Input value={data.eyebrow} onChange={set('eyebrow')} />
        </Field>
        <Field label="Slogan / tagline">
          <Input value={data.tagline} onChange={set('tagline')} />
        </Field>
        <Field label="Mã tham chiếu">
          <Input value={data.reference} onChange={set('reference')} />
        </Field>
      </Section>

      <Section title="02 — Hình ảnh sản phẩm">
        <Field
          label="Ảnh mặt tiền / hero"
          hint="JPG · PNG · WebP. Tỉ lệ đẹp: 16:9 (Portrait) hoặc 21:9 (Noir). Lưu trên Supabase Storage."
        >
          <ImageUploader
            cardId={cardId}
            ownerId={ownerId}
            imageUrl={data.imageUrl}
            imagePath={imagePath}
            onChange={({ url, path }) => {
              setData((d) => ({ ...d, imageUrl: url }));
              setImagePath(path);
            }}
            onFlash={flash}
          />
        </Field>
      </Section>

      <Section title="03 — Vị trí">
        <Field label="Địa chỉ — dòng 1">
          <Input value={data.address1} onChange={set('address1')} />
        </Field>
        <Field label="Địa chỉ — dòng 2">
          <Input value={data.address2} onChange={set('address2')} />
        </Field>
      </Section>

      <Section title="04 — Diện tích & giá">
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

      <Section title="05 — Pháp lý">
        <Field label="Dòng 1">
          <Input value={data.legalLine1} onChange={set('legalLine1')} />
        </Field>
        <Field label="Dòng 2">
          <Input value={data.legalLine2} onChange={set('legalLine2')} />
        </Field>
      </Section>

      <Section title="06 — SĐT Sale">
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

      <Section title="07 — Mô tả sản phẩm">
        <Field
          label="Đoạn mô tả"
          hint="3–4 câu, tập trung chất liệu / không gian / bối cảnh."
        >
          <TextArea value={data.description} onChange={set('description')} rows={6} />
        </Field>
      </Section>

      <Section title="08 — Phân tích & đánh giá">
        {data.analysis.map((row, i) => (
          <div className="anl-row" key={i}>
            <div className="anl-row-h">
              <Input value={row.label} onChange={(v) => setAnalysis(i, 'label', v)} />
              <div className="anl-score">
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="10"
                  value={row.score}
                  onChange={(e) => setAnalysis(i, 'score', e.target.value)}
                  className="inp inp-score"
                />
                <span>/10</span>
              </div>
            </div>
            <Input value={row.text} onChange={(v) => setAnalysis(i, 'text', v)} />
          </div>
        ))}
      </Section>

      <Section title="09 — Thương hiệu">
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
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="sec">
      <div className="sec-h">
        <span>{title}</span>
      </div>
      {children}
    </div>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="fld">
      <div className="fld-h">
        <label className="fld-l">{label}</label>
      </div>
      {children}
      {hint && <div className="fld-hint">{hint}</div>}
    </div>
  );
}

function Input({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return <input className="inp" value={value} onChange={(e) => onChange(e.target.value)} />;
}

function TextArea({
  value,
  onChange,
  rows = 4,
}: {
  value: string;
  onChange: (v: string) => void;
  rows?: number;
}) {
  return (
    <textarea
      className="inp ta"
      rows={rows}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
