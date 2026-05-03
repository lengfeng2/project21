<template>
  <div class="product-detail-page">
    <AppHeader />
    
    <div class="main-content">
      <div class="container" v-loading="loading">
        <el-breadcrumb separator="/" class="breadcrumb">
          <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
          <el-breadcrumb-item :to="{ path: '/products' }">商品列表</el-breadcrumb-item>
          <el-breadcrumb-item>{{ product?.title }}</el-breadcrumb-item>
        </el-breadcrumb>
        
        <div class="product-container" v-if="product">
          <el-card shadow="hover">
            <el-row :gutter="40">
              <el-col :span="12">
                <div class="product-images">
                  <div class="main-image">
                    <el-image
                      :src="currentImage"
                      :preview-src-list="product.images"
                      fit="cover"
                      class="preview-image"
                    />
                  </div>
                  <div class="thumb-list">
                    <div
                      v-for="(img, index) in product.images"
                      :key="index"
                      class="thumb-item"
                      :class="{ active: currentImageIndex === index }"
                      @click="selectImage(index)"
                    >
                      <el-image :src="img" fit="cover" />
                    </div>
                  </div>
                </div>
              </el-col>
              
              <el-col :span="12">
                <div class="product-info">
                  <h1 class="product-title">{{ product.title }}</h1>
                  
                  <div class="product-price">
                    <span class="price-label">售价</span>
                    <span class="price-value">¥{{ formatPrice(product.price) }}</span>
                    <span class="price-unit">万</span>
                    <span class="original-price" v-if="product.originalPrice > product.price">
                      新车价 ¥{{ formatPrice(product.originalPrice) }}万
                    </span>
                  </div>
                  
                  <div class="product-stats">
                    <span class="stat-item">
                      <el-icon><View /></el-icon>
                      {{ product.views }} 次浏览
                    </span>
                    <span class="stat-item">
                      <el-icon><Star /></el-icon>
                      {{ product.favorites }} 人收藏
                    </span>
                    <span class="stat-item">
                      <el-icon><Location /></el-icon>
                      {{ product.location }}
                    </span>
                  </div>
                  
                  <el-divider />
                  
                  <div class="product-specs">
                    <div class="spec-row">
                      <span class="spec-label">品牌</span>
                      <span class="spec-value">{{ product.brand }}</span>
                    </div>
                    <div class="spec-row">
                      <span class="spec-label">车型</span>
                      <span class="spec-value">{{ product.model }}</span>
                    </div>
                    <div class="spec-row">
                      <span class="spec-label">上牌年份</span>
                      <span class="spec-value">{{ product.year }}年</span>
                    </div>
                    <div class="spec-row">
                      <span class="spec-label">行驶里程</span>
                      <span class="spec-value">{{ product.mileage }}万公里</span>
                    </div>
                    <div class="spec-row">
                      <span class="spec-label">颜色</span>
                      <span class="spec-value">{{ product.color }}</span>
                    </div>
                    <div class="spec-row">
                      <span class="spec-label">燃油类型</span>
                      <span class="spec-value">{{ product.fuelType }}</span>
                    </div>
                    <div class="spec-row">
                      <span class="spec-label">变速箱</span>
                      <span class="spec-value">{{ product.transmission }}</span>
                    </div>
                    <div class="spec-row">
                      <span class="spec-label">排量</span>
                      <span class="spec-value">{{ product.displacement }}</span>
                    </div>
                  </div>
                  
                  <el-divider />
                  
                  <div class="seller-info">
                    <div class="seller-header">
                      <el-avatar :src="product.sellerAvatar || 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'" :size="50">
                        <el-icon><User /></el-icon>
                      </el-avatar>
                      <div class="seller-detail">
                        <span class="seller-name">{{ product.sellerName }}</span>
                        <span class="seller-phone">
                          <el-icon><Phone /></el-icon>
                          {{ product.sellerPhone }}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div class="action-buttons">
                    <el-button
                      :type="isFavorite ? 'danger' : 'default'"
                      size="large"
                      :icon="isFavorite ? 'StarFilled' : 'Star'"
                      @click="toggleFavorite"
                    >
                      {{ isFavorite ? '已收藏' : '收藏' }}
                    </el-button>
                    <el-button
                      type="primary"
                      size="large"
                      icon="ShoppingCart"
                      @click="handleBuy"
                    >
                      立即购买
                    </el-button>
                    <el-button
                      size="large"
                      icon="ChatDotRound"
                      @click="handleChat"
                    >
                      联系卖家
                    </el-button>
                    <el-button
                      type="warning"
                      size="large"
                      icon="Warning"
                      text
                      @click="showReport = true"
                    >
                      举报
                    </el-button>
                  </div>
                </div>
              </el-col>
            </el-row>
          </el-card>
          
          <el-card shadow="hover" class="description-card">
            <template #header>
              <span class="card-header-title">车辆描述</span>
            </template>
            <div class="description-content">
              <p>{{ product.description }}</p>
            </div>
          </el-card>
          
          <el-card shadow="hover" class="reviews-card">
            <template #header>
              <span class="card-header-title">用户评价</span>
            </template>
            <div class="reviews-content" v-loading="reviewsLoading">
              <div v-if="reviews.length > 0">
                <div class="review-item" v-for="review in reviews" :key="review.id">
                  <div class="review-header">
                    <el-avatar :size="40">
                      <el-icon><User /></el-icon>
                    </el-avatar>
                    <div class="review-user">
                      <span class="user-name">{{ review.userName }}</span>
                      <div class="rating">
                        <el-rate
                          v-model="review.rating"
                          disabled
                          :max="5"
                        />
                      </div>
                    </div>
                    <span class="review-time">{{ formatDate(review.createdAt) }}</span>
                  </div>
                  <div class="review-content">
                    <p>{{ review.content }}</p>
                  </div>
                </div>
              </div>
              <el-empty v-else description="暂无评价" />
            </div>
          </el-card>
        </div>
      </div>
    </div>
    
    <el-dialog v-model="showAddressDialog" title="选择收货地址" width="600px">
      <div class="address-list">
        <el-radio-group v-model="selectedAddressId">
          <div
            v-for="address in addresses"
            :key="address.id"
            class="address-item"
            :class="{ selected: selectedAddressId === address.id }"
            @click="selectedAddressId = address.id"
          >
            <el-radio :value="address.id" />
            <div class="address-info">
              <div class="address-header">
                <span class="name">{{ address.name }}</span>
                <span class="phone">{{ address.phone }}</span>
                <el-tag v-if="address.isDefault" type="success" size="small">默认</el-tag>
              </div>
              <div class="address-detail">
                {{ address.province }}{{ address.city }}{{ address.district }}{{ address.detail }}
              </div>
            </div>
          </div>
        </el-radio-group>
        <div class="add-address">
          <el-button type="primary" text icon="Plus" @click="goAddresses">
            添加新地址
          </el-button>
        </div>
      </div>
      <template #footer>
        <el-button @click="showAddressDialog = false">取消</el-button>
        <el-button type="primary" :disabled="!selectedAddressId" @click="confirmBuy">
          确认购买
        </el-button>
      </template>
    </el-dialog>
    
    <el-dialog v-model="showReport" title="举报商品" width="500px">
      <el-form :model="reportForm" label-width="100px">
        <el-form-item label="举报类型">
          <el-select v-model="reportForm.type" placeholder="请选择举报类型" style="width: 100%">
            <el-option label="虚假信息" value="虚假信息" />
            <el-option label="价格欺诈" value="价格欺诈" />
            <el-option label="事故车" value="事故车" />
            <el-option label="泡水车" value="泡水车" />
            <el-option label="其他问题" value="其他问题" />
          </el-select>
        </el-form-item>
        <el-form-item label="举报描述">
          <el-input
            v-model="reportForm.content"
            type="textarea"
            :rows="4"
            placeholder="请详细描述问题"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showReport = false">取消</el-button>
        <el-button type="primary" @click="submitReport">提交</el-button>
      </template>
    </el-dialog>
    
    <AppFooter />
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { api } from '@/api'
import { ElMessage, ElMessageBox } from 'element-plus'
import dayjs from 'dayjs'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const loading = ref(false)
const reviewsLoading = ref(false)
const product = ref(null)
const currentImageIndex = ref(0)
const isFavorite = ref(false)
const showAddressDialog = ref(false)
const showReport = ref(false)
const addresses = ref([])
const selectedAddressId = ref(null)
const reviews = ref([])

const reportForm = ref({
  type: '',
  content: ''
})

const currentImage = computed(() => {
  return product.value?.images[currentImageIndex.value] || ''
})

const formatPrice = (price) => {
  return (price / 10000).toFixed(2)
}

const formatDate = (timestamp) => {
  return dayjs(timestamp).format('YYYY-MM-DD HH:mm')
}

const selectImage = (index) => {
  currentImageIndex.value = index
}

const fetchProduct = async () => {
  loading.value = true
  try {
    const res = await api.getProductById(route.params.id)
    product.value = res.data
    
    if (userStore.isLoggedIn && userStore.userInfo) {
      const favoriteRes = await api.checkFavorite(userStore.userInfo.id, product.value.id)
      isFavorite.value = favoriteRes.data.isFavorite
    }
  } catch (e) {
    ElMessage.error(e.message || '获取商品信息失败')
  } finally {
    loading.value = false
  }
}

const fetchReviews = async () => {
  reviewsLoading.value = true
  try {
    const res = await api.getReviews({
      productId: route.params.id
    })
    reviews.value = res.data.list || []
  } catch (e) {
    console.error(e)
    reviews.value = []
  } finally {
    reviewsLoading.value = false
  }
}

const toggleFavorite = async () => {
  if (!userStore.isLoggedIn) {
    ElMessage.warning('请先登录')
    router.push('/login')
    return
  }
  
  if (!userStore.userInfo) {
    ElMessage.warning('用户信息异常，请重新登录')
    router.push('/login')
    return
  }
  
  try {
    const res = await api.toggleFavorite(userStore.userInfo.id, product.value.id)
    isFavorite.value = res.data.isFavorite
    ElMessage.success(res.data.isFavorite ? '收藏成功' : '取消收藏')
  } catch (e) {
    ElMessage.error(e.message || '操作失败')
  }
}

const handleBuy = async () => {
  if (!userStore.isLoggedIn) {
    ElMessage.warning('请先登录')
    router.push('/login')
    return
  }
  
  if (!userStore.userInfo) {
    ElMessage.warning('用户信息异常，请重新登录')
    router.push('/login')
    return
  }
  
  try {
    const res = await api.getAddresses(userStore.userInfo.id)
    addresses.value = res.data
    
    if (addresses.value.length === 0) {
      ElMessage.warning('请先添加收货地址')
      router.push('/addresses')
      return
    }
    
    const defaultAddress = addresses.value.find(a => a.isDefault)
    selectedAddressId.value = defaultAddress ? defaultAddress.id : addresses.value[0].id
    
    showAddressDialog.value = true
  } catch (e) {
    ElMessage.error(e.message || '获取地址失败')
  }
}

const goAddresses = () => {
  showAddressDialog.value = false
  router.push('/addresses')
}

const confirmBuy = async () => {
  if (!selectedAddressId.value) {
    ElMessage.warning('请选择收货地址')
    return
  }
  
  if (!userStore.userInfo) {
    ElMessage.warning('用户信息异常，请重新登录')
    router.push('/login')
    return
  }
  
  const address = addresses.value.find(a => a.id === selectedAddressId.value)
  
  try {
    const orderData = {
      productId: product.value.id,
      productTitle: product.value.title,
      productImage: product.value.coverImage,
      price: product.value.price,
      quantity: 1,
      totalAmount: product.value.price,
      buyerId: userStore.userInfo.id,
      buyerName: userStore.userInfo.nickname,
      sellerId: product.value.sellerId,
      sellerName: product.value.sellerName,
      addressId: address.id,
      address: address
    }
    
    const res = await api.createOrder(orderData)
    showAddressDialog.value = false
    ElMessage.success('订单创建成功')
    router.push(`/payment/${res.data.id}`)
  } catch (e) {
    ElMessage.error(e.message || '创建订单失败')
  }
}

const handleChat = async () => {
  if (!userStore.isLoggedIn) {
    ElMessage.warning('请先登录')
    router.push('/login')
    return
  }
  
  if (!userStore.userInfo) {
    ElMessage.warning('用户信息异常，请重新登录')
    router.push('/login')
    return
  }
  
  if (!product.value) return
  
  if (product.value.sellerId === userStore.userInfo.id) {
    ElMessage.warning('不能联系自己')
    return
  }
  
  try {
    const sellerAvatar = 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
    
    const existingMessages = await api.getMessages(userStore.userInfo.id, product.value.sellerId)
    
    if (existingMessages.data.length === 0) {
      await api.sendMessage({
        senderId: userStore.userInfo.id,
        senderName: userStore.userInfo.nickname,
        senderAvatar: userStore.userInfo.avatar || sellerAvatar,
        receiverId: product.value.sellerId,
        receiverName: product.value.sellerName,
        receiverAvatar: sellerAvatar,
        content: `您好，我对您的商品「${product.value.title}」很感兴趣，想了解更多详情。`
      })
    }
    
    router.push({
      path: '/messages',
      query: {
        contactId: product.value.sellerId,
        contactName: product.value.sellerName
      }
    })
  } catch (e) {
    ElMessage.error(e.message || '发起聊天失败')
  }
}

const submitReport = async () => {
  if (!userStore.isLoggedIn) {
    ElMessage.warning('请先登录')
    router.push('/login')
    return
  }
  
  if (!userStore.userInfo) {
    ElMessage.warning('用户信息异常，请重新登录')
    router.push('/login')
    return
  }
  
  if (!reportForm.value.type) {
    ElMessage.warning('请选择举报类型')
    return
  }
  
  if (!reportForm.value.content.trim()) {
    ElMessage.warning('请填写举报描述')
    return
  }
  
  try {
    await api.createReport({
      userId: userStore.userInfo.id,
      userName: userStore.userInfo.nickname,
      productId: product.value.id,
      productTitle: product.value.title,
      type: reportForm.value.type,
      content: reportForm.value.content
    })
    ElMessage.success('举报提交成功，我们会尽快处理')
    showReport.value = false
  } catch (e) {
    ElMessage.error(e.message || '提交失败')
  }
}

onMounted(() => {
  fetchProduct()
  fetchReviews()
})
</script>

<style lang="scss" scoped>
.product-detail-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  
  .container {
    width: 1200px;
    margin: 0 auto;
  }
  
  .main-content {
    flex: 1;
    padding: 20px 0;
    background-color: #f5f5f5;
  }
  
  .breadcrumb {
    margin-bottom: 20px;
  }
  
  .product-container {
    .product-images {
      .main-image {
        width: 100%;
        height: 400px;
        border-radius: 8px;
        overflow: hidden;
        
        .preview-image {
          width: 100%;
          height: 100%;
        }
      }
      
      .thumb-list {
        display: flex;
        gap: 10px;
        margin-top: 15px;
        
        .thumb-item {
          width: 80px;
          height: 60px;
          border-radius: 4px;
          overflow: hidden;
          cursor: pointer;
          border: 2px solid transparent;
          
          &.active {
            border-color: #409eff;
          }
          
          img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
        }
      }
    }
    
    .product-info {
      .product-title {
        font-size: 22px;
        font-weight: 500;
        color: #303133;
        margin: 0 0 15px 0;
        line-height: 1.5;
      }
      
      .product-price {
        display: flex;
        align-items: baseline;
        padding: 15px;
        background-color: #fff5f5;
        border-radius: 8px;
        margin-bottom: 15px;
        
        .price-label {
          color: #909399;
          font-size: 14px;
          margin-right: 10px;
        }
        
        .price-value {
          font-size: 32px;
          font-weight: bold;
          color: #f56c6c;
        }
        
        .price-unit {
          font-size: 14px;
          color: #f56c6c;
          margin-left: 5px;
        }
        
        .original-price {
          margin-left: 20px;
          font-size: 14px;
          color: #c0c4cc;
          text-decoration: line-through;
        }
      }
      
      .product-stats {
        display: flex;
        gap: 30px;
        margin-bottom: 15px;
        
        .stat-item {
          display: flex;
          align-items: center;
          color: #909399;
          font-size: 14px;
          
          .el-icon {
            margin-right: 5px;
          }
        }
      }
      
      .product-specs {
        .spec-row {
          display: flex;
          padding: 10px 0;
          border-bottom: 1px solid #ebeef5;
          
          &:last-child {
            border-bottom: none;
          }
          
          .spec-label {
            width: 100px;
            color: #909399;
            font-size: 14px;
          }
          
          .spec-value {
            flex: 1;
            color: #303133;
            font-size: 14px;
          }
        }
      }
      
      .seller-info {
        .seller-header {
          display: flex;
          align-items: center;
          
          .seller-detail {
            display: flex;
            flex-direction: column;
            margin-left: 15px;
            
            .seller-name {
              font-size: 16px;
              font-weight: 500;
              color: #303133;
            }
            
            .seller-phone {
              font-size: 14px;
              color: #909399;
              margin-top: 5px;
              
              .el-icon {
                margin-right: 5px;
              }
            }
          }
        }
      }
      
      .action-buttons {
        display: flex;
        gap: 15px;
        margin-top: 30px;
        
        .el-button {
          flex: 1;
          height: 48px;
          font-size: 16px;
        }
      }
    }
  }
  
  .description-card,
  .reviews-card {
    margin-top: 20px;
    
    .card-header-title {
      font-size: 18px;
      font-weight: 500;
      color: #303133;
    }
    
    .description-content {
      p {
        margin: 0;
        line-height: 1.8;
        color: #606266;
        font-size: 14px;
      }
    }
    
    .reviews-content {
      .review-item {
        padding: 15px 0;
        border-bottom: 1px solid #ebeef5;
        
        &:last-child {
          border-bottom: none;
        }
        
        .review-header {
          display: flex;
          align-items: center;
          
          .review-user {
            margin-left: 12px;
            
            .user-name {
              font-size: 14px;
              font-weight: 500;
              color: #303133;
            }
          }
          
          .review-time {
            margin-left: auto;
            font-size: 12px;
            color: #909399;
          }
        }
        
        .review-content {
          margin-top: 10px;
          padding-left: 52px;
          
          p {
            margin: 0;
            font-size: 14px;
            color: #606266;
            line-height: 1.6;
          }
        }
      }
    }
  }
  
  .address-list {
    .address-item {
      display: flex;
      align-items: flex-start;
      padding: 15px;
      border: 1px solid #ebeef5;
      border-radius: 8px;
      margin-bottom: 10px;
      cursor: pointer;
      
      &.selected {
        border-color: #409eff;
        background-color: #ecf5ff;
      }
      
      .address-info {
        margin-left: 10px;
        flex: 1;
        
        .address-header {
          display: flex;
          align-items: center;
          margin-bottom: 8px;
          
          .name {
            font-weight: 500;
            color: #303133;
          }
          
          .phone {
            margin-left: 15px;
            color: #606266;
          }
          
          .el-tag {
            margin-left: 10px;
          }
        }
        
        .address-detail {
          color: #909399;
          font-size: 14px;
        }
      }
    }
    
    .add-address {
      margin-top: 15px;
    }
  }
}
</style>
