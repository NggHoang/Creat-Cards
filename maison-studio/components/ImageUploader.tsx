'use client';

import { useRef, useState } from 'react';
import { createClient } from '@/lib/supabase/client';

interface Props {
  cardId: string;
  ownerId: string;
  /** Current public image URL displayed in the preview. */
  imageUrl: string;
  /** Called with { url, path } after a successful upload, or { url:'', path:null } when cleared. */
  onChange: (next: { url: string; path: string | null }) => void;
  /** Existing storage path (so we can delete the old object on replace/remove). */
  imagePath: string | null;
  onFlash?: (msg: string) => void;
}

export function ImageUploader({ cardId, ownerId, imageUrl, imagePath, onChange, onFlash }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [meta, setMeta] = useState<{ name: string; size: number } | null>(null);

  const pick = () => inputRef.current?.click();

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    if (!f.type.startsWith('image/')) {
      onFlash?.('File phải là ảnh');
      return;
    }
    if (f.size > 8 * 1024 * 1024) {
      onFlash?.('Ảnh quá lớn (giới hạn 8 MB)');
      return;
    }

    setBusy(true);
    try {
      const supabase = createClient();
      const ext = (f.name.split('.').pop() || 'jpg').toLowerCase();
      const path = `${ownerId}/${cardId}/${Date.now()}.${ext}`;

      const { error: upErr } = await supabase.storage
        .from('card-images')
        .upload(path, f, { upsert: false, contentType: f.type });
      if (upErr) throw upErr;

      // Delete previous object if any.
      if (imagePath && imagePath !== path) {
        await supabase.storage.from('card-images').remove([imagePath]);
      }

      // Bucket is private — use a long-lived signed URL for display.
      const { data: signed, error: signErr } = await supabase.storage
        .from('card-images')
        .createSignedUrl(path, 60 * 60 * 24 * 365);
      if (signErr) throw signErr;

      onChange({ url: signed.signedUrl, path });
      setMeta({ name: f.name, size: f.size });
      onFlash?.('Đã tải ảnh lên');
    } catch (err: any) {
      console.error(err);
      onFlash?.('Lỗi upload: ' + (err.message || 'không xác định'));
    } finally {
      setBusy(false);
    }
  };

  const clear = async () => {
    if (!imagePath) {
      onChange({ url: '', path: null });
      return;
    }
    setBusy(true);
    try {
      const supabase = createClient();
      await supabase.storage.from('card-images').remove([imagePath]);
      onChange({ url: '', path: null });
      setMeta(null);
      onFlash?.('Đã xóa ảnh');
    } finally {
      setBusy(false);
    }
  };

  const sizeKb = meta ? Math.round(meta.size / 1024) : null;

  return (
    <div className="img-up">
      {imageUrl ? (
        <>
          <div className="img-up-prev">
            <img src={imageUrl} alt="preview" />
          </div>
          <div className="img-up-row">
            <button type="button" className="t-btn" onClick={pick} disabled={busy}>
              {busy ? 'Đang tải…' : 'Đổi ảnh'}
            </button>
            <button type="button" className="t-btn ghost" onClick={clear} disabled={busy}>
              Xóa ảnh
            </button>
          </div>
          {meta && <div className="img-up-meta">{meta.name} · {sizeKb} KB</div>}
        </>
      ) : (
        <button type="button" className="img-up-empty" onClick={pick} disabled={busy}>
          <div className="img-up-icon">+</div>
          <div>{busy ? 'Đang tải…' : 'Chọn ảnh từ máy'}</div>
        </button>
      )}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={handleFile}
      />
    </div>
  );
}
