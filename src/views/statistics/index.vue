<template>
  <div class="statistics-page">
    <el-container>
      <el-aside width="220px" class="admin-aside">
        <div class="logo">
          <el-icon :size="32" color="#fff"><Promotion /></el-icon>
          <span class="logo-text">后台管理</span>
        </div>
        <el-menu
          :default-active="activeMenu"
          background-color="#304156"
          text-color="#bfcbd9"
          active-text-color="#409eff"
          router
        >
          <el-menu-item index="/admin/statistics">
            <template #icon>
              <el-icon><DataLine /></el-icon>
            </template>
            数据统计
          </el-menu-item>
          <el-menu-item index="/admin">
            <template #icon>
              <el-icon><Setting /></el-icon>
            </template>
            系统管理
          </el-menu-item>
          <el-menu-item index="/products">
            <template #icon>
              <el-icon><Goods /></el-icon>
            </template>
            商品管理
          </el-menu-item>
          <el-menu-item index="/orders">
            <template #icon>
              <el-icon><Document /></el-icon>
            </template>
            订单管理
          </el-menu-item>
          <el-menu-item index="/">
            <template #icon>
              <el-icon><HomeFilled /></el-icon>
            </template>
            返回前台
          </el-menu-item>
        </el-menu>
      </el-aside>
      
      <el-container>
        <el-header class="admin-header">
          <div class="header-right">
            <span class="welcome">欢迎，{{ userStore.userInfo?.nickname }}</span>
            <el-button type="text" @click="goProfile">
              <el-avatar :size="32" :src="userStore.userInfo?.avatar">
                <el-icon><User /></el-icon>
              </el-avatar>
            </el-button>
            <el-button type="text" @click="handleLogout">
              <el-icon><SwitchButton /></el-icon>
              退出
            </el-button>
          </div>
        </el-header>
        
        <el-main class="admin-main">
          <el-row :gutter="20" class="overview-cards">
            <el-col :span="6">
              <el-card shadow="hover" class="overview-card">
                <div class="card-content">
                  <div class="card-icon blue">
                    <el-icon :size="24"><User /></el-icon>
                  </div>
                  <div class="card-info">
                    <span class="card-value">{{ statistics.overview?.totalUsers || 0 }}</span>
                    <span class="card-label">总用户数</span>
                  </div>
                </div>
                <el-divider />
                <div class="card-footer">
                  <span class="trend up">
                    <el-icon><ArrowUp /></el-icon>
                    12% 较昨日
                  </span>
                </div>
              </el-card>
            </el-col>
            <el-col :span="6">
              <el-card shadow="hover" class="overview-card">
                <div class="card-content">
                  <div class="card-icon green">
                    <el-icon :size="24"><Goods /></el-icon>
                  </div>
                  <div class="card-info">
                    <span class="card-value">{{ statistics.overview?.totalProducts || 0 }}</span>
                    <span class="card-label">总商品数</span>
                  </div>
                </div>
                <el-divider />
                <div class="card-footer">
                  <span class="trend up">
                    <el-icon><ArrowUp /></el-icon>
                    8% 较昨日
                  </span>
                </div>
              </el-card>
            </el-col>
            <el-col :span="6">
              <el-card shadow="hover" class="overview-card">
                <div class="card-content">
                  <div class="card-icon orange">
                    <el-icon :size="24"><Document /></el-icon>
                  </div>
                  <div class="card-info">
                    <span class="card-value">{{ statistics.overview?.totalOrders || 0 }}</span>
                    <span class="card-label">总订单数</span>
                  </div>
                </div>
                <el-divider />
                <div class="card-footer">
                  <span class="trend up">
                    <el-icon><ArrowUp /></el-icon>
                    15% 较昨日
                  </span>
                </div>
              </el-card>
            </el-col>
            <el-col :span="6">
              <el-card shadow="hover" class="overview-card">
                <div class="card-content">
                  <div class="card-icon red">
                    <el-icon :size="24"><Money /></el-icon>
                  </div>
                  <div class="card-info">
                    <span class="card-value">¥{{ formatPrice(statistics.overview?.totalSales || 0) }}万</span>
                    <span class="card-label">总销售额</span>
                  </div>
                </div>
                <el-divider />
                <div class="card-footer">
                  <span class="trend up">
                    <el-icon><ArrowUp /></el-icon>
                    20% 较昨日
                  </span>
                </div>
              </el-card>
            </el-col>
          </el-row>
          
          <el-row :gutter="20" class="today-section" style="margin-top: 20px">
            <el-col :span="24">
              <el-card shadow="hover">
                <template #header>
                  <span class="card-title">今日数据</span>
                </template>
                <el-row :gutter="40">
                  <el-col :span="8">
                    <div class="stat-item">
                      <span class="stat-label">今日订单数</span>
                      <span class="stat-value">{{ statistics.overview?.todayOrders || 0 }}</span>
                    </div>
                  </el-col>
                  <el-col :span="8">
                    <div class="stat-item">
                      <span class="stat-label">今日销售额</span>
                      <span class="stat-value">¥{{ formatPrice(statistics.overview?.todaySales || 0) }}万</span>
                    </div>
                  </el-col>
                  <el-col :span="8">
                    <div class="stat-item">
                      <span class="stat-label">新增用户</span>
                      <span class="stat-value">5</span>
                    </div>
                  </el-col>
                </el-row>
              </el-card>
            </el-col>
          </el-row>
          
          <el-row :gutter="20" style="margin-top: 20px">
            <el-col :span="12">
              <el-card shadow="hover">
                <template #header>
                  <span class="card-title">近7天订单趋势</span>
                </template>
                <div class="chart-container">
                  <div class="chart-header">
                    <span class="chart-label">订单数</span>
                    <span class="chart-label">销售额（万）</span>
                  </div>
                  <div class="chart-bars">
                    <div
                      v-for="(item, index) in statistics.last7Days"
                      :key="index"
                      class="chart-bar-group"
                    >
                      <div class="bar-container">
                        <div
                          class="bar bar-order"
                          :style="{ height: getBarHeight(item.orders, 100) }"
                        >
                          <span class="bar-value">{{ item.orders }}</span>
                        </div>
                        <div
                          class="bar bar-sale"
                          :style="{ height: getBarHeight(item.sales / 10000, 500) }"
                        >
                          <span class="bar-value">{{ (item.sales / 10000).toFixed(0) }}</span>
                        </div>
                      </div>
                      <span class="bar-label">{{ item.date }}</span>
                    </div>
                  </div>
                  <div class="chart-legend">
                    <span class="legend-item">
                      <span class="legend-color order-color"></span>
                      订单数
                    </span>
                    <span class="legend-item">
                      <span class="legend-color sale-color"></span>
                      销售额
                    </span>
                  </div>
                </div>
              </el-card>
            </el-col>
            
            <el-col :span="12">
              <el-card shadow="hover">
                <template #header>
                  <span class="card-title">分类商品分布</span>
                </template>
                <div class="pie-container">
                  <div class="pie-chart">
                    <div
                      v-for="(item, index) in statistics.categoryStats"
                      :key="index"
                      class="pie-slice"
                      :style="{
                        background: getPieColor(index),
                        clipPath: getPieClipPath(index, statistics.categoryStats.length, item.value)
                      }"
                    />
                  </div>
                  <div class="pie-legend">
                    <div
                      v-for="(item, index) in statistics.categoryStats"
                      :key="index"
                      class="legend-row"
                    >
                      <span class="legend-dot" :style="{ background: getPieColor(index) }"></span>
                      <span class="legend-name">{{ item.name }}</span>
                      <span class="legend-value">{{ item.value }} 件</span>
                    </div>
                  </div>
                </div>
              </el-card>
            </el-col>
          </el-row>
          
          <el-row :gutter="20" style="margin-top: 20px">
            <el-col :span="24">
              <el-card shadow="hover">
                <template #header>
                  <span class="card-title">订单状态统计</span>
                </template>
                <div class="status-grid">
                  <div
                    v-for="(item, index) in statistics.orderStatusStats"
                    :key="index"
                    class="status-item"
                  >
                    <div class="status-count">{{ item.value }}</div>
                    <div class="status-name">{{ item.name }}</div>
                  </div>
                </div>
              </el-card>
            </el-col>
          </el-row>
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { api } from '@/api'
import { ElMessage, ElMessageBox } from 'element-plus'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const activeMenu = ref(route.path)
const statistics = reactive({
  overview: {},
  last7Days: [],
  categoryStats: [],
  orderStatusStats: []
})

const pieColors = [
  '#409eff',
  '#67c23a',
  '#e6a23c',
  '#f56c6c',
  '#909399',
  '#48dbfb'
]

const formatPrice = (price) => {
  return (price / 10000).toFixed(2)
}

const getBarHeight = (value, max) => {
  const percentage = (value / max) * 100
  return `${Math.min(percentage, 100)}%`
}

const getPieColor = (index) => {
  return pieColors[index % pieColors.length]
}

const getPieClipPath = (index, total, value) => {
  const totalValue = statistics.categoryStats.reduce((sum, item) => sum + item.value, 0)
  if (totalValue === 0) return 'none'
  
  let startAngle = 0
  for (let i = 0; i < index; i++) {
    startAngle += (statistics.categoryStats[i].value / totalValue) * 360
  }
  const sweepAngle = (value / totalValue) * 360
  
  if (sweepAngle >= 360) {
    return 'none'
  }
  
  const startRad = (startAngle - 90) * Math.PI / 180
  const endRad = (startAngle + sweepAngle - 90) * Math.PI / 180
  
  const x1 = 50 + 50 * Math.cos(startRad)
  const y1 = 50 + 50 * Math.sin(startRad)
  const x2 = 50 + 50 * Math.cos(endRad)
  const y2 = 50 + 50 * Math.sin(endRad)
  
  const largeArc = sweepAngle > 180 ? 1 : 0
  
  return `path('M 50 50 L ${x1} ${y1} A 50 50 0 ${largeArc} 1 ${x2} ${y2} Z')`
}

const goProfile = () => {
  router.push('/profile')
}

const handleLogout = () => {
  ElMessageBox.confirm('确定要退出登录吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    userStore.logout()
    router.push('/')
  }).catch(() => {})
}

const fetchStatistics = async () => {
  try {
    const res = await api.getStatistics()
    statistics.overview = res.data.overview
    statistics.last7Days = res.data.last7Days
    statistics.categoryStats = res.data.categoryStats
    statistics.orderStatusStats = res.data.orderStatusStats
  } catch (e) {
    ElMessage.error(e.message || '获取统计数据失败')
  }
}

onMounted(() => {
  fetchStatistics()
})
</script>

<style lang="scss" scoped>
.statistics-page {
  min-height: 100vh;
  
  :deep(.el-container) {
    height: 100vh;
  }
  
  .admin-aside {
    background-color: #304156;
    
    .logo {
      height: 60px;
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: #263445;
      
      .logo-text {
        margin-left: 10px;
        font-size: 18px;
        font-weight: bold;
        color: #fff;
      }
    }
    
    :deep(.el-menu) {
      border-right: none;
      
      .el-menu-item {
        height: 56px;
        line-height: 56px;
      }
    }
  }
  
  .admin-header {
    background-color: #fff;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
    display: flex;
    align-items: center;
    justify-content: flex-end;
    padding: 0 20px;
    
    .header-right {
      display: flex;
      align-items: center;
      
      .welcome {
        margin-right: 20px;
        color: #606266;
      }
    }
  }
  
  .admin-main {
    background-color: #f0f2f5;
    overflow-y: auto;
  }
  
  .overview-cards {
    .overview-card {
      .card-content {
        display: flex;
        align-items: center;
        
        .card-icon {
          width: 50px;
          height: 50px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          
          &.blue {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: #fff;
          }
          
          &.green {
            background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
            color: #fff;
          }
          
          &.orange {
            background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
            color: #fff;
          }
          
          &.red {
            background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
            color: #fff;
          }
        }
        
        .card-info {
          margin-left: 15px;
          display: flex;
          flex-direction: column;
          
          .card-value {
            font-size: 24px;
            font-weight: bold;
            color: #303133;
          }
          
          .card-label {
            font-size: 14px;
            color: #909399;
            margin-top: 5px;
          }
        }
      }
      
      .card-footer {
        .trend {
          font-size: 12px;
          
          &.up {
            color: #67c23a;
          }
          
          &.down {
            color: #f56c6c;
          }
        }
      }
    }
  }
  
  .today-section {
    .stat-item {
      text-align: center;
      padding: 20px 0;
      
      .stat-label {
        display: block;
        font-size: 14px;
        color: #909399;
        margin-bottom: 10px;
      }
      
      .stat-value {
        font-size: 28px;
        font-weight: bold;
        color: #409eff;
      }
    }
  }
  
  .card-title {
    font-size: 16px;
    font-weight: 500;
    color: #303133;
  }
  
  .chart-container {
    height: 300px;
    display: flex;
    flex-direction: column;
    
    .chart-header {
      display: flex;
      gap: 30px;
      margin-bottom: 20px;
      
      .chart-label {
        font-size: 14px;
        color: #606266;
      }
    }
    
    .chart-bars {
      display: flex;
      justify-content: space-around;
      flex: 1;
      align-items: flex-end;
      padding-bottom: 20px;
      
      .chart-bar-group {
        display: flex;
        flex-direction: column;
        align-items: center;
        flex: 1;
        
        .bar-container {
          display: flex;
          align-items: flex-end;
          gap: 10px;
          height: 200px;
          margin-bottom: 10px;
          
          .bar {
            width: 30px;
            position: relative;
            border-radius: 4px 4px 0 0;
            transition: height 0.3s;
            min-height: 4px;
            
            &.bar-order {
              background: linear-gradient(180deg, #409eff 0%, #66b1ff 100%);
            }
            
            &.bar-sale {
              background: linear-gradient(180deg, #67c23a 0%, #85ce61 100%);
            }
            
            .bar-value {
              position: absolute;
              top: -20px;
              left: 50%;
              transform: translateX(-50%);
              font-size: 12px;
              color: #606266;
              white-space: nowrap;
            }
          }
        }
        
        .bar-label {
          font-size: 12px;
          color: #909399;
        }
      }
    }
    
    .chart-legend {
      display: flex;
      justify-content: center;
      gap: 30px;
      
      .legend-item {
        display: flex;
        align-items: center;
        font-size: 14px;
        color: #606266;
        
        .legend-color {
          width: 12px;
          height: 12px;
          border-radius: 2px;
          margin-right: 8px;
          
          &.order-color {
            background: #409eff;
          }
          
          &.sale-color {
            background: #67c23a;
          }
        }
      }
    }
  }
  
  .pie-container {
    height: 300px;
    display: flex;
    align-items: center;
    justify-content: space-around;
    
    .pie-chart {
      width: 200px;
      height: 200px;
      border-radius: 50%;
      position: relative;
      overflow: hidden;
      background: #f0f0f0;
      
      .pie-slice {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
      }
    }
    
    .pie-legend {
      display: flex;
      flex-direction: column;
      gap: 15px;
      
      .legend-row {
        display: flex;
        align-items: center;
        
        .legend-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          margin-right: 10px;
        }
        
        .legend-name {
          font-size: 14px;
          color: #606266;
          width: 80px;
        }
        
        .legend-value {
          font-size: 14px;
          color: #303133;
          font-weight: 500;
        }
      }
    }
  }
  
  .status-grid {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 20px;
    
    .status-item {
      text-align: center;
      padding: 20px;
      background-color: #f5f7fa;
      border-radius: 8px;
      
      .status-count {
        font-size: 32px;
        font-weight: bold;
        color: #409eff;
      }
      
      .status-name {
        font-size: 14px;
        color: #606266;
        margin-top: 8px;
      }
    }
  }
}
</style>
