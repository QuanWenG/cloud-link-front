import request from './request'

export const adminApi = {
  login: (payload) => request.post('/admin/login', payload),
  listAdmins: () => request.get('/admin/admins'),
  createAdmin: (payload) => request.post('/admin/admins', payload),
  updateAdmin: (id, payload) => request.put(`/admin/admins/${id}`, payload),
  deleteAdmin: (id) => request.delete(`/admin/admins/${id}`),
  listProducts: () => request.get('/admin/products'),
  createProduct: (payload) => request.post('/admin/products', payload),
  updateProduct: (id, payload) => request.put(`/admin/products/${id}`, payload),
  deleteProduct: (id) => request.delete(`/admin/products/${id}`),
  listNews: () => request.get('/admin/news'),
  createNews: (payload) => request.post('/admin/news', payload),
  updateNews: (id, payload) => request.put(`/admin/news/${id}`, payload),
  deleteNews: (id) => request.delete(`/admin/news/${id}`),
  listContactInfo: () => request.get('/admin/contact-info'),
  createContactInfo: (payload) => request.post('/admin/contact-info', payload),
  updateContactInfo: (id, payload) => request.put(`/admin/contact-info/${id}`, payload),
  deleteContactInfo: (id) => request.delete(`/admin/contact-info/${id}`),
  listMessages: () => request.get('/admin/messages'),
  listOrders: () => request.get('/admin/orders'),
}
