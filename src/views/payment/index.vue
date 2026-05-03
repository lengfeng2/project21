<template>
  <div class="payment-page">
    <AppHeader />
    
    <div class="main-content">
      <div class="container" v-loading="loading">
        <el-card shadow="hover" class="payment-card">
          <template #header>
            <span class="card-title">订单支付</span>
          </template>
          
          <div v-if="order">
            <div class="order-summary">
              <h3 class="order-title">{{ order.productTitle }}</h3>
              <div class="order-amount">
                <span class="amount-label">支付金额：</span>
                <span class="amount-value">¥{{ formatPrice(order.totalAmount) }}万</span>
              </div>
            </div>
            
            <el-divider />
            
            <div class="payment-methods">
              <h4 class="section-title">选择支付方式</h4>
              <div class="method-list">
                <div
                  v-for="method in paymentMethods"
                  :key="method.value"
                  class="method-item"
                  :class="{ selected: selectedMethod === method.value }"
                  @click="selectedMethod = method.value"
                >
                  <el-radio :value="method.value" v-model="selectedMethod">
                    <div class="method-content">
                      <el-icon :size="28" :color="method.color">
                        <component :is="method.icon" />
                      </el-icon>
                      <span class="method-name">{{ method.name }}</span>
                    </div>
                  </el-radio>
                </div>
              </div>
            </div>
            
            <el-divider />
            
            <div class="payment-password" v-if="showPassword">
              <h4 class="section-title">支付密码</h4>
              <el-input
                v-model="paymentPassword"
                type="password"
                placeholder="请输入支付密码"
                show-password
                style="max-width: 300px"
              >
                <template #append>
                  <el-button type="primary" :loading="paying" @click="handlePay">确认支付</el-button>
                </template>
              </el-input>
              <p class="password-tip">测试密码：123456</p>
            </div>
            
            <div class="payment-actions" v-else>
              <el-button type="primary" size="large" @click="showPassword = true">
                确认支付 ¥{{ formatPrice(order.totalAmount) }}万
              </el-button>
              <el-button size="large" @click="goOrders">稍后支付</el-button>
            </div>
          </div>
        </el-card>
      </div>
    </div>
    
    <AppFooter />
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { api } from '@/api'
import { ElMessage } from 'element-plus'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'

const route = useRoute()
const router = useRouter()

const loading = ref(false)
const paying = ref(false)
const order = ref(null)
const selectedMethod = ref('alipay')
const showPassword = ref(false)
const paymentPassword = ref('')

const paymentMethods = [
  { value: 'alipay', name: '支付宝', icon: 'Wallet', color: '#1677ff' },
  { value: 'wechat', name: '微信支付', icon: 'ChatDotRound', color: '#07c160' },
  { value: 'bank', name: '银行卡', icon: 'CreditCard', color: '#e6a23c' }
]

const formatPrice = (price) => {
  return (price / 10000).toFixed(2)
}

const goOrders = () => {
  router.push('/orders')
}

const fetchOrder = async () => {
  loading.value = true
  try {
    const res = await api.getOrderById(route.params.orderId)
    order.value = res.data
  } catch (e) {
    ElMessage.error(e.message || '获取订单信息失败')
  } finally {
    loading.value = false
  }
}

const handlePay = async () => {
  if (!paymentPassword.value) {
    ElMessage.warning('请输入支付密码')
    return
  }
  
  if (paymentPassword.value !== '123456') {
    ElMessage.error('密码错误')
    return
  }
  
  paying.value = true
  try {
    const methodName = paymentMethods.find(m => m.value === selectedMethod.value)?.name || '支付宝'
    await api.payOrder(order.value.id, methodName)
    ElMessage.success('支付成功！')
    router.push('/orders')
  } catch (e) {
    ElMessage.error(e.message || '支付失败')
  } finally {
    paying.value = false
  }
}

onMounted(() => {
  fetchOrder()
})
</script>

<style lang="scss" scoped>
.payment-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  
  .container {
    width: 1200px;
    margin: 0 auto;
    padding: 40px 0;
  }
  
  .main-content {
    flex: 1;
    background-color: #f5f5f5;
  }
  
  .payment-card {
    max-width: 700px;
    margin: 0 auto;
    
    .card-title {
      font-size: 18px;
      font-weight: 500;
      color: #303133;
    }
    
    .order-summary {
      text-align: center;
      padding: 20px 0;
      
      .order-title {
        margin: 0 0 15px 0;
        font-size: 18px;
        font-weight: 500;
        color: #303133;
        line-height: 1.5;
      }
      
      .order-amount {
        .amount-label {
          font-size: 16px;
          color: #606266;
        }
        
        .amount-value {
          font-size: 32px;
          font-weight: bold;
          color: #f56c6c;
          margin-left: 10px;
        }
      }
    }
    
    .section-title {
      margin: 0 0 20px 0;
      font-size: 16px;
      font-weight: 500;
      color: #303133;
    }
    
    .method-list {
      display: flex;
      gap: 15px;
      
      .method-item {
        flex: 1;
        padding: 20px;
        border: 2px solid #ebeef5;
        border-radius: 8px;
        cursor: pointer;
        transition: all 0.3s;
        
        &:hover {
          border-color: #c0c4cc;
        }
        
        &.selected {
          border-color: #409eff;
          background-color: #ecf5ff;
        }
        
        .method-content {
          display: flex;
          align-items: center;
          justify-content: center;
          
          .method-name {
            margin-left: 10px;
            font-size: 16px;
            color: #303133;
          }
        }
      }
    }
    
    .payment-password {
      .password-tip {
        margin-top: 10px;
        font-size: 12px;
        color: #909399;
      }
    }
    
    .payment-actions {
      display: flex;
      justify-content: center;
      gap: 20px;
      padding-top: 20px;
    }
  }
}
</style>
