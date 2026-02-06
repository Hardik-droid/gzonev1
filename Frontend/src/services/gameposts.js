import api from './api';

/**
 * Game Posts Service
 */
export const GamePostsService = {
  /**
   * Get list of published games
   */
  async list(filters = {}) {
    try {
      const { q, limit = 12, offset = 0 } = filters;
      const params = { limit, offset };
      
      if (q) {
        params.q = q;
      }

      const response = await api.get('/api/v1/gameposts/public', params);
      if (response == null) return [];

      // Handle response structure
      if (response.items && Array.isArray(response.items)) {
        return response.items.map(item => ({
          ...item,
          id: item.id || item.game_post_id
        }));
      }
      
      const list = Array.isArray(response) ? response : [];
      return list.map(item => ({
        ...item,
        id: item.id || item.game_post_id
      }));
    } catch (error) {
      console.error('Error fetching games:', error);
      return [];
    }
  },

  /**
   * Get single game by slug
   */
  async getBySlug(slug) {
    try {
      if (!slug) return null;
      
      const response = await api.get(`/api/v1/gameposts/public/${slug}`);
      return response || null;
    } catch (error) {
      console.error('Error fetching game:', error);
      if (error.message && error.message.includes('404')) {
        return null;
      }
      throw error;
    }
  },

  /**
   * Admin: list all gameposts with stats (lightweight)
   */
  async adminList(filters = {}) {
    const { status, limit = 50, offset = 0 } = filters;
    const params = { limit, offset };
    if (status) params.status = status;
    return api.get('/api/admin/gameposts', params);
  },

  /**
   * Create new game post (Admin)
   */
  async create(data) {
    return api.post('/api/admin/gameposts', data);
  },

  /**
   * Update existing game post (Admin)
   */
  async update(id, data) {
    return api.put(`/api/admin/gameposts/${id}`, data);
  },

  /**
   * Delete game post (Admin)
   */
  async delete(id) {
    return api.delete(`/api/admin/gameposts/${id}`);
  },
};

export default GamePostsService;
