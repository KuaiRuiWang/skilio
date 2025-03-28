import request, { get, post, put, del } from '@/utils/request.js';

export const getCategoriesList = () => {
  return get('/categories');
}