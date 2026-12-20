import React, { useEffect, useState } from 'react';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import { linguagoApi } from '@/services/linguagoApi';

interface PgVocabItem {
  id: number;
  deck_id: number;
  deck_title: string;
  level: string;
  word: string;
  ipa: string;
  meaning: string;
  example: string;
}

interface PgAuditItem {
  id: number;
  actor: string;
  target_type: string;
  target_id: number;
  action_type: string;
  action: string;
  time: string;
}

export function AdminPgToeicPanel() {
  const { openModal, closeModal, showToast } = useApp();
  const [level, setLevel] = useState('ALL');
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);
  const [items, setItems] = useState<PgVocabItem[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [audits, setAudits] = useState<PgAuditItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAudit, setShowAudit] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 250);
    return () => clearTimeout(t);
  }, [search]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [vRes, aRes] = await Promise.all([
        linguagoApi.adminPgListVocab({ level, q: debouncedSearch, page, limit: 20 }),
        linguagoApi.adminPgAuditLogs(15),
      ]);
      setItems(vRes.items);
      setTotal(vRes.pagination.total);
      setTotalPages(vRes.pagination.totalPages);
      setAudits(aRes.items);
    } catch {
      showToast('Không thể kết nối PostgreSQL API.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [level, debouncedSearch, page]);

  const handleSoftDelete = async (item: PgVocabItem) => {
    try {
      await linguagoApi.adminPgSoftDeleteVocab(item.id);
      await loadData();
      showToast(`Đã xóa tạm "${item.word}" trong PostgreSQL (6s để hoàn tác)`, {
        seconds: 6,
        undoFn: async () => {
          await linguagoApi.adminPgUndoSoftDeleteVocab(item.id);
          await loadData();
          showToast(`Đã khôi phục "${item.word}" trong PostgreSQL!`);
        },
      });
    } catch {
      showToast('Không thể xóa từ vựng.');
    }
  };

  const openUpsertModal = (editItem?: PgVocabItem) => {
    const isEdit = Boolean(editItem);
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      const word = String(fd.get('word') || '').trim();
      const meaning = String(fd.get('meaning') || '').trim();
      if (!word || !meaning) return;
      await linguagoApi.adminPgUpsertVocab({
        id: editItem?.id,
        deckId: editItem?.deck_id || 1,
        word,
        ipa: String(fd.get('ipa') || '').trim(),
        meaning,
        example: String(fd.get('example') || '').trim(),
      });
      closeModal();
      await loadData();
      showToast(isEdit ? `Đã cập nhật "${word}" vào PostgreSQL!` : `Đã thêm "${word}" vào PostgreSQL!`);
    };

    openModal(
      <form className="col" style={{ gap: 14 }} onSubmit={handleSubmit}>
        <div className="row between">
          <h3>{isEdit ? `Sửa từ PostgreSQL: ${editItem?.word}` : 'Thêm từ TOEIC vào PostgreSQL'}</h3>
          <button type="button" className="btn btn-ghost btn-icon" onClick={closeModal}>
            <Icon name="x" size={17} />
          </button>
        </div>
        <div className="grid-2">
          <div className="field">
            <label>Từ tiếng Anh *</label>
            <input name="word" className="input" defaultValue={editItem?.word || ''} required />
          </div>
          <div className="field">
            <label>Phiên âm IPA</label>
            <input name="ipa" className="input mono" defaultValue={editItem?.ipa || ''} placeholder="/.../" />
          </div>
        </div>
        <div className="field">
          <label>Nghĩa tiếng Việt *</label>
          <input name="meaning" className="input" defaultValue={editItem?.meaning || ''} required />
        </div>
        <div className="field">
          <label>Câu ví dụ</label>
          <input name="example" className="input" defaultValue={editItem?.example || ''} />
        </div>
        <div className="row between">
          <button type="button" className="btn btn-ghost" onClick={closeModal}>Hủy</button>
          <button type="submit" className="btn btn-primary">{isEdit ? 'Lưu thay đổi' : 'Lưu vào PostgreSQL'}</button>
        </div>
      </form>
    );
  };

  return (
    <div className="col" style={{ gap: 16 }}>
      <div className="card row between wrap" style={{ gap: 12 }}>
        <div className="row wrap" style={{ gap: 10 }}>
          <input
            className="input"
            style={{ width: 260 }}
            placeholder="Tìm trong 3.563 từ PostgreSQL..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="select"
            style={{ width: 130 }}
            value={level}
            onChange={(e) => {
              setLevel(e.target.value);
              setPage(1);
            }}
          >
            <option value="ALL">Mọi CEFR</option>
            <option value="A1">A1</option>
            <option value="A2">A2</option>
            <option value="B1">B1</option>
            <option value="B2">B2</option>
          </select>
          <span className="pill">{total.toLocaleString()} từ trong DB</span>
        </div>
        <div className="row" style={{ gap: 8 }}>
          <button className="btn btn-secondary btn-sm" onClick={() => setShowAudit((v) => !v)}>
            {showAudit ? 'Ẩn Audit DB' : `Audit DB (${audits.length})`}
          </button>
          <button className="btn btn-primary btn-sm" onClick={() => openUpsertModal()}>
            <Icon name="plus" size={14} /> Thêm từ vào DB
          </button>
        </div>
      </div>

      {showAudit && (
        <div className="card col" style={{ gap: 8 }}>
          <strong>Nhật ký nội dung thực (Bảng NHAT_KY_NOI_DUNG)</strong>
          {audits.length === 0 ? (
            <span className="muted">Chưa có thao tác ghi nhận.</span>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>Thời gian</th>
                  <th>Hành động</th>
                  <th>Đối tượng</th>
                  <th>Chi tiết</th>
                </tr>
              </thead>
              <tbody>
                {audits.map((a) => (
                  <tr key={a.id}>
                    <td className="mono" style={{ fontSize: '0.8rem' }}>{a.time}</td>
                    <td><span className="pill">{a.action_type}</span></td>
                    <td className="mono">{a.target_type} #{a.target_id}</td>
                    <td>{a.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      <div className="card" style={{ overflowX: 'auto' }}>
        {loading ? (
          <div className="muted" style={{ padding: 20, textAlign: 'center' }}>Đang truy vấn PostgreSQL...</div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Từ vựng</th>
                <th>Nghĩa tiếng Việt</th>
                <th>Bộ chủ đề</th>
                <th>CEFR</th>
                <th style={{ textAlign: 'right' }}>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {items.map((w) => (
                <tr key={w.id}>
                  <td className="mono muted">#{w.id}</td>
                  <td>
                    <strong>{w.word}</strong>
                    {w.ipa && <div className="mono muted" style={{ fontSize: '0.78rem' }}>{w.ipa}</div>}
                  </td>
                  <td>{w.meaning}</td>
                  <td style={{ fontSize: '0.84rem' }}>{w.deck_title}</td>
                  <td><span className="pill">{w.level}</span></td>
                  <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                    <button className="btn btn-ghost btn-sm" onClick={() => openUpsertModal(w)}>Sửa</button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleSoftDelete(w)}>Xóa 6s</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {totalPages > 1 && (
          <div className="row between" style={{ marginTop: 14 }}>
            <span className="muted" style={{ fontSize: '0.84rem' }}>
              Trang {page} / {totalPages} · {total.toLocaleString()} từ
            </span>
            <div className="row" style={{ gap: 8 }}>
              <button className="btn btn-secondary btn-sm" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
                ← Trước
              </button>
              <button className="btn btn-secondary btn-sm" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>
                Tiếp →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
