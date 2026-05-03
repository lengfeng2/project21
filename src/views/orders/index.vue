<template>
  <div class="orders-page">
    <AppHeader />
    
    <div class="main-content">
      <div class="container">
        <el-card shadow="never" class="tab-card">
          <el-tabs v-model="activeTab" @tab-click="handleTabClick">
            <el-tab-pane label="全部订单" name="">
              <template #label>
                <span>全部订单</span>
              </template>
            </el-tab-pane>
            <el-tab-pane label="待付款" name="0">
              <template #label>
                <span>待付款</span>
                <el-badge :value="orderCounts[0]" :hidden="orderCounts[0] === 0" class="tab-badge" />
              </template>
            </el-tab-pane>
            <el-tab-pane label="待发货" name="1">
              <template #label>
                <span>待发货</span>
                <el-badge :value="orderCounts[1]" :hidden="orderCounts[1] === 0" class="tab-badge" />
              </template>
            </el-tab-pane>
            <el-tab-pane label="待收货" name="2">
              <template #label>
                <span>待收货</span>
                <el-badge :value="orderCounts[2]" :hidden="orderCounts[2] === 0" class="tab-badge" />
              </template>
            </el-tab-pane>
            <el-tab-pane label="待评价" name="3">
              <template #label>
                <span>待评价</span>
                <el-badge :value="orderCounts[3]" :hidden="orderCounts[3] === 0" class="tab-badge" />
              </template>
            </el-tab-pane>
            <el-tab-pane label="已完成" name="4">
              <template #label>
                <span>已完成</span>
              </template>
            </el-tab-pane>
            <el-tab-pane label="已取消" name="5">
              <template #label>
                <span>已取消</span>
              </template>
            </el-tab-pane>
          </el-tabs>
        </el-card>
        
        <div class="order-list" v-loading="loading">
          <el-card
            v-for="order in orders"
            :key="order.id"
            shadow="hover"
            class="order-card"
          >
            <div class="order-header">
              <div class="order-info">
                <span class="order-no">订单号：{{ order.id }}</span>
                <span class="order-time">{{ formatDate(order.createdAt) }}</span>
              </div>
              <el-tag :type="getStatusType(order.status)" size="small">
                {{ order.statusText }}
              </el-tag>
            </div>
            
            <el-divider />
            
            <div class="order-body">
              <div class="product-info" @click="goDetail(order.productId)">
                <el-image
                  :src="order.productImage"
                  fit="cover"
                  class="product-image"
                >
                  <template #placeholder>
                    <div class="image-placeholder">
                      <el-icon :size="24"><Picture /></el-icon>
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
              </div>
              
              <div class="order-amount">
                <span class="amount-label">订单金额：</span>
                <span class="amount-value">¥{{ formatPrice(order.totalAmount) }}万</span>
              </div>
            </div>
            
            <el-divider />
            
            <div class="order-footer">
              <div class="buyer-info">
                <span>收货人：{{ order.address?.name }}</span>
                <span class="info-divider">|</span>
                <span>{{ order.address?.phone }}</span>
                <span class="info-divider">|</span>
                <span>{{ order.address?.province }}{{ order.address?.city }}{{ order.address?.district }}{{ order.address?.detail }}</span>
              </div>
              <div class="order-actions">
                <el-button size="small" @click="goOrderDetail(order.id)">
                  订单详情
                </el-button>
                
                <el-button
                  v-if="order.status === 0"
                  type="warning"
                  size="small"
                  @click="cancelOrder(order)"
                >
                  取消订单
                </el-button>
                <el-button
                  v-if="order.status === 0"
                  type="primary"
                  size="small"
                  @click="goPayment(order.id)"
                >
                  去支付
                </el-button>
                
                <el-button
                  v-if="order.status === 1"
                  type="primary"
                  size="small"
                  @click="shipOrder(order)"
                >
                  发货
                </el-button>
                
                <el-button
                  v-if="order.status === 2"
                  type="primary"
                  size="small"
                  @click="confirmReceive(order)"
                >
                  确认收货
                </el-button>
                
                <el-button
                  v-if="order.status === 3"
                  type="primary"
                  size="small"
                  @click="goReview(order)"
                >
                  去评价
                </el-button>
              </div>
            </div>
          </el-card>
        </div>
        
        <div class="empty-tip" v-if="!loading && orders.length === 0">
          <el-empty description="暂无订单">
            <el-button type="primary" @click="goProducts">去逛逛</el-button>
          </el-empty>
        </div>
        
        <div class="pagination-section" v-if="total > 0">
          <el-pagination
            v-model:current-page="currentPage"
            v-model:page-size="pageSize"
            :page-sizes="[10, 20, 50]"
            :total="total"
            layout="total, sizes, prev, pager, next, jumper"
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
          />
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
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { api } from '@/api'
import { ElMessage, ElMessageBox } from 'element-plus'
import dayjs from 'dayjs'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'

const router = useRouter()
const userStore = useUserStore()

const loading = ref(false)
const activeTab = ref('')
const orders = ref([])
const total = ref(0)
const currentPage = ref(1)
const pageSize = ref(10)
const orderCounts = ref([0, 0, 0, 0])
const showReviewDialog = ref(false)
const currentOrder = ref(null)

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

const getStatusType = (status) => {
  const typeMap = {
    0: 'warning',
    1: 'primary',
    2: 'info',
    3: 'success',
    4: 'success',
    5: 'danger'
  }
  return typeMap[status] || 'info'
}

const goDetail = (id) => {
  router.push(`/products/${id}`)
}

const goOrderDetail = (id) => {
  router.push(`/orders/${id}`)
}

const goPayment = (orderId) => {
  router.push(`/payment/${orderId}`)
}

const goProducts = () => {
  router.push('/products')
}

const goReview = (order) => {
  currentOrder.value = order
  reviewForm.rating = 5
  reviewForm.content = ''
  showReviewDialog.value = true
}

const fetchOrders = async () => {
  if (!userStore.isLoggedIn) return
  
  loading.value = true
  try {
    const params = {
      page: currentPage.value,
      pageSize: pageSize.value
    }
    
    if (activeTab.value !== '') {
      params.status = parseInt(activeTab.value)
    }
    
    const res = await api.getOrders(userStore.userInfo.id, params)
    orders.value = res.data.list
    total.value = res.data.total
    
    const allRes = await api.getOrders(userStore.userInfo.id, {
      page: 1,
      pageSize: 1000
    })
    const allOrders = allRes.data.list
    orderCounts.value[0] = allOrders.filter(o => o.status === 0).length
    orderCounts.value[1] = allOrders.filter(o => o.status === 1).length
    orderCounts.value[2] = allOrders.filter(o => o.status === 2).length
    orderCounts.value[3] = allOrders.filter(o => o.status === 3).length
  } catch (e) {
    ElMessage.error(e.message || '获取订单列表失败')
  } finally {
    loading.value = false
  }
}

const handleTabClick = () => {
  currentPage.value = 1
  fetchOrders()
}

const cancelOrder = async (order) => {
  try {
    await ElMessageBox.confirm('确定要取消该订单吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    await api.cancelOrder(order.id)
    ElMessage.success('订单已取消')
    fetchOrders()
  } catch (e) {
    if (e !== 'cancel') {
      ElMessage.error(e.message || '操作失败')
    }
  }
}

const shipOrder = async (order) => {
  try {
    await ElMessageBox.confirm('确定要发货吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    await api.shipOrder(order.id)
    ElMessage.success('发货成功')
    fetchOrders()
  } catch (e) {
    if (e !== 'cancel') {
      ElMessage.error(e.message || '操作失败')
    }
  }
}

const confirmReceive = async (order) => {
  try {
    await ElMessageBox.confirm('确定要确认收货吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    await api.confirmReceive(order.id)
    ElMessage.success('确认收货成功')
    fetchOrders()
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
  
  if (!currentOrder.value) return
  
  try {
    await api.createReview({
      orderId: currentOrder.value.id,
      productId: currentOrder.value.productId,
      productTitle: currentOrder.value.productTitle,
      productImage: currentOrder.value.productImage,
      userId: userStore.userInfo.id,
      userName: userStore.userInfo.nickname,
      rating: reviewForm.rating,
      content: reviewForm.content
    })
    ElMessage.success('评价成功')
    showReviewDialog.value = false
    fetchOrders()
  } catch (e) {
    ElMessage.error(e.message || '评价失败')
  }
}

const handleSizeChange = (val) => {
  pageSize.value = val
  currentPage.value = 1
  fetchOrders()
}

const handleCurrentChange = (val) => {
  currentPage.value = val
  fetchOrders()
}

onMounted(() => {
  fetchOrders()
})
</script>

<style lang="scss" scoped>
.orders-page {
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
  
  .tab-card {
    margin-bottom: 20px;
    
    .tab-badge {
      margin-left: 5px;
    }
    
    .el-tabs__nav-wrap::after {
      display: none;
    }
  }
  
  .order-list {
    .order-card {
      margin-bottom: 15px;
      
      .order-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        
        .order-info {
          .order-no {
            font-size: 14px;
            color: #606266;
          }
          
          .order-time {
            margin-left: 20px;
            font-size: 14px;
            color: #909399;
          }
        }
      }
      
      .order-body {
        display: flex;
        justify-content: space-between;
        align-items: center;
        
        .product-info {
          display: flex;
          align-items: center;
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
            
            .product-title {
              margin: 0 0 8px 0;
              font-size: 14px;
              font-weight: 500;
              color: #303133;
              line-height: 1.4;
              display: -webkit-box;
              -webkit-line-clamp: 2;
              -webkit-box-orient: vertical;
              overflow: hidden;
              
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
        }
        
        .order-amount {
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
      
      .order-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        
        .buyer-info {
          font-size: 13px;
          color: #909399;
          
          .info-divider {
            margin: 0 10px;
            color: #c0c4cc;
          }
        }
        
        .order-actions {
          display: flex;
          gap: 10px;
        }
      }
    }
  }
  
  .empty-tip {
    padding: 60px 0;
  }
  
  .pagination-section {
    display: flex;
    justify-content: center;
    margin-top: 30px;
  }
}
</style>
