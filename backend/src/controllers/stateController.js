import { memoryRepository } from '../repositories/memoryRepository.js';
import { authService } from '../services/authService.js';

export const stateController = {
  async getBootstrap(req, res, next) {
    try {
      const base = memoryRepository.getState();
      if (req.user?.maND) {
        const { state } = await authService.getMe(req.user.maND);
        return res.json({ state, meta: memoryRepository.getMeta() });
      }
      // Unauthenticated visitor: never leak another user's loggedIn session from RAM
      return res.json({
        state: {
          ...base,
          user: { ...base.user, loggedIn: false, role: 'learner' },
        },
        meta: memoryRepository.getMeta(),
      });
    } catch (e) {
      return next(e);
    }
  },

  async resetState(req, res, next) {
    try {
      const keepCustom = Boolean(req.body?.keepCustom);
      const state = memoryRepository.reset({ keepCustom });
      const safe = await authService.hydrateResponsePayload(req.user?.maND, { state });
      res.json(safe);
    } catch (e) {
      next(e);
    }
  },
};
