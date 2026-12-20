import { memoryRepository } from '../repositories/memoryRepository.js';

export const adminService = {
  // Vocab CRUD
  upsertVocab(item) {
    const state = memoryRepository.getState();
    const sp = memoryRepository.getSpace();
    const idx = sp.vocab.findIndex(v => v.id === item.id);
    if (idx >= 0) {
      sp.vocab[idx] = { ...sp.vocab[idx], ...item };
      memoryRepository.logAdminAction(`Cập nhật từ vựng "${item.word}"`, 'UC-11');
    } else {
      const created = {
        ...item,
        id: item.id || 'v-' + Date.now(),
        ef: 2.5, n: 0, iv: 0, nextReviewAt: null, due: true, mastered: false, saved: false,
      };
      sp.vocab.unshift(created);
      memoryRepository.logAdminAction(`Thêm từ vựng "${created.word}" (${created.level})`, 'UC-11');
    }
    return { state };
  },

  // Lesson CRUD
  upsertLesson({ unitId, lesson }) {
    const state = memoryRepository.getState();
    const sp = memoryRepository.getSpace();
    const u = sp.units.find(x => x.id === unitId);
    if (!u) {
      const err = new Error('Không tìm thấy Unit.');
      err.status = 404;
      throw err;
    }
    const idx = u.lessons.findIndex(l => l.id === lesson.id);
    if (idx >= 0) {
      u.lessons[idx] = { ...u.lessons[idx], ...lesson };
      memoryRepository.logAdminAction(`Cập nhật bài học "${lesson.title}"`, 'UC-11');
    } else {
      const created = { ...lesson, id: lesson.id || 'ls-' + Date.now() };
      u.lessons.push(created);
      memoryRepository.logAdminAction(`Thêm bài học "${created.title}" vào ${u.title}`, 'UC-11');
    }
    return { state };
  },

  // Question CRUD
  upsertQuestion(item) {
    const state = memoryRepository.getState();
    const sp = memoryRepository.getSpace();
    const idx = sp.questions.findIndex(q => q.id === item.id);
    if (idx >= 0) {
      sp.questions[idx] = { ...sp.questions[idx], ...item };
      memoryRepository.logAdminAction(`Cập nhật câu hỏi ${item.id}`, 'UC-13');
    } else {
      const created = { ...item, id: item.id || 'q-' + Date.now() };
      sp.questions.unshift(created);
      memoryRepository.logAdminAction(`Thêm câu hỏi mới (${created.level} · ${created.skill})`, 'UC-13');
    }
    return { state };
  },

  // BR-06: Soft-delete with 6-second undo window
  softDelete({ collection, id, unitId = null, label, traceCode = 'BR-06' }) {
    const state = memoryRepository.getState();
    const sp = memoryRepository.getSpace();
    let origIdx = -1;
    let item = null;

    if (collection === 'lesson' && unitId) {
      const u = sp.units.find(x => x.id === unitId);
      if (!u) throw Object.assign(new Error('Không tìm thấy Unit.'), { status: 404 });
      origIdx = u.lessons.findIndex(l => l.id === id);
      if (origIdx === -1) throw Object.assign(new Error('Không tìm thấy bài học.'), { status: 404 });
      [item] = u.lessons.splice(origIdx, 1);
    } else {
      const arr = sp[collection];
      if (!Array.isArray(arr)) throw Object.assign(new Error('Collection không hợp lệ.'), { status: 400 });
      origIdx = arr.findIndex(x => x.id === id);
      if (origIdx === -1) throw Object.assign(new Error('Không tìm thấy mục cần xóa.'), { status: 404 });
      [item] = arr.splice(origIdx, 1);
    }

    const deleteId = 'del-' + Date.now() + '-' + Math.floor(Math.random() * 1000);
    const pending = {
      deleteId,
      collection,
      unitId,
      origIdx,
      item,
      label,
      traceCode,
      expiresAt: Date.now() + 6000,
    };
    state.pendingDeletes.push(pending);
    return { pending, state };
  },

  undoSoftDelete(deleteId) {
    const state = memoryRepository.getState();
    const idx = state.pendingDeletes.findIndex(p => p.deleteId === deleteId);
    if (idx === -1) return { restored: false, state };
    const [rec] = state.pendingDeletes.splice(idx, 1);
    const sp = memoryRepository.getSpace();

    if (rec.collection === 'lesson' && rec.unitId) {
      const u = sp.units.find(x => x.id === rec.unitId);
      if (u) u.lessons.splice(Math.min(rec.origIdx, u.lessons.length), 0, rec.item);
    } else if (Array.isArray(sp[rec.collection])) {
      sp[rec.collection].splice(Math.min(rec.origIdx, sp[rec.collection].length), 0, rec.item);
    }

    memoryRepository.logAdminAction(`Hoàn tác xóa ${rec.label}`, 'BR-06');
    return { restored: true, label: rec.label, state };
  },

  commitSoftDelete(deleteId) {
    const state = memoryRepository.getState();
    const idx = state.pendingDeletes.findIndex(p => p.deleteId === deleteId);
    if (idx === -1) return { committed: false, state };
    const [rec] = state.pendingDeletes.splice(idx, 1);
    memoryRepository.logAdminAction(`Xóa vĩnh viễn ${rec.label}`, rec.traceCode || 'BR-06');
    return { committed: true, state };
  },

  toggleStatus({ collection, id }) {
    const state = memoryRepository.getState();
    const sp = memoryRepository.getSpace();
    const arr = sp[collection];
    const item = Array.isArray(arr) ? arr.find(x => x.id === id) : null;
    if (!item) throw Object.assign(new Error('Không tìm thấy mục.'), { status: 404 });
    item.status = item.status === 'Đã xuất bản' ? 'Bản nháp' : 'Đã xuất bản';
    memoryRepository.logAdminAction(
      `Đổi trạng thái "${item.title || item.name || item.formula}" → ${item.status}`,
      'FR-08'
    );
    return { item, state };
  },
};
