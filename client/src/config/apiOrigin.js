const defaultOrigin = 'http://localhost:5000';

export const apiOrigin = (import.meta.env.VITE_API_ORIGIN?.trim() || defaultOrigin).replace(/\/+$/, '');
