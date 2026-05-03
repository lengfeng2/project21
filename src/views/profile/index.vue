<template>
  <div class="profile-page">
    <AppHeader />
    
    <div class="main-content">
      <div class="container">
        <el-row :gutter="20">
          <el-col :span="6">
            <el-card shadow="hover" class="sidebar-card">
              <div class="user-info" v-if="userStore.userInfo">
                <el-avatar :size="80" :src="userStore.userInfo.avatar">
                  <el-icon :size="40"><User /></el-icon>
                </el-avatar>
                <h3 class="nickname">{{ userStore.userInfo.nickname }}</h3>
                <p class="username">@{{ userStore.userInfo.username }}</p>
                <el-tag v-if="userStore.isAdmin" type="danger">管理员</el-tag>
              </div>
              
              <el-divider />
              
              <el-menu
                :default-active="activeMenu"
                background-color="transparent"
                text-color="#606266"
                active-text-color="#409eff"
                router
              >
                <el-menu-item index="/profile">
                  <template #icon>
                    <el-icon><User /></el-icon>
                  </template>
                  个人信息
                </el-menu-item>
                <el-menu-item index="/orders">
                  <template #icon>
                    <el-icon><Document /></el-icon>
                  </template>
                  我的订单
                </el-menu-item>
                <el-menu-item index="/my-products">
                  <template #icon>
                    <el-icon><Goods /></el-icon>
                  </template>
                  我的商品
                </el-menu-item>
                <el-menu-item index="/favorites">
                  <template #icon>
                    <el-icon><Star /></el-icon>
                  </template>
                  我的收藏
                </el-menu-item>
                <el-menu-item index="/addresses">
                  <template #icon>
                    <el-icon><Location /></el-icon>
                  </template>
                  地址管理
                </el-menu-item>
                <el-menu-item index="/reviews">
                  <template #icon>
                    <el-icon><EditPen /></el-icon>
                  </template>
                  评价管理
                </el-menu-item>
                <el-menu-item index="/messages">
                  <template #icon>
                    <el-icon><ChatDotRound /></el-icon>
                  </template>
                  消息中心
                </el-menu-item>
              </el-menu>
            </el-card>
          </el-col>
          
          <el-col :span="18">
            <el-card shadow="hover" class="content-card">
              <template #header>
                <div class="card-header">
                  <span class="card-title">个人信息</span>
                  <el-button type="primary" @click="editMode = true" v-if="!editMode">编辑</el-button>
                </div>
              </template>
              
              <el-form
                :model="profileForm"
                :rules="profileRules"
                label-width="100px"
                class="profile-form"
                v-if="userStore.userInfo"
              >
                <el-form-item label="头像">
                  <el-avatar :size="80" :src="profileForm.avatar">
                    <el-icon :size="40"><User /></el-icon>
                  </el-avatar>
                  <el-button type="primary" text size="small" style="margin-left: 20px" v-if="editMode">
                    更换头像
                  </el-button>
                </el-form-item>
                
                <el-form-item label="用户名">
                  <el-input v-model="profileForm.username" :disabled="!editMode" />
                </el-form-item>
                
                <el-form-item label="昵称">
                  <el-input v-model="profileForm.nickname" :disabled="!editMode" />
                </el-form-item>
                
                <el-form-item label="手机号">
                  <el-input v-model="profileForm.phone" :disabled="!editMode" />
                </el-form-item>
                
                <el-form-item label="邮箱">
                  <el-input v-model="profileForm.email" :disabled="!editMode" />
                </el-form-item>
                
                <el-form-item label="账户余额">
                  <el-input
                    :model-value="`¥${(profileForm.balance / 10000).toFixed(2)}万`"
                    disabled
                  >
                    <template #append>
                      <el-button type="primary" text>充值</el-button>
                    </template>
                  </el-input>
                </el-form-item>
                
                <el-form-item v-if="editMode">
                  <el-button type="primary" @click="saveProfile">保存</el-button>
                  <el-button @click="editMode = false">取消</el-button>
                </el-form-item>
              </el-form>
            </el-card>
            
            <el-card shadow="hover" class="stat-card" style="margin-top: 20px">
              <template #header>
                <span class="card-title">数据统计</span>
              </template>
              
              <el-row :gutter="20">
                <el-col :span="6">
                  <div class="stat-item">
                    <el-icon :size="32" color="#409eff"><Document /></el-icon>
                    <div class="stat-info">
                      <span class="stat-value">{{ stats.orders }}</span>
                      <span class="stat-label">订单数</span>
                    </div>
                  </div>
                </el-col>
                <el-col :span="6">
                  <div class="stat-item">
                    <el-icon :size="32" color="#67c23a"><Goods /></el-icon>
                    <div class="stat-info">
                      <span class="stat-value">{{ stats.products }}</span>
                      <span class="stat-label">发布商品</span>
                    </div>
                  </div>
                </el-col>
                <el-col :span="6">
                  <div class="stat-item">
                    <el-icon :size="32" color="#f56c6c"><Star /></el-icon>
                    <div class="stat-info">
                      <span class="stat-value">{{ stats.favorites }}</span>
                      <span class="stat-label">收藏商品</span>
                    </div>
                  </div>
                </el-col>
                <el-col :span="6">
                  <div class="stat-item">
                    <el-icon :size="32" color="#e6a23c"><EditPen /></el-icon>
                    <div class="stat-info">
                      <span class="stat-value">{{ stats.reviews }}</span>
                      <span class="stat-label">评价数</span>
                    </div>
                  </div>
                </el-col>
              </el-row>
            </el-card>
          </el-col>
        </el-row>
      </div>
    </div>
    
    <AppFooter />
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { api } from '@/api'
import { ElMessage } from 'element-plus'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'

const route = useRoute()
const userStore = useUserStore()

const editMode = ref(false)
const activeMenu = ref(route.path)

const profileForm = reactive({
  username: '',
  nickname: '',
  phone: '',
  email: '',
  avatar: '',
  balance: 0
})

const profileRules = {
  nickname: [
    { required: true, message: '请输入昵称', trigger: 'blur' }
  ],
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' }
  ]
}

const stats = reactive({
  orders: 0,
  products: 0,
  favorites: 0,
  reviews: 0
})

const initProfile = () => {
  if (userStore.userInfo) {
    profileForm.username = userStore.userInfo.username
    profileForm.nickname = userStore.userInfo.nickname
    profileForm.phone = userStore.userInfo.phone
    profileForm.email = userStore.userInfo.email
    profileForm.avatar = userStore.userInfo.avatar
    profileForm.balance = userStore.userInfo.balance
  }
}

const fetchStats = async () => {
  if (!userStore.isLoggedIn) return
  
  try {
    const [ordersRes, productsRes, favoritesRes, reviewsRes] = await Promise.all([
      api.getOrders(userStore.userInfo.id, { pageSize: 1000 }),
      api.getMyProducts(userStore.userInfo.id, { pageSize: 1000 }),
      api.getFavorites(userStore.userInfo.id, { pageSize: 1000 }),
      api.getReviews({ userId: userStore.userInfo.id, pageSize: 1000 })
    ])
    
    stats.orders = ordersRes.data.total
    stats.products = productsRes.data.total
    stats.favorites = favoritesRes.data.total
    stats.reviews = reviewsRes.data.total
  } catch (e) {
    console.error(e)
  }
}

const saveProfile = () => {
  userStore.setUserInfo({
    ...userStore.userInfo,
    nickname: profileForm.nickname,
    phone: profileForm.phone,
    email: profileForm.email,
    avatar: profileForm.avatar
  })
  ElMessage.success('保存成功')
  editMode.value = false
}

onMounted(() => {
  initProfile()
  fetchStats()
})
</script>

<style lang="scss" scoped>
.profile-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  
  .container {
    width: 1200px;
    margin: 0 auto;
    padding: 20px 0;
  }
  
  .main-content {
    flex: 1;
    background-color: #f5f5f5;
  }
  
  .sidebar-card {
    .user-info {
      text-align: center;
      padding: 20px 0;
      
      .nickname {
        margin: 15px 0 5px 0;
        font-size: 18px;
        font-weight: 500;
        color: #303133;
      }
      
      .username {
        margin: 0 0 10px 0;
        font-size: 14px;
        color: #909399;
      }
    }
    
    .el-menu {
      border-right: none;
      
      .el-menu-item {
        height: 50px;
        line-height: 50px;
      }
    }
  }
  
  .content-card,
  .stat-card {
    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .card-title {
      font-size: 18px;
      font-weight: 500;
      color: #303133;
    }
    
    .profile-form {
      max-width: 500px;
    }
  }
  
  .stat-card {
    .stat-item {
      display: flex;
      align-items: center;
      padding: 20px;
      background-color: #f5f7fa;
      border-radius: 8px;
      
      .stat-info {
        display: flex;
        flex-direction: column;
        margin-left: 15px;
        
        .stat-value {
          font-size: 24px;
          font-weight: bold;
          color: #303133;
        }
        
        .stat-label {
          font-size: 14px;
          color: #909399;
          margin-top: 5px;
        }
      }
    }
  }
}
</style>
