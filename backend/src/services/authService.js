import { memoryRepository } from '../repositories/memoryRepository.js';

export const authService = {
  loginLearner({ email, name }) {
    const state = memoryRepository.getState();
    state.user.loggedIn = true;
    state.user.role = 'learner';
    if (email) state.user.email = email.trim();
    if (name) state.user.name = name.trim();
    return { user: state.user, state };
  },

  loginAdmin({ email, password }) {
    if (email !== 'admin@linguago.vn' || password !== 'Admin@123') {
      const err = new Error('Sai email hoặc mật khẩu Quản trị nội dung.');
      err.status = 401;
      throw err;
    }
    const state = memoryRepository.getState();
    state.user.loggedIn = true;
    state.user.role = 'admin';
    return { user: state.user, state };
  },

  logout() {
    const state = memoryRepository.getState();
    state.user.loggedIn = false;
    state.user.role = 'learner';
    return { ok: true, state };
  },

  updateProfile(payload) {
    const state = memoryRepository.getState();
    const allowed = ['name', 'email', 'level', 'avatarId', 'interests'];
    allowed.forEach(k => {
      if (payload[k] !== undefined) state.user[k] = payload[k];
    });
    return { user: state.user, state };
  },

  updateSettings(payload) {
    const state = memoryRepository.getState();
    Object.assign(state.settings, payload);
    return { settings: state.settings, state };
  },
};
