<template>
  <div class="order-detail-page">
    <AppHeader />
    
    <div class="main-content">
      <div class="container" v-loading="loading">
        <el-breadcrumb separator="/" class="breadcrumb">
          <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
          <el-breadcrumb-item :to="{ path: '/orders' }">订单管理</el-breadcrumb-item>
          <el-breadcrumb-item>订单详情</el-breadcrumb-item>
        </el-breadcrumb>
        
        <div v-if="order">
          <el-card shadow="hover" class="status-card">
            <div class="order-status">
              <div class="status-icon">
                <el-icon :size="48" :color="statusColor">
                  <component :is="statusIcon" />
                </el-icon>
              </div>
              <div class="status-info">
                <h2 class="status-text">{{ order.statusText }}</h2>
                <p class="status-desc">{{ statusDesc }}</p>
              </div>
            </div>
            
            <el-steps
              :active="stepActive"
              align-center
              finish-status="success"
              class="order-steps"
            >
              <el-step title="提交订单" />
              <el-step title="支付订单" />
              <el-step title="卖家发货" />
              <el-step title="确认收货" />
              <el-step title="完成评价" />
            </el-steps>
          </el-card>
          
          <el-card shadow="hover" class="info-card">
            <template #header>
              <span class="card-title">收货信息</span>
            </template>
            <div class="address-info">
              <div class="address-header">
                <span class="name">{{ order.address?.name }}</span>
                <span class="phone">{{ order.address?.phone }}</span>
                <el-tag v-if="order.address?.isDefault" type="success" size="small">默认</el-tag>
              </div>
              <div class="address-detail">
                {{ order.address?.province }}{{ order.address?.city }}{{ order.address?.district }}{{ order.address?.detail }}
              </div>
            </div>
          </el-card>
          
          <el-card shadow="hover" class="info-card">
            <template #header>
              <span class="card-title">订单信息</span>
            </template>
            <div class="order-info-grid">
              <div class="info-item">
                <span class="info-label">订单编号：</span>
                <span class="info-value">{{ order.id }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">创建时间：</span>
                <span class="info-value">{{ formatDate(order.createdAt) }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">支付方式：</span>
                <span class="info-value">{{ order.paymentMethod || '未支付' }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">支付时间：</span>
                <span class="info-value">{{ order.paidAt ? formatDate(order.paidAt) : '-' }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">发货时间：</span>
                <span class="info-value">{{ order.shippedAt ? formatDate(order.shippedAt) : '-' }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">确认收货：</span>
                <span class="info-value">{{ order.confirmedAt ? formatDate(order.confirmedAt) : '-' }}</span>
              </div>
            </div>
          </el-card>
          
          <el-card shadow="hover" class="info-card">
            <template #header>
              <span class="card-title">商品信息</span>
            </template>
            <div class="product-info" @click="goDetail(order.productId)">
              <el-image
                :src="order.productImage"
                fit="cover"
                class="product-image"
              >
                <template #placeholder>
                  <div class="image-placeholder">
                    <el-icon :size="32"><Picture /></el-icon>
                  </div>
                </template>
              </el-image>
              <div class="product-detail">
                <h4 class="product-title">{{ order.productTitle }}</h4>
                <div class="product-price">
                  <span class="price">¥{{ formatPrice(order.price) }}万</span>
                  <span class="quantity">x {{ order.quantity }}</span>
                </div>
              </div>
              <div class="product-amount">
                <span class="amount-label">商品金额：</span>
                <span class="amount-value">¥{{ formatPrice(order.totalAmount) }}万</span>
              </div>
            </div>
          </el-card>
          
          <el-card shadow="hover" class="info-card">
            <template #header>
              <span class="card-title">订单金额</span>
            </template>
            <div class="amount-info">
              <div class="amount-row">
                <span class="amount-label">商品金额</span>
                <span class="amount-value">¥{{ formatPrice(order.totalAmount) }}万</span>
              </div>
              <div class="amount-row">
                <span class="amount-label">运费</span>
                <span class="amount-value">¥0.00</span>
              </div>
              <el-divider />
              <div class="amount-row total">
                <span class="amount-label">实付金额</span>
                <span class="amount-value">¥{{ formatPrice(order.totalAmount) }}万</span>
              </div>
            </div>
          </el-card>
          
          <div class="action-section">
            <el-button
              v-if="order.status === 0"
              type="warning"
              size="large"
              @click="cancelOrder"
            >
              取消订单
            </el-button>
            <el-button
              v-if="order.status === 0"
              type="primary"
              size="large"
              @click="goPayment"
            >
              去支付
            </el-button>
            <el-button
              v-if="order.status === 1"
              type="primary"
              size="large"
              @click="shipOrder"
            >
              发货
            </el-button>
            <el-button
              v-if="order.status === 2"
              type="primary"
              size="large"
              @click="confirmReceive"
            >
              确认收货
            </el-button>
            <el-button
              v-if="order.status === 3"
              type="primary"
              size="large"
              @click="showReviewDialog = true"
            >
              去评价
            </el-button>
          </div>
        </div>
      </div>
    </div>
    
    <el-dialog v-model="showReviewDialog" title="评价订单" width="600px">
      <el-form :model="reviewForm" label-width="100px">
        <el-form-item label="评分">
          <el-rate
            v-model="reviewForm.rating"
            :max="5"
            show-text
            :texts="['极差', '失望', '一般', '满意', '惊喜']"
          />
        </el-form-item>
        <el-form-item label="评价内容">
          <el-input
            v-model="reviewForm.content"
            type="textarea"
            :rows="4"
            placeholder="请输入评价内容"
            maxlength="500"
            show-word-limit
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showReviewDialog = false">取消</el-button>
        <el-button type="primary" @click="submitReview">提交评价</el-button>
      </template>
    </el-dialog>
    
    <AppFooter />
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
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
const order = ref(null)
const showReviewDialog = ref(false)

const reviewForm = reactive({
  rating: 5,
  content: ''
})

const formatPrice = (price) => {
  return (price / 10000).toFixed(2)
}

const formatDate = (timestamp) => {
  return dayjs(timestamp).format('YYYY-MM-DD HH:mm:ss')
}

const stepActive = computed(() => {
  if (!order.value) return 0
  const status = order.value.status
  if (status === 5) return 0
  return Math.min(status, 4)
})

const statusIcon = computed(() => {
  if (!order.value) return 'Clock'
  const status = order.value.status
  const iconMap = {
    0: 'Wallet',
    1: 'Truck',
    2: 'Box',
    3: 'EditPen',
    4: 'CircleCheck',
    5: 'CircleClose'
  }
  return iconMap[status] || 'Clock'
})

const statusColor = computed(() => {
  if (!order.value) return '#909399'
  const status = order.value.status
  const colorMap = {
    0: '#e6a23c',
    1: '#409eff',
    2: '#909399',
    3: '#67c23a',
    4: '#67c23a',
    5: '#f56c6c'
  }
  return colorMap[status] || '#909399'
})

const statusDesc = computed(() => {
  if (!order.value) return ''
  const status = order.value.status
  const descMap = {
    0: '请尽快完成支付',
    1: '等待卖家发货',
    2: '商品已发货，请耐心等待',
    3: '请对商品进行评价',
    4: '交易已完成',
    5: '订单已取消'
  }
  return descMap[status] || ''
})

const goDetail = (id) => {
  router.push(`/products/${id}`)
}

const goPayment = () => {
  router.push(`/payment/${order.value.id}`)
}

const fetchOrder = async () => {
  loading.value = true
  try {
    const res = await api.getOrderById(route.params.id)
    order.value = res.data
  } catch (e) {
    ElMessage.error(e.message || '获取订单详情失败')
  } finally {
    loading.value = false
  }
}

const cancelOrder = async () => {
  try {
    await ElMessageBox.confirm('确定要取消该订单吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    await api.cancelOrder(order.value.id)
    ElMessage.success('订单已取消')
    fetchOrder()
  } catch (e) {
    if (e !== 'cancel') {
      ElMessage.error(e.message || '操作失败')
    }
  }
}

const shipOrder = async () => {
  try {
    await ElMessageBox.confirm('确定要发货吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    await api.shipOrder(order.value.id)
    ElMessage.success('发货成功')
    fetchOrder()
  } catch (e) {
    if (e !== 'cancel') {
      ElMessage.error(e.message || '操作失败')
    }
  }
}

const confirmReceive = async () => {
  try {
    await ElMessageBox.confirm('确定要确认收货吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    await api.confirmReceive(order.value.id)
    ElMessage.success('确认收货成功')
    fetchOrder()
  } catch (e) {
    if (e !== 'cancel') {
      ElMessage.error(e.message || '操作失败')
    }
  }
}

const submitReview = async () => {
  if (!reviewForm.content.trim()) {
    ElMessage.warning('请输入评价内容')
    return
  }
  
  try {
    await api.createReview({
      orderId: order.value.id,
      productId: order.value.productId,
      productTitle: order.value.productTitle,
      productImage: order.value.productImage,
      userId: userStore.userInfo.id,
      userName: userStore.userInfo.nickname,
      rating: reviewForm.rating,
      content: reviewForm.content
    })
    ElMessage.success('评价成功')
    showReviewDialog.value = false
    fetchOrder()
  } catch (e) {
    ElMessage.error(e.message || '评价失败')
  }
}

onMounted(() => {
  fetchOrder()
})
</script>

<style lang="scss" scoped>
.order-detail-page {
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
  
  .status-card {
    margin-bottom: 20px;
    
    .order-status {
      display: flex;
      align-items: center;
      margin-bottom: 30px;
      
      .status-icon {
        width: 80px;
        height: 80px;
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: #f5f7fa;
        border-radius: 50%;
      }
      
      .status-info {
        margin-left: 20px;
        
        .status-text {
          margin: 0 0 8px 0;
          font-size: 24px;
          font-weight: 500;
          color: #303133;
        }
        
        .status-desc {
          margin: 0;
          font-size: 14px;
          color: #909399;
        }
      }
    }
    
    .order-steps {
      padding: 0 50px;
    }
  }
  
  .info-card {
    margin-bottom: 20px;
    
    .card-title {
      font-size: 16px;
      font-weight: 500;
      color: #303133;
    }
  }
  
  .address-info {
    .address-header {
      display: flex;
      align-items: center;
      margin-bottom: 10px;
      
      .name {
        font-size: 16px;
        font-weight: 500;
        color: #303133;
      }
      
      .phone {
        margin-left: 20px;
        font-size: 14px;
        color: #606266;
      }
      
      .el-tag {
        margin-left: 10px;
      }
    }
    
    .address-detail {
      font-size: 14px;
      color: #606266;
    }
  }
  
  .order-info-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
    
    .info-item {
      display: flex;
      
      .info-label {
        width: 100px;
        color: #909399;
        font-size: 14px;
        flex-shrink: 0;
      }
      
      .info-value {
        flex: 1;
        color: #303133;
        font-size: 14px;
      }
    }
  }
  
  .product-info {
    display: flex;
    align-items: center;
    justify-content: space-between;
    cursor: pointer;
    
    .product-image {
      width: 120px;
      height: 90px;
      border-radius: 4px;
      overflow: hidden;
    }
    
    .image-placeholder {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: #f5f7fa;
      color: #c0c4cc;
    }
    
    .product-detail {
      margin-left: 15px;
      flex: 1;
      
      .product-title {
        margin: 0 0 8px 0;
        font-size: 14px;
        font-weight: 500;
        color: #303133;
        line-height: 1.4;
        
        &:hover {
          color: #409eff;
        }
      }
      
      .product-price {
        .price {
          font-size: 16px;
          font-weight: 500;
          color: #f56c6c;
        }
        
        .quantity {
          margin-left: 10px;
          font-size: 14px;
          color: #909399;
        }
      }
    }
    
    .product-amount {
      text-align: right;
      
      .amount-label {
        font-size: 14px;
        color: #909399;
      }
      
      .amount-value {
        font-size: 18px;
        font-weight: bold;
        color: #f56c6c;
      }
    }
  }
  
  .amount-info {
    max-width: 400px;
    margin-left: auto;
    
    .amount-row {
      display: flex;
      justify-content: space-between;
      padding: 8px 0;
      
      &.total {
        .amount-label {
          font-size: 16px;
          font-weight: 500;
          color: #303133;
        }
        
        .amount-value {
          font-size: 24px;
          font-weight: bold;
          color: #f56c6c;
        }
      }
      
      .amount-label {
        font-size: 14px;
        color: #606266;
      }
      
      .amount-value {
        font-size: 14px;
        color: #303133;
      }
    }
  }
  
  .action-section {
    display: flex;
    justify-content: flex-end;
    gap: 15px;
    padding: 20px 0;
  }
}
</style>
