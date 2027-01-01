import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useApp } from '@/app/AppContext';
import { Icon } from '@/components/common/Icons';
import { cleanDeckTitle, extractApiError } from '@/features/admin/adminFormatters';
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

interface PgDeck {
  id: number;
  title: string;
  level: string;
  topic: string;
  word_count: number;
}

export function AdminPgToeicPanel({ onChanged }: { onChanged?: () => void }) {
  const { openModal, closeModal, showToast } = useApp();
  const [level, setLevel] = useState('ALL');
  const [deckId, setDeckId] = useState<string>('ALL');
  const [decks, setDecks] = useState<PgDeck[]>([]);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);
  const [items, setItems] = useState<PgVocabItem[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    linguagoApi
      .adminPgDecks('ALL')
      .then((res) => setDecks(res.items || []))
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 250);
    return () => clearTimeout(t);
  }, [search]);

  const filteredDecks = useMemo(
    () => (level === 'ALL' ? decks : decks.filter((d) => d.level === level)),
    [decks, level]
  );

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const vRes = await linguagoApi.adminPgListVocab({
        level,
        deckId: deckId !== 'ALL' ? Number(deckId) : null,
        q: debouncedSearch,
        page,
        limit: 20,
      });
      setItems(vRes.items);
      setTotal(vRes.pagination.total);
      setTotalPages(vRes.pagination.totalPages);
    } catch {
      showToast('Không thể tải danh sách từ vựng từ máy chủ.');
    } finally {
      setLoading(false);
    }
  }, [level, deckId, debouncedSearch, page, showToast]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const handleSoftDelete = async (item: PgVocabItem) => {
    try {
      await linguagoApi.adminPgSoftDeleteVocab(item.id);
      await loadData();
      onChanged?.();
      showToast(`Đã xóa tạm "${item.word}" (6 giây để hoàn tác)`, {
        seconds: 6,
        undoFn: async () => {
          await linguagoApi.adminPgUndoSoftDeleteVocab(item.id);
          await loadData();
          onChanged?.();
          showToast(`Đã khôi phục "${item.word}"!`);
        },
      });
    } catch (err) {
      showToast(extractApiError(err, 'Không thể xóa từ vựng.'));
    }
  };

  const openUpsertModal = (editItem?: PgVocabItem) => {
    const isEdit = Boolean(editItem);
    const defaultLevel = editItem?.level || (level !== 'ALL' ? level : 'A1');
    const defaultDeckId =
      editItem?.deck_id ||
      (deckId !== 'ALL' ? Number(deckId) : decks.find((d) => d.level === defaultLevel)?.id || decks[0]?.id || 0);

    function VocabModalForm() {
      const [modalLevel, setModalLevel] = useState(defaultLevel);
      const levelDecks = useMemo(
        () => decks.filter((d) => d.level === modalLevel),
        [modalLevel]
      );
      const [selectedDeck, setSelectedDeck] = useState<number>(defaultDeckId);
      const [saving, setSaving] = useState(false);

      useEffect(() => {
        if (levelDecks.length && !levelDecks.some((d) => d.id === selectedDeck)) {
          setSelectedDeck(levelDecks[0].id);
        }
      }, [levelDecks, selectedDeck]);

      const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        const word = String(fd.get('word') || '').trim();
        const meaning = String(fd.get('meaning') || '').trim();
        if (!word || !meaning) return;

        setSaving(true);
        try {
          await linguagoApi.adminPgUpsertVocab({
            id: editItem?.id,
            deckId: selectedDeck || undefined,
            level: modalLevel,
            word,
            ipa: String(fd.get('ipa') || '').trim(),
            meaning,
            example: String(fd.get('example') || '').trim(),
          });
          closeModal();
          await loadData();
          onChanged?.();
          showToast(isEdit ? `Đã cập nhật "${word}"!` : `Đã thêm "${word}" vào kho từ vựng!`);
        } catch (err) {
          showToast(extractApiError(err, 'Không thể lưu từ vựng.'));
        } finally {
          setSaving(false);
        }
      };

      return (
        <form className="col" style={{ gap: 14 }} onSubmit={handleSubmit}>
          <div className="row between">
            <h3>{isEdit ? `Chỉnh sửa từ: ${editItem?.word}` : 'Thêm từ vựng mới'}</h3>
            <button type="button" className="btn btn-ghost btn-icon" onClick={closeModal} aria-label="Đóng">
              <Icon name="x" size={17} />
            </button>
          </div>
          <div className="grid-2">
            <div className="field">
              <label>Cấp độ CEFR</label>
              <select
                className="select"
                value={modalLevel}
                onChange={(e) => setModalLevel(e.target.value)}
              >
                {['A1', 'A2', 'B1', 'B2'].map((lv) => (
                  <option key={lv} value={lv}>
                    {lv}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label>Bộ từ vựng *</label>
              <select
                className="select"
                value={selectedDeck}
                onChange={(e) => setSelectedDeck(Number(e.target.value))}
                required
              >
                {levelDecks.map((d) => (
                  <option key={d.id} value={d.id}>
                    {cleanDeckTitle(d.title, d.level)} ({d.word_count} từ)
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid-2">
            <div className="field">
              <label>Từ tiếng Anh *</label>
              <input name="word" className="input" defaultValue={editItem?.word || ''} required />
            </div>
            <div className="field">
              <label>Phiên âm IPA</label>
              <input name="ipa" className="input ipa-text" defaultValue={editItem?.ipa || ''} placeholder="/.../" />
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
            <button type="button" className="btn btn-ghost" onClick={closeModal}>
              Hủy
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Đang lưu...' : isEdit ? 'Lưu thay đổi' : 'Thêm từ vựng'}
            </button>
          </div>
        </form>
      );
    }

    openModal(<VocabModalForm />);
  };

  return (
    <div className="col" style={{ gap: 16 }}>
      <div className="row between wrap" style={{ gap: 12 }}>
        <div className="row wrap" style={{ gap: 8 }}>
          <input
            className="input"
            style={{ width: 240 }}
            placeholder="Tìm từ tiếng Anh hoặc nghĩa..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="select"
            style={{ width: 132 }}
            value={level}
            onChange={(e) => {
              setLevel(e.target.value);
              setDeckId('ALL');
              setPage(1);
            }}
          >
            <option value="ALL">Mọi CEFR</option>
            <option value="A1">A1</option>
            <option value="A2">A2</option>
            <option value="B1">B1</option>
            <option value="B2">B2</option>
          </select>
          <select
            className="select"
            style={{ width: 220 }}
            value={deckId}
            onChange={(e) => {
              setDeckId(e.target.value);
              setPage(1);
            }}
          >
            <option value="ALL">Tất cả bộ từ ({filteredDecks.length})</option>
            {filteredDecks.map((d) => (
              <option key={d.id} value={String(d.id)}>
                [{d.level}] {cleanDeckTitle(d.title, d.level)}
              </option>
            ))}
          </select>
          <span className="badge neutral">{total.toLocaleString()} từ vựng</span>
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => openUpsertModal()}>
          <Icon name="plus" size={14} /> Thêm từ vựng
        </button>
      </div>

      <div className="tbl-wrap">
        <table className="data-tbl">
          <thead>
            <tr>
              <th style={{ width: 70 }}>ID</th>
              <th>Từ vựng &amp; IPA</th>
              <th>Nghĩa tiếng Việt</th>
              <th>Bộ chủ đề</th>
              <th style={{ width: 80 }}>CEFR</th>
              <th style={{ textAlign: 'right', width: 168 }}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', padding: 28 }} className="muted">
                  Đang tải dữ liệu từ vựng...
                </td>
              </tr>
            ) : items.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', padding: 28 }} className="muted">
                  Không tìm thấy từ vựng phù hợp.
                </td>
              </tr>
            ) : (
              items.map((w) => (
                <tr key={w.id}>
                  <td data-label="ID" className="mono muted">#{w.id}</td>
                  <td data-label="Từ vựng">
                    <strong>{w.word}</strong>
                    {w.ipa && (
                      <div className="ipa-text muted" style={{ fontSize: '0.8rem' }}>
                        {w.ipa}
                      </div>
                    )}
                  </td>
                  <td data-label="Nghĩa">{w.meaning}</td>
                  <td data-label="Bộ chủ đề" style={{ fontSize: '0.85rem' }}>
                    {cleanDeckTitle(w.deck_title, w.level)}
                  </td>
                  <td data-label="CEFR">
                    <span className="badge primary">{w.level}</span>
                  </td>
                  <td data-label="Thao tác" style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                    <div className="row" style={{ justifyContent: 'flex-end', gap: 6 }}>
                      <button className="btn btn-ghost btn-sm" onClick={() => openUpsertModal(w)}>
                        Sửa
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => void handleSoftDelete(w)}>
                        Xóa tạm
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="row between wrap" style={{ gap: 10 }}>
        <span className="muted" style={{ fontSize: '0.84rem' }}>
          Trang {page} / {totalPages} · {total.toLocaleString()} từ vựng
        </span>
        <div className="row" style={{ gap: 8 }}>
          <button
            className="btn btn-secondary btn-sm"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            ← Trước
          </button>
          <button
            className="btn btn-secondary btn-sm"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Tiếp →
          </button>
        </div>
      </div>
    </div>
  );
}
