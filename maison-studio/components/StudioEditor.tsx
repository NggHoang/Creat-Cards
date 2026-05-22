'use client';

import { useCallback, useEffect, useRef, useState, useTransition } from 'react';
import Link from 'next/link';
import type { CardData, ViewMode } from '@/lib/types';
import { PortraitCard } from './PortraitCard';
import { NoirCard } from './NoirCard';
import { StudioForm } from './StudioForm';
import { saveCard, deleteCard } from '@/app/cards/[id]/actions';

interface Props {
  cardId: string;
  ownerId: string;
  ownerEmail: string;
  initialData: CardData;
  initialImagePath: string | null;
}

type SaveState = 'idle' | 'saving' | 'saved' | 'error';

export function StudioEditor({
  cardId,
  ownerId,
  ownerEmail,
  initialData,
  initialImagePath,
}: Props) {
  const [data, setData] = useState<CardData>(initialData);
  const [imagePath, setImagePath] = useState<string | null>(initialImagePath);
  const [view, setView] = useState<ViewMode>(() => {
    if (typeof window === 'undefined') return 'both';
    return (localStorage.getItem('card_view') as ViewMode | null) ?? 'both';
  });
  const [saveState, setSaveState] = useState<SaveState>('idle');
  const [toast, setToast] = useState<string | null>(null);
  const [downloading, setDownloading] = useState(false);
  const [, startTransition] = useTransition();

  const flash = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2200);
  }, []);

  useEffect(() => {
    localStorage.setItem('card_view', view);
  }, [view]);

  // Debounced autosave.
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (saveTimer.current) clearTimeout(saveTimer.current);
    setSaveState('saving');
    saveTimer.current = setTimeout(async () => {
      const result = await saveCard(cardId, data, imagePath);
      if (result.ok) {
        setSaveState('saved');
        setTimeout(() => setSaveState((s) => (s === 'saved' ? 'idle' : s)), 1400);
      } else {
        setSaveState('error');
        flash('Lỗi lưu: ' + (result.error || ''));
      }
    }, 700);
    return () => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
    };
  }, [cardId, data, imagePath, flash]);

  const handleDelete = () => {
    if (!confirm('Xóa thẻ bài này? Không thể hoàn tác.')) return;
    startTransition(async () => {
      await deleteCard(cardId);
    });
  };

  const slugName = () =>
    (data.name || 'card')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/đ/g, 'd')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'card';

  const downloadImages = async () => {
    const { default: html2canvas } = await import('html2canvas');
    setDownloading(true);
    try {
      if (document.fonts?.ready) await document.fonts.ready;
      const hosts = Array.from(
        document.querySelectorAll<HTMLElement>('.preview-stage .card-host'),
      );
      if (hosts.length === 0) {
        flash('Không có thẻ để tải');
        return;
      }
      const slug = slugName();
      for (const host of hosts) {
        const name = host.dataset.cardName || 'card';
        const canvas = await html2canvas(host, {
          backgroundColor: null,
          scale: 2,
          useCORS: true,
          logging: false,
        });
        await new Promise<void>((resolve) => {
          canvas.toBlob((blob) => {
            if (!blob) return resolve();
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `card-${slug}-${name}.png`;
            a.click();
            URL.revokeObjectURL(url);
            resolve();
          }, 'image/png');
        });
      }
      flash(`Đã tải ${hosts.length} ảnh PNG`);
    } catch (e: any) {
      flash('Lỗi tải ảnh: ' + (e?.message || 'không xác định'));
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="app">
      <header className="topbar">
        <Link href="/cards" className="brand">
          <div className="brand-mark">M·I</div>
          <div>
            <div className="brand-name">MAISON · STUDIO</div>
            <div className="brand-sub">← QUAY LẠI DANH SÁCH</div>
          </div>
        </Link>

        <div className="topbar-r">
          <span className={`save-state ${saveState}`}>
            {saveState === 'saving' && '⟲ Đang lưu…'}
            {saveState === 'saved' && '✓ Đã lưu'}
            {saveState === 'error' && '✕ Lỗi lưu'}
            {saveState === 'idle' && '·'}
          </span>
          <div className="seg" role="tablist">
            <button className={view === 'portrait' ? 'seg-on' : ''} onClick={() => setView('portrait')}>
              Portrait
            </button>
            <button className={view === 'noir' ? 'seg-on' : ''} onClick={() => setView('noir')}>
              Noir
            </button>
            <button className={view === 'both' ? 'seg-on' : ''} onClick={() => setView('both')}>
              Cả 2
            </button>
          </div>
          <button className="t-btn ghost danger" onClick={handleDelete}>Xóa</button>
          <button className="t-btn primary" onClick={downloadImages} disabled={downloading}>
            {downloading ? 'Đang tạo…' : 'Tải hình ảnh'}
          </button>
        </div>
      </header>

      <div className="main">
        <aside className="form">
          <StudioForm
            cardId={cardId}
            ownerId={ownerId}
            data={data}
            imagePath={imagePath}
            setData={setData}
            setImagePath={setImagePath}
            flash={flash}
          />
          <div className="form-foot">
            Đăng nhập: <strong>{ownerEmail}</strong><br />
            Dữ liệu được lưu tự động vào Supabase. Nhấn <strong>Tải hình ảnh</strong> để xuất PNG.
          </div>
        </aside>

        <section className="preview-wrap">
          <div className={`preview-stage view-${view}`}>
            {(view === 'portrait' || view === 'both') && (
              <div className="card-frame">
                <div className="frame-label">
                  <span>02 · PORTRAIT SHEET</span>
                  <span>520 × auto</span>
                </div>
                <div className="card-host" data-card-name="portrait">
                  <PortraitCard d={data} />
                </div>
              </div>
            )}
            {(view === 'noir' || view === 'both') && (
              <div className="card-frame">
                <div className="frame-label">
                  <span>03 · NOIR &amp; GOLD</span>
                  <span>820 × auto</span>
                </div>
                <div className="card-host" data-card-name="noir">
                  <NoirCard d={data} />
                </div>
              </div>
            )}
          </div>
        </section>
      </div>

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
