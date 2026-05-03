import { mockApi } from '@/mock'

export const api = {
  async login(username, password) {
    return mockApi.login(username, password)
  },

  async register(userData) {
    return mockApi.register(userData)
  },

  async getCategories() {
    return mockApi.getCategories()
  },

  async getProducts(params = {}) {
    return mockApi.getProducts(params)
  },

  async getProductById(id) {
    return mockApi.getProductById(id)
  },

  async getMyProducts(sellerId, params = {}) {
    return mockApi.getMyProducts(sellerId, params)
  },

  async createProduct(productData) {
    return mockApi.createProduct(productData)
  },

  async updateProduct(id, data) {
    return mockApi.updateProduct(id, data)
  },

  async toggleProductStatus(id) {
    return mockApi.toggleProductStatus(id)
  },

  async deleteProduct(id) {
    return mockApi.deleteProduct(id)
  },

  async getFavorites(userId, params = {}) {
    return mockApi.getFavorites(userId, params)
  },

  async checkFavorite(userId, productId) {
    return mockApi.checkFavorite(userId, productId)
  },

  async toggleFavorite(userId, productId) {
    return mockApi.toggleFavorite(userId, productId)
  },

  async createOrder(orderData) {
    return mockApi.createOrder(orderData)
  },

  async getOrders(userId, params = {}) {
    return mockApi.getOrders(userId, params)
  },

  async getOrderById(id) {
    return mockApi.getOrderById(id)
  },

  async payOrder(orderId, paymentMethod) {
    return mockApi.payOrder(orderId, paymentMethod)
  },

  async shipOrder(orderId) {
    return mockApi.shipOrder(orderId)
  },

  async confirmReceive(orderId) {
    return mockApi.confirmReceive(orderId)
  },

  async cancelOrder(orderId) {
    return mockApi.cancelOrder(orderId)
  },

  async getAddresses(userId) {
    return mockApi.getAddresses(userId)
  },

  async createAddress(addressData) {
    return mockApi.createAddress(addressData)
  },

  async updateAddress(id, data) {
    return mockApi.updateAddress(id, data)
  },

  async deleteAddress(id) {
    return mockApi.deleteAddress(id)
  },

  async getReviews(params = {}) {
    return mockApi.getReviews(params)
  },

  async createReview(reviewData) {
    return mockApi.createReview(reviewData)
  },

  async getMessages(userId, otherUserId = null) {
    return mockApi.getMessages(userId, otherUserId)
  },

  async getMessageContacts(userId) {
    return mockApi.getMessageContacts(userId)
  },

  async sendMessage(messageData) {
    return mockApi.sendMessage(messageData)
  },

  async markMessageRead(messageId) {
    return mockApi.markMessageRead(messageId)
  },

  async createReport(reportData) {
    return mockApi.createReport(reportData)
  },

  async getStatistics() {
    return mockApi.getStatistics()
  }
}
