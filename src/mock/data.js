import dayjs from 'dayjs'

export const categories = [
  { id: 1, name: '轿车', icon: 'Car' },
  { id: 2, name: 'SUV', icon: 'Van' },
  { id: 3, name: 'MPV', icon: 'Van' },
  { id: 4, name: '跑车', icon: 'Promotion' },
  { id: 5, name: '皮卡', icon: 'Truck' },
  { id: 6, name: '新能源', icon: 'Lightning' }
]

export const users = [
  {
    id: 1,
    username: 'admin',
    password: '123456',
    phone: '13800138000',
    email: 'admin@example.com',
    avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
    nickname: '管理员',
    isAdmin: true,
    balance: 100000
  },
  {
    id: 2,
    username: 'testuser',
    password: '123456',
    phone: '13900139000',
    email: 'test@example.com',
    avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
    nickname: '测试用户',
    isAdmin: false,
    balance: 50000
  }
]

export const products = [
  {
    id: 1,
    title: '2020款 宝马3系 325Li M运动套装',
    categoryId: 1,
    categoryName: '轿车',
    price: 285000,
    originalPrice: 350000,
    brand: '宝马',
    model: '3系',
    year: 2020,
    mileage: 2.5,
    color: '白色',
    fuelType: '汽油',
    transmission: '自动',
    displacement: '2.0T',
    description: '个人一手车，车况精品，无事故，定期保养，配置丰富，带全景天窗、真皮座椅、导航、倒车影像等。',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=white%20bmw%203%20series%202020%20luxury%20sedan%20front%20view&image_size=square',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=white%20bmw%203%20series%202020%20luxury%20sedan%20side%20view&image_size=square',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=white%20bmw%203%20series%202020%20luxury%20sedan%20interior&image_size=square'
    ],
    coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=white%20bmw%203%20series%202020%20luxury%20sedan%20front%20view&image_size=square',
    sellerId: 2,
    sellerName: '测试用户',
    sellerPhone: '13900139000',
    location: '北京市朝阳区',
    status: 1,
    views: 1520,
    favorites: 86,
    createdAt: dayjs().subtract(7, 'day').valueOf(),
    updatedAt: dayjs().subtract(7, 'day').valueOf()
  },
  {
    id: 2,
    title: '2019款 奔驰GLC GLC 260 L 4MATIC 动感型',
    categoryId: 2,
    categoryName: 'SUV',
    price: 328000,
    originalPrice: 420000,
    brand: '奔驰',
    model: 'GLC',
    year: 2019,
    mileage: 3.8,
    color: '黑色',
    fuelType: '汽油',
    transmission: '自动',
    displacement: '2.0T',
    description: '奔驰GLC 260L，四驱车型，空间宽敞，动力充沛，配置齐全，车况良好，欢迎看车试驾。',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=black%20mercedes%20glc%20suv%202019%20front%20view&image_size=square',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=black%20mercedes%20glc%20suv%202019%20side%20view&image_size=square',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=black%20mercedes%20glc%20suv%202019%20interior&image_size=square'
    ],
    coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=black%20mercedes%20glc%20suv%202019%20front%20view&image_size=square',
    sellerId: 2,
    sellerName: '测试用户',
    sellerPhone: '13900139000',
    location: '上海市浦东新区',
    status: 1,
    views: 2156,
    favorites: 123,
    createdAt: dayjs().subtract(15, 'day').valueOf(),
    updatedAt: dayjs().subtract(15, 'day').valueOf()
  },
  {
    id: 3,
    title: '2021款 奥迪A4L 40 TFSI 豪华动感型',
    categoryId: 1,
    categoryName: '轿车',
    price: 255000,
    originalPrice: 320000,
    brand: '奥迪',
    model: 'A4L',
    year: 2021,
    mileage: 1.2,
    color: '灰色',
    fuelType: '汽油',
    transmission: '自动',
    displacement: '2.0T',
    description: '准新车，行驶里程少，车况极佳，配置豪华，带虚拟座舱、矩阵式LED大灯、B&O音响等。',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=gray%20audi%20a4l%202021%20sedan%20front%20view&image_size=square',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=gray%20audi%20a4l%202021%20sedan%20side%20view&image_size=square',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=gray%20audi%20a4l%202021%20sedan%20interior&image_size=square'
    ],
    coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=gray%20audi%20a4l%202021%20sedan%20front%20view&image_size=square',
    sellerId: 2,
    sellerName: '测试用户',
    sellerPhone: '13900139000',
    location: '广州市天河区',
    status: 1,
    views: 1890,
    favorites: 98,
    createdAt: dayjs().subtract(3, 'day').valueOf(),
    updatedAt: dayjs().subtract(3, 'day').valueOf()
  },
  {
    id: 4,
    title: '2022款 特斯拉Model 3 Performance高性能版',
    categoryId: 6,
    categoryName: '新能源',
    price: 298000,
    originalPrice: 367900,
    brand: '特斯拉',
    model: 'Model 3',
    year: 2022,
    mileage: 0.8,
    color: '黑色',
    fuelType: '纯电动',
    transmission: '自动',
    displacement: '纯电动',
    description: '特斯拉Model 3高性能版，百公里加速3.3秒，续航里程675km，配备自动驾驶功能，车况极佳。',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=black%20tesla%20model%203%202022%20performance%20front%20view&image_size=square',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=black%20tesla%20model%203%202022%20performance%20side%20view&image_size=square',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=black%20tesla%20model%203%202022%20performance%20interior&image_size=square'
    ],
    coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=black%20tesla%20model%203%202022%20performance%20front%20view&image_size=square',
    sellerId: 2,
    sellerName: '测试用户',
    sellerPhone: '13900139000',
    location: '深圳市南山区',
    status: 1,
    views: 3250,
    favorites: 256,
    createdAt: dayjs().subtract(5, 'day').valueOf(),
    updatedAt: dayjs().subtract(5, 'day').valueOf()
  },
  {
    id: 5,
    title: '2018款 保时捷911 Carrera 3.0T',
    categoryId: 4,
    categoryName: '跑车',
    price: 888000,
    originalPrice: 1250000,
    brand: '保时捷',
    model: '911',
    year: 2018,
    mileage: 2.1,
    color: '红色',
    fuelType: '汽油',
    transmission: '自动',
    displacement: '3.0T',
    description: '保时捷911经典跑车，车况精品，保养到位，动力澎湃，声浪迷人，是驾驶者之车的首选。',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=red%20porsche%20911%20carrera%202018%20sports%20car%20front%20view&image_size=square',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=red%20porsche%20911%20carrera%202018%20sports%20car%20side%20view&image_size=square',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=red%20porsche%20911%20carrera%202018%20sports%20car%20interior&image_size=square'
    ],
    coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=red%20porsche%20911%20carrera%202018%20sports%20car%20front%20view&image_size=square',
    sellerId: 2,
    sellerName: '测试用户',
    sellerPhone: '13900139000',
    location: '杭州市西湖区',
    status: 1,
    views: 4560,
    favorites: 389,
    createdAt: dayjs().subtract(10, 'day').valueOf(),
    updatedAt: dayjs().subtract(10, 'day').valueOf()
  },
  {
    id: 6,
    title: '2020款 丰田汉兰达 2.0T 四驱尊贵版 7座',
    categoryId: 2,
    categoryName: 'SUV',
    price: 265000,
    originalPrice: 325000,
    brand: '丰田',
    model: '汉兰达',
    year: 2020,
    mileage: 3.5,
    color: '白色',
    fuelType: '汽油',
    transmission: '自动',
    displacement: '2.0T',
    description: '丰田汉兰达7座SUV，空间超大，适合家庭使用，四驱系统，通过性好，车况稳定可靠。',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=white%20toyota%20highlander%202020%20suv%20front%20view&image_size=square',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=white%20toyota%20highlander%202020%20suv%20side%20view&image_size=square',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=white%20toyota%20highlander%202020%20suv%20interior&image_size=square'
    ],
    coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=white%20toyota%20highlander%202020%20suv%20front%20view&image_size=square',
    sellerId: 2,
    sellerName: '测试用户',
    sellerPhone: '13900139000',
    location: '成都市武侯区',
    status: 1,
    views: 1780,
    favorites: 145,
    createdAt: dayjs().subtract(20, 'day').valueOf(),
    updatedAt: dayjs().subtract(20, 'day').valueOf()
  }
]

export const orders = [
  {
    id: 'ORD202405030001',
    productId: 1,
    productTitle: '2020款 宝马3系 325Li M运动套装',
    productImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=white%20bmw%203%20series%202020%20luxury%20sedan%20front%20view&image_size=square',
    price: 285000,
    quantity: 1,
    totalAmount: 285000,
    status: 0,
    statusText: '待付款',
    buyerId: 2,
    buyerName: '测试用户',
    sellerId: 1,
    sellerName: '管理员',
    addressId: 1,
    address: {
      id: 1,
      name: '张三',
      phone: '13800138000',
      province: '北京市',
      city: '北京市',
      district: '朝阳区',
      detail: '建国路88号SOHO现代城A座1001室',
      isDefault: true
    },
    paymentMethod: null,
    paidAt: null,
    shippedAt: null,
    deliveredAt: null,
    confirmedAt: null,
    createdAt: dayjs().subtract(1, 'hour').valueOf(),
    updatedAt: dayjs().subtract(1, 'hour').valueOf()
  },
  {
    id: 'ORD202405020002',
    productId: 3,
    productTitle: '2021款 奥迪A4L 40 TFSI 豪华动感型',
    productImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=gray%20audi%20a4l%202021%20sedan%20front%20view&image_size=square',
    price: 255000,
    quantity: 1,
    totalAmount: 255000,
    status: 2,
    statusText: '待收货',
    buyerId: 2,
    buyerName: '测试用户',
    sellerId: 1,
    sellerName: '管理员',
    addressId: 1,
    address: {
      id: 1,
      name: '张三',
      phone: '13800138000',
      province: '北京市',
      city: '北京市',
      district: '朝阳区',
      detail: '建国路88号SOHO现代城A座1001室',
      isDefault: true
    },
    paymentMethod: '支付宝',
    paidAt: dayjs().subtract(2, 'day').valueOf(),
    shippedAt: dayjs().subtract(1, 'day').valueOf(),
    deliveredAt: null,
    confirmedAt: null,
    createdAt: dayjs().subtract(3, 'day').valueOf(),
    updatedAt: dayjs().subtract(1, 'day').valueOf()
  },
  {
    id: 'ORD202404280003',
    productId: 4,
    productTitle: '2022款 特斯拉Model 3 Performance高性能版',
    productImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=black%20tesla%20model%203%202022%20performance%20front%20view&image_size=square',
    price: 298000,
    quantity: 1,
    totalAmount: 298000,
    status: 4,
    statusText: '已完成',
    buyerId: 2,
    buyerName: '测试用户',
    sellerId: 1,
    sellerName: '管理员',
    addressId: 1,
    address: {
      id: 1,
      name: '张三',
      phone: '13800138000',
      province: '北京市',
      city: '北京市',
      district: '朝阳区',
      detail: '建国路88号SOHO现代城A座1001室',
      isDefault: true
    },
    paymentMethod: '微信支付',
    paidAt: dayjs().subtract(5, 'day').valueOf(),
    shippedAt: dayjs().subtract(4, 'day').valueOf(),
    deliveredAt: dayjs().subtract(2, 'day').valueOf(),
    confirmedAt: dayjs().subtract(2, 'day').valueOf(),
    createdAt: dayjs().subtract(6, 'day').valueOf(),
    updatedAt: dayjs().subtract(2, 'day').valueOf()
  }
]

export const addresses = [
  {
    id: 1,
    name: '张三',
    phone: '13800138000',
    province: '北京市',
    city: '北京市',
    district: '朝阳区',
    detail: '建国路88号SOHO现代城A座1001室',
    isDefault: true,
    userId: 2
  },
  {
    id: 2,
    name: '李四',
    phone: '13900139000',
    province: '上海市',
    city: '上海市',
    district: '浦东新区',
    detail: '陆家嘴环路1000号恒生银行大厦',
    isDefault: false,
    userId: 2
  }
]

export const favorites = [
  {
    id: 1,
    userId: 2,
    productId: 1,
    createdAt: dayjs().subtract(3, 'day').valueOf()
  },
  {
    id: 2,
    userId: 2,
    productId: 4,
    createdAt: dayjs().subtract(5, 'day').valueOf()
  },
  {
    id: 3,
    userId: 2,
    productId: 5,
    createdAt: dayjs().subtract(7, 'day').valueOf()
  }
]

export const messages = [
  {
    id: 1,
    senderId: 1,
    senderName: '管理员',
    senderAvatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
    receiverId: 2,
    receiverName: '测试用户',
    content: '您好，请问有什么可以帮您的吗？',
    type: 'text',
    isRead: false,
    createdAt: dayjs().subtract(1, 'hour').valueOf()
  },
  {
    id: 2,
    senderId: 2,
    senderName: '测试用户',
    senderAvatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
    receiverId: 1,
    receiverName: '管理员',
    content: '您好，我想了解一下那款宝马3系的详细情况。',
    type: 'text',
    isRead: true,
    createdAt: dayjs().subtract(45, 'minute').valueOf()
  },
  {
    id: 3,
    senderId: 1,
    senderName: '管理员',
    senderAvatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
    receiverId: 2,
    receiverName: '测试用户',
    content: '好的，这款车是2020款宝马3系325Li M运动套装，目前行驶了2.5万公里，车况非常好，您什么时候方便可以来看看车？',
    type: 'text',
    isRead: false,
    createdAt: dayjs().subtract(30, 'minute').valueOf()
  }
]

export const reviews = [
  {
    id: 1,
    orderId: 'ORD202404280003',
    productId: 4,
    productTitle: '2022款 特斯拉Model 3 Performance高性能版',
    productImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=black%20tesla%20model%203%202022%20performance%20front%20view&image_size=square',
    userId: 2,
    userName: '测试用户',
    rating: 5,
    content: '车辆非常好，车况和描述一致，卖家服务态度也很好，交易过程很顺利，非常满意！',
    images: [],
    createdAt: dayjs().subtract(1, 'day').valueOf()
  }
]

export const reports = [
  {
    id: 1,
    userId: 2,
    userName: '测试用户',
    productId: 2,
    productTitle: '2019款 奔驰GLC GLC 260 L 4MATIC 动感型',
    type: '虚假信息',
    content: '这辆车的里程表好像被调过，实际里程应该更多。',
    status: 0,
    statusText: '待处理',
    createdAt: dayjs().subtract(2, 'day').valueOf()
  }
]

export const orderStatusMap = {
  0: { text: '待付款', color: 'warning' },
  1: { text: '待发货', color: 'primary' },
  2: { text: '待收货', color: 'info' },
  3: { text: '待评价', color: 'success' },
  4: { text: '已完成', color: 'success' },
  5: { text: '已取消', color: 'danger' }
}
