/* global React */
const { useState, useEffect } = React;

function StudioApp() {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem('card_data');
      if (saved) return JSON.parse(saved);
    } catch {}
    return JSON.parse(JSON.stringify(window.DEFAULT_CARD_DATA));
  });
  const [view, setView] = useState(() => localStorage.getItem('card_view') || 'both');
  const [busy, setBusy] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try { localStorage.setItem('card_data', JSON.stringify(data)); } catch {}
  }, [data]);
  useEffect(() => {
    try { localStorage.setItem('card_view', view); } catch {}
  }, [view]);

  const flash = (msg) => { setToast(msg); setTimeout(() => setToast(null), 2200); };

  const reset = () => {
    if (confirm('Khôi phục dữ liệu mẫu? Mọi thay đổi sẽ mất.')) {
      setData(JSON.parse(JSON.stringify(window.DEFAULT_CARD_DATA)));
      flash('Đã khôi phục dữ liệu mẫu');
    }
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `card-${(data.name || 'export').toLowerCase().replace(/\s+/g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
    flash('Đã tải xuống JSON');
  };

  return (
    <div className="app">
      <header className="topbar no-print">
        <div className="brand">
          <div className="brand-mark">M·I</div>
          <div>
            <div className="brand-name">MAISON · STUDIO</div>
            <div className="brand-sub">HỆ THỐNG TẠO THẺ BÀI BẤT ĐỘNG SẢN</div>
          </div>
        </div>

        <div className="topbar-r">
          <div className="seg" role="tablist">
            <button className={view === 'portrait' ? 'seg-on' : ''} onClick={() => setView('portrait')}>Portrait</button>
            <button className={view === 'noir' ? 'seg-on' : ''} onClick={() => setView('noir')}>Noir</button>
            <button className={view === 'both' ? 'seg-on' : ''} onClick={() => setView('both')}>Cả 2</button>
          </div>
          <button className="t-btn ghost" onClick={exportJson}>Tải JSON</button>
          <button className="t-btn ghost" onClick={reset}>Khôi phục mẫu</button>
          <button className="t-btn primary" onClick={() => window.print()}>In / Lưu PDF</button>
        </div>
      </header>

      <div className="main">
        <aside className="form no-print">
          <StudioForm data={data} setData={setData} busy={busy} setBusy={setBusy} flash={flash} />
          <div className="form-foot">
            Dữ liệu được lưu tự động vào trình duyệt của bạn.<br/>
            Nhấn <strong>In / Lưu PDF</strong> để xuất thẻ bài chất lượng in.
          </div>
        </aside>

        <section className="preview-wrap">
          <div className={"preview-stage view-" + view}>
            {(view === 'portrait' || view === 'both') && (
              <div className="card-frame">
                <div className="frame-label no-print">
                  <span>02 · PORTRAIT SHEET</span>
                  <span>520 × auto</span>
                </div>
                <div className="card-host"><PortraitCard d={data} /></div>
              </div>
            )}
            {(view === 'noir' || view === 'both') && (
              <div className="card-frame">
                <div className="frame-label no-print">
                  <span>03 · NOIR &amp; GOLD</span>
                  <span>820 × auto</span>
                </div>
                <div className="card-host"><NoirCard d={data} /></div>
              </div>
            )}
          </div>
        </section>
      </div>

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

window.StudioApp = StudioApp;
