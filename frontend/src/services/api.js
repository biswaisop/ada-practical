import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const runBFS = (data) => api.post('/algorithm/bfs', data);
export const runDFS = (data) => api.post('/algorithm/dfs', data);
export const runDijkstra = (data) => api.post('/algorithm/dijkstra', data);
export const runAStar = (data) => api.post('/algorithm/astar', data);

export default api;
