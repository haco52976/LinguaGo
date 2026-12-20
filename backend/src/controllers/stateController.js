import { memoryRepository } from '../repositories/memoryRepository.js';

export const stateController = {
  getBootstrap(_req, res) {
    res.json({
      state: memoryRepository.getState(),
      meta: memoryRepository.getMeta(),
    });
  },

  resetState(req, res) {
    const keepCustom = Boolean(req.body?.keepCustom);
    const state = memoryRepository.reset({ keepCustom });
    res.json({ state });
  },
};
