const API_BASE_URL = 'http://localhost:5000/api';

export const api = {
  // Auth
  async login(credentials: any) {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    return res.json();
  },

  async register(data: any) {
    const res = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  // User Profile
  async getUserProfile() {
    const res = await fetch(`${API_BASE_URL}/user/profile`);
    return res.json();
  },

  async updateUserProfile(profile: any) {
    const res = await fetch(`${API_BASE_URL}/user/profile`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(profile)
    });
    return res.json();
  },

  // Banks (5 Sectors)
  async getBanks() {
    const res = await fetch(`${API_BASE_URL}/banks`);
    return res.json();
  },

  // AI Chat
  async sendAIChatPrompt(prompt: string, model: 'grok-3' | 'llama-3.3') {
    const res = await fetch(`${API_BASE_URL}/ai/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, model })
    });
    return res.json();
  }
};
