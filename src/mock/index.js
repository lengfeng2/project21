import {
  users,
  products,
  orders,
  addresses,
  favorites,
  messages,
  reviews,
  reports,
  categories,
  orderStatusMap
} from './data'
import dayjs from 'dayjs'

const STORAGE_KEY = 'car_trading_platform_mock_data'
const STORAGE_VERSION = '1.0.0'

const defaultDb = {
  users: [...users],
  products: [...products],
  orders: [...orders],
  addresses: [...addresses],
  favorites: [...favorites],
  messages: [...messages],
  reviews: [...reviews],
  reports: [...reports],
  categories: [...categories],
  version: STORAGE_VERSION
}

const loadDb = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved)
      if (parsed.version === STORAGE_VERSION) {
        return parsed
      }
    }
  } catch (e) {
    console.error('Failed to load mock data from localStorage:', e)
  }
  return { ...defaultDb }
}

const saveDb = (db) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db))
  } catch (e) {
    console.error('Failed to save mock data to localStorage:', e)
  }
}

export const resetMockData = () => {
  const newDb = { ...defaultDb }
  saveDb(newDb)
  return newDb
}

let db = loadDb()

const saveAndReturn = (data) => {
  saveDb(db)
  return data
}

export const mockApi = {
  login: (username, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const user = db.users.find(u => u.username === username && u.password === password)
        if (user) {
          const { password: _, ...userInfo } = user
          resolve({
            code: 200,
            data: {
              userInfo,
              token: `token_${user.id}_${Date.now()}`
            },
            message: '登录成功'
          })
        } else {
          reject({ code: 401, message: '用户名或密码错误' })
        }
      }, 500)
    })
  },

  register: (userData) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const exists = db.users.find(u => u.username === userData.username)
        if (exists) {
          reject({ code: 400, message: '用户名已存在' })
          return
        }
        const newUser = {
          id: db.users.length + 1,
          ...userData,
          avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
          nickname: userData.username,
          isAdmin: false,
          balance: 0
        }
        db.users.push(newUser)
        const { password: _, ...userInfo } = newUser
        resolve(saveAndReturn({
          code: 200,
          data: {
            userInfo,
            token: `token_${newUser.id}_${Date.now()}`
          },
          message: '注册成功'
        }))
      }, 500)
    })
  },

  getCategories: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          code: 200,
          data: db.categories,
          message: '获取成功'
        })
      }, 200)
    })
  },

  getProducts: (params = {}) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        let filtered = [...db.products].filter(p => p.status === 1)
        
        if (params.keyword) {
          const keyword = params.keyword.toLowerCase()
          filtered = filtered.filter(p => 
            p.title.toLowerCase().includes(keyword) ||
            p.brand.toLowerCase().includes(keyword) ||
            p.model.toLowerCase().includes(keyword)
          )
        }
        
        if (params.categoryId) {
          filtered = filtered.filter(p => p.categoryId === parseInt(params.categoryId))
        }
        
        if (params.minPrice) {
          filtered = filtered.filter(p => p.price >= parseFloat(params.minPrice))
        }
        
        if (params.maxPrice) {
          filtered = filtered.filter(p => p.price <= parseFloat(params.maxPrice))
        }
        
        if (params.sortBy) {
          const { sortBy, sortOrder } = params
          filtered.sort((a, b) => {
            const aVal = a[sortBy]
            const bVal = b[sortBy]
            return sortOrder === 'desc' ? bVal - aVal : aVal - bVal
          })
        } else {
          filtered.sort((a, b) => b.createdAt - a.createdAt)
        }
        
        const page = params.page || 1
        const pageSize = params.pageSize || 10
        const start = (page - 1) * pageSize
        const end = start + pageSize
        const list = filtered.slice(start, end)
        
        resolve({
          code: 200,
          data: {
            list,
            total: filtered.length,
            page,
            pageSize
          },
          message: '获取成功'
        })
      }, 300)
    })
  },

  getProductById: (id) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const product = db.products.find(p => p.id === parseInt(id))
        if (product) {
          product.views += 1
          saveDb(db)
          resolve({
            code: 200,
            data: product,
            message: '获取成功'
          })
        } else {
          reject({ code: 404, message: '商品不存在' })
        }
      }, 200)
    })
  },

  getMyProducts: (sellerId, params = {}) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        let filtered = [...db.products].filter(p => p.sellerId === parseInt(sellerId) && p.status !== -1)
        
        if (params.status !== undefined) {
          filtered = filtered.filter(p => p.status === parseInt(params.status))
        }
        
        const page = params.page || 1
        const pageSize = params.pageSize || 10
        const start = (page - 1) * pageSize
        const end = start + pageSize
        const list = filtered.slice(start, end)
        
        resolve({
          code: 200,
          data: {
            list,
            total: filtered.length,
            page,
            pageSize
          },
          message: '获取成功'
        })
      }, 300)
    })
  },

  createProduct: (productData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newProduct = {
          id: db.products.length + 1,
          ...productData,
          coverImage: productData.images[0],
          views: 0,
          favorites: 0,
          status: 1,
          createdAt: Date.now(),
          updatedAt: Date.now()
        }
        db.products.push(newProduct)
        resolve(saveAndReturn({
          code: 200,
          data: newProduct,
          message: '发布成功'
        }))
      }, 500)
    })
  },

  updateProduct: (id, data) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const index = db.products.findIndex(p => p.id === parseInt(id))
        if (index > -1) {
          db.products[index] = {
            ...db.products[index],
            ...data,
            updatedAt: Date.now()
          }
          resolve(saveAndReturn({
            code: 200,
            data: db.products[index],
            message: '更新成功'
          }))
        } else {
          reject({ code: 404, message: '商品不存在' })
        }
      }, 300)
    })
  },

  deleteProduct: (id) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const index = db.products.findIndex(p => p.id === parseInt(id))
        if (index > -1) {
          db.products.splice(index, 1)
          resolve(saveAndReturn({
            code: 200,
            data: null,
            message: '删除成功'
          }))
        } else {
          reject({ code: 404, message: '商品不存在' })
        }
      }, 300)
    })
  },

  toggleProductStatus: (id) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const product = db.products.find(p => p.id === parseInt(id))
        if (product) {
          product.status = product.status === 1 ? 0 : 1
          product.updatedAt = Date.now()
          resolve(saveAndReturn({
            code: 200,
            data: { status: product.status },
            message: product.status === 1 ? '上架成功' : '下架成功'
          }))
        } else {
          reject({ code: 404, message: '商品不存在' })
        }
      }, 300)
    })
  },

  getFavorites: (userId, params = {}) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const userFavorites = db.favorites.filter(f => f.userId === parseInt(userId))
        const productIds = userFavorites.map(f => f.productId)
        let favoriteProducts = db.products.filter(p => productIds.includes(p.id) && p.status === 1)
        
        const page = params.page || 1
        const pageSize = params.pageSize || 10
        const start = (page - 1) * pageSize
        const end = start + pageSize
        const list = favoriteProducts.slice(start, end)
        
        resolve({
          code: 200,
          data: {
            list,
            total: favoriteProducts.length,
            page,
            pageSize
          },
          message: '获取成功'
        })
      }, 300)
    })
  },

  checkFavorite: (userId, productId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const isFavorite = db.favorites.some(
          f => f.userId === parseInt(userId) && f.productId === parseInt(productId)
        )
        resolve({
          code: 200,
          data: { isFavorite },
          message: '获取成功'
        })
      }, 200)
    })
  },

  toggleFavorite: (userId, productId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const index = db.favorites.findIndex(
          f => f.userId === parseInt(userId) && f.productId === parseInt(productId)
        )
        const product = db.products.find(p => p.id === parseInt(productId))
        
        if (index > -1) {
          db.favorites.splice(index, 1)
          if (product) product.favorites -= 1
          resolve(saveAndReturn({
            code: 200,
            data: { isFavorite: false },
            message: '取消收藏'
          }))
        } else {
          db.favorites.push({
            id: db.favorites.length + 1,
            userId: parseInt(userId),
            productId: parseInt(productId),
            createdAt: Date.now()
          })
          if (product) product.favorites += 1
          resolve(saveAndReturn({
            code: 200,
            data: { isFavorite: true },
            message: '收藏成功'
          }))
        }
      }, 300)
    })
  },

  createOrder: (orderData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const orderId = `ORD${dayjs().format('YYYYMMDD')}${String(db.orders.length + 1).padStart(4, '0')}`
        const newOrder = {
          id: orderId,
          ...orderData,
          status: 0,
          statusText: orderStatusMap[0].text,
          paymentMethod: null,
          paidAt: null,
          shippedAt: null,
          deliveredAt: null,
          confirmedAt: null,
          createdAt: Date.now(),
          updatedAt: Date.now()
        }
        db.orders.push(newOrder)
        resolve(saveAndReturn({
          code: 200,
          data: newOrder,
          message: '订单创建成功'
        }))
      }, 500)
    })
  },

  getOrders: (userId, params = {}) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        let filtered = [...db.orders].filter(o => 
          o.buyerId === parseInt(userId) || o.sellerId === parseInt(userId)
        )
        
        if (params.status !== undefined && params.status !== '') {
          filtered = filtered.filter(o => o.status === parseInt(params.status))
        }
        
        filtered.sort((a, b) => b.createdAt - a.createdAt)
        
        const page = params.page || 1
        const pageSize = params.pageSize || 10
        const start = (page - 1) * pageSize
        const end = start + pageSize
        const list = filtered.slice(start, end)
        
        resolve({
          code: 200,
          data: {
            list,
            total: filtered.length,
            page,
            pageSize
          },
          message: '获取成功'
        })
      }, 300)
    })
  },

  getOrderById: (id) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const order = db.orders.find(o => o.id === id)
        if (order) {
          resolve({
            code: 200,
            data: order,
            message: '获取成功'
          })
        } else {
          reject({ code: 404, message: '订单不存在' })
        }
      }, 200)
    })
  },

  payOrder: (orderId, paymentMethod) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const order = db.orders.find(o => o.id === orderId)
        if (order) {
          if (order.status !== 0) {
            reject({ code: 400, message: '订单状态不正确' })
            return
          }
          order.status = 1
          order.statusText = orderStatusMap[1].text
          order.paymentMethod = paymentMethod
          order.paidAt = Date.now()
          order.updatedAt = Date.now()
          resolve(saveAndReturn({
            code: 200,
            data: order,
            message: '支付成功'
          }))
        } else {
          reject({ code: 404, message: '订单不存在' })
        }
      }, 800)
    })
  },

  shipOrder: (orderId) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const order = db.orders.find(o => o.id === orderId)
        if (order) {
          if (order.status !== 1) {
            reject({ code: 400, message: '订单状态不正确' })
            return
          }
          order.status = 2
          order.statusText = orderStatusMap[2].text
          order.shippedAt = Date.now()
          order.updatedAt = Date.now()
          resolve(saveAndReturn({
            code: 200,
            data: order,
            message: '发货成功'
          }))
        } else {
          reject({ code: 404, message: '订单不存在' })
        }
      }, 300)
    })
  },

  confirmReceive: (orderId) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const order = db.orders.find(o => o.id === orderId)
        if (order) {
          if (order.status !== 2) {
            reject({ code: 400, message: '订单状态不正确' })
            return
          }
          order.status = 3
          order.statusText = orderStatusMap[3].text
          order.deliveredAt = Date.now()
          order.updatedAt = Date.now()
          resolve(saveAndReturn({
            code: 200,
            data: order,
            message: '确认收货成功'
          }))
        } else {
          reject({ code: 404, message: '订单不存在' })
        }
      }, 300)
    })
  },

  cancelOrder: (orderId) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const order = db.orders.find(o => o.id === orderId)
        if (order) {
          if (order.status !== 0) {
            reject({ code: 400, message: '只有待付款订单可以取消' })
            return
          }
          order.status = 5
          order.statusText = orderStatusMap[5].text
          order.updatedAt = Date.now()
          resolve(saveAndReturn({
            code: 200,
            data: order,
            message: '订单已取消'
          }))
        } else {
          reject({ code: 404, message: '订单不存在' })
        }
      }, 300)
    })
  },

  getAddresses: (userId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const userAddresses = db.addresses.filter(a => a.userId === parseInt(userId))
        resolve({
          code: 200,
          data: userAddresses,
          message: '获取成功'
        })
      }, 200)
    })
  },

  createAddress: (addressData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (addressData.isDefault) {
          db.addresses.forEach(a => {
            if (a.userId === addressData.userId) {
              a.isDefault = false
            }
          })
        }
        const newAddress = {
          id: db.addresses.length + 1,
          ...addressData,
          userId: parseInt(addressData.userId)
        }
        db.addresses.push(newAddress)
        resolve(saveAndReturn({
          code: 200,
          data: newAddress,
          message: '添加成功'
        }))
      }, 300)
    })
  },

  updateAddress: (id, data) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const index = db.addresses.findIndex(a => a.id === parseInt(id))
        if (index > -1) {
          if (data.isDefault) {
            db.addresses.forEach(a => {
              if (a.userId === db.addresses[index].userId) {
                a.isDefault = false
              }
            })
          }
          db.addresses[index] = { ...db.addresses[index], ...data }
          resolve(saveAndReturn({
            code: 200,
            data: db.addresses[index],
            message: '更新成功'
          }))
        } else {
          reject({ code: 404, message: '地址不存在' })
        }
      }, 300)
    })
  },

  deleteAddress: (id) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const index = db.addresses.findIndex(a => a.id === parseInt(id))
        if (index > -1) {
          db.addresses.splice(index, 1)
          resolve(saveAndReturn({
            code: 200,
            data: null,
            message: '删除成功'
          }))
        } else {
          reject({ code: 404, message: '地址不存在' })
        }
      }, 300)
    })
  },

  getReviews: (params = {}) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        let filtered = [...db.reviews]
        
        if (params.productId) {
          filtered = filtered.filter(r => r.productId === parseInt(params.productId))
        }
        
        if (params.userId) {
          filtered = filtered.filter(r => r.userId === parseInt(params.userId))
        }
        
        filtered.sort((a, b) => b.createdAt - a.createdAt)
        
        const page = params.page || 1
        const pageSize = params.pageSize || 10
        const start = (page - 1) * pageSize
        const end = start + pageSize
        const list = filtered.slice(start, end)
        
        resolve({
          code: 200,
          data: {
            list,
            total: filtered.length,
            page,
            pageSize
          },
          message: '获取成功'
        })
      }, 300)
    })
  },

  createReview: (reviewData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newReview = {
          id: db.reviews.length + 1,
          ...reviewData,
          createdAt: Date.now()
        }
        db.reviews.push(newReview)
        
        const order = db.orders.find(o => o.id === reviewData.orderId)
        if (order) {
          order.status = 4
          order.statusText = orderStatusMap[4].text
          order.updatedAt = Date.now()
        }
        
        resolve(saveAndReturn({
          code: 200,
          data: newReview,
          message: '评价成功'
        }))
      }, 500)
    })
  },

  getMessages: (userId, otherUserId = null) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        let filtered = db.messages.filter(m => 
          m.senderId === parseInt(userId) || m.receiverId === parseInt(userId)
        )
        
        if (otherUserId) {
          filtered = filtered.filter(m => 
            (m.senderId === parseInt(userId) && m.receiverId === parseInt(otherUserId)) ||
            (m.senderId === parseInt(otherUserId) && m.receiverId === parseInt(userId))
          )
        }
        
        filtered.sort((a, b) => a.createdAt - b.createdAt)
        
        resolve({
          code: 200,
          data: filtered,
          message: '获取成功'
        })
      }, 200)
    })
  },

  getMessageContacts: (userId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const userMessages = db.messages.filter(m => 
          m.senderId === parseInt(userId) || m.receiverId === parseInt(userId)
        )
        
        const contactMap = {}
        userMessages.forEach(msg => {
          const contactId = msg.senderId === parseInt(userId) ? msg.receiverId : msg.senderId
          if (!contactMap[contactId]) {
            contactMap[contactId] = {
              contactId,
              contactName: msg.senderId === parseInt(userId) ? msg.receiverName : msg.senderName,
              contactAvatar: msg.senderId === parseInt(userId) ? msg.receiverAvatar : msg.senderAvatar,
              lastMessage: msg.content,
              lastTime: msg.createdAt,
              unreadCount: 0
            }
          } else {
            if (msg.createdAt > contactMap[contactId].lastTime) {
              contactMap[contactId].lastMessage = msg.content
              contactMap[contactId].lastTime = msg.createdAt
            }
          }
          
          if (msg.receiverId === parseInt(userId) && !msg.isRead) {
            contactMap[contactId].unreadCount += 1
          }
        })
        
        const contacts = Object.values(contactMap).sort((a, b) => b.lastTime - a.lastTime)
        
        resolve({
          code: 200,
          data: contacts,
          message: '获取成功'
        })
      }, 300)
    })
  },

  sendMessage: (messageData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newMessage = {
          id: db.messages.length + 1,
          ...messageData,
          type: 'text',
          isRead: false,
          createdAt: Date.now()
        }
        db.messages.push(newMessage)
        resolve(saveAndReturn({
          code: 200,
          data: newMessage,
          message: '发送成功'
        }))
      }, 300)
    })
  },

  markMessageRead: (messageId) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const msg = db.messages.find(m => m.id === parseInt(messageId))
        if (msg) {
          msg.isRead = true
          resolve(saveAndReturn({
            code: 200,
            data: null,
            message: '已读'
          }))
        } else {
          reject({ code: 404, message: '消息不存在' })
        }
      }, 200)
    })
  },

  createReport: (reportData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newReport = {
          id: db.reports.length + 1,
          ...reportData,
          status: 0,
          statusText: '待处理',
          createdAt: Date.now()
        }
        db.reports.push(newReport)
        resolve(saveAndReturn({
          code: 200,
          data: newReport,
          message: '举报提交成功'
        }))
      }, 500)
    })
  },

  getStatistics: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const totalUsers = db.users.length
        const totalProducts = db.products.length
        const totalOrders = db.orders.length
        const totalSales = db.orders
          .filter(o => o.status >= 1 && o.status <= 4)
          .reduce((sum, o) => sum + o.totalAmount, 0)
        
        const today = dayjs().startOf('day')
        const todayOrders = db.orders.filter(o => dayjs(o.createdAt).isAfter(today))
        const todaySales = todayOrders
          .filter(o => o.status >= 1 && o.status <= 4)
          .reduce((sum, o) => sum + o.totalAmount, 0)
        
        const categoryStats = db.categories.map(cat => {
          const count = db.products.filter(p => p.categoryId === cat.id && p.status === 1).length
          return {
            name: cat.name,
            value: count
          }
        })
        
        const orderStatusStats = Object.entries(orderStatusMap).map(([key, val]) => {
          const count = db.orders.filter(o => o.status === parseInt(key)).length
          return {
            name: val.text,
            value: count
          }
        })
        
        const last7Days = []
        for (let i = 6; i >= 0; i--) {
          const date = dayjs().subtract(i, 'day').format('MM-DD')
          const startOfDay = dayjs().subtract(i, 'day').startOf('day')
          const endOfDay = dayjs().subtract(i, 'day').endOf('day')
          const dayOrders = db.orders.filter(o => 
            o.createdAt >= startOfDay.valueOf() && o.createdAt <= endOfDay.valueOf()
          )
          const daySales = dayOrders
            .filter(o => o.status >= 1 && o.status <= 4)
            .reduce((sum, o) => sum + o.totalAmount, 0)
          last7Days.push({
            date,
            orders: dayOrders.length,
            sales: daySales
          })
        }
        
        resolve({
          code: 200,
          data: {
            overview: {
              totalUsers,
              totalProducts,
              totalOrders,
              totalSales,
              todayOrders: todayOrders.length,
              todaySales
            },
            categoryStats,
            orderStatusStats,
            last7Days
          },
          message: '获取成功'
        })
      }, 500)
    })
  }
}
