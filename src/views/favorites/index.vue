<template>
  <div class="favorites-page">
    <AppHeader />
    
    <div class="main-content">
      <div class="container">
        <el-card shadow="never" class="page-header-card">
          <div class="page-header">
            <h2 class="page-title">我的收藏</h2>
            <span class="total-count">共 {{ total }} 件商品</span>
          </div>
        </el-card>
        
        <div class="favorite-list" v-loading="loading">
          <el-row :gutter="20">
            <el-col
              :span="24"
              :xs="12"
              :sm="8"
              :md="6"
              v-for="product in products"
              :key="product.id"
            >
              <div class="favorite-item">
                <el-card shadow="hover">
                  <div class="product-image" @click="goDetail(product.id)">
                    <el-image
                      :src="product.coverImage"
                      fit="cover"
                      class="image"
                    >
                      <template #placeholder>
                        <div class="image-placeholder">
                          <el-icon :size="32"><Picture /></el-icon>
                        </div>
                      </template>
                    </el-image>
                  </div>
                  <div class="product-info">
                    <h3 class="product-title" @click="goDetail(product.id)">
                      {{ product.title }}
                    </h3>
                    <div class="product-price">
                      <span class="price-value">¥{{ formatPrice(product.price) }}</span>
                      <span class="price-unit">万</span>
                    </div>
                    <div class="product-stats">
                      <span class="stat-item">
                        <el-icon><View /></el-icon>
                        {{ product.views }}
                      </span>
                      <span class="stat-item">
                        <el-icon><Star /></el-icon>
                        {{ product.favorites }}
                      </span>
                    </div>
                    <div class="action-buttons">
                      <el-button type="danger" size="small" @click="removeFavorite(product)">
                        取消收藏
                      </el-button>
                      <el-button type="primary" size="small" @click="handleBuy(product)">
                        立即购买
                      </el-button>
                    </div>
                  </div>
                </el-card>
              </div>
            </el-col>
          </el-row>
        </div>
        
        <div class="empty-tip" v-if="!loading && products.length === 0">
          <el-empty description="暂无收藏商品">
            <el-button type="primary" @click="goProducts">去逛逛</el-button>
          </el-empty>
        </div>
        
        <div class="pagination-section" v-if="total > 0">
          <el-pagination
            v-model:current-page="currentPage"
            v-model:page-size="pageSize"
            :page-sizes="[12, 24, 48]"
            :total="total"
            layout="total, sizes, prev, pager, next, jumper"
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
          />
        </div>
      </div>
    </div>
    
    <AppFooter />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { api } from '@/api'
import { ElMessage, ElMessageBox } from 'element-plus'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'

const router = useRouter()
const userStore = useUserStore()

const loading = ref(false)
const products = ref([])
const total = ref(0)
const currentPage = ref(1)
const pageSize = ref(12)

const formatPrice = (price) => {
  return (price / 10000).toFixed(2)
}

const goDetail = (id) => {
  router.push(`/products/${id}`)
}

const goProducts = () => {
  router.push('/products')
}

const fetchFavorites = async () => {
  if (!userStore.isLoggedIn) return
  
  loading.value = true
  try {
    const res = await api.getFavorites(userStore.userInfo.id, {
      page: currentPage.value,
      pageSize: pageSize.value
    })
    products.value = res.data.list
    total.value = res.data.total
  } catch (e) {
    ElMessage.error(e.message || '获取收藏列表失败')
  } finally {
    loading.value = false
  }
}

const removeFavorite = async (product) => {
  try {
    await ElMessageBox.confirm('确定要取消收藏该商品吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    await api.toggleFavorite(userStore.userInfo.id, product.id)
    ElMessage.success('已取消收藏')
    fetchFavorites()
  } catch (e) {
    if (e !== 'cancel') {
      ElMessage.error(e.message || '操作失败')
    }
  }
}

const handleBuy = (product) => {
  router.push(`/products/${product.id}`)
}

const handleSizeChange = (val) => {
  pageSize.value = val
  currentPage.value = 1
  fetchFavorites()
}

const handleCurrentChange = (val) => {
  currentPage.value = val
  fetchFavorites()
}

onMounted(() => {
  fetchFavorites()
})
</script>

<style lang="scss" scoped>
.favorites-page {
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
  
  .page-header-card {
    margin-bottom: 20px;
    
    .page-header {
      display: flex;
      align-items: center;
      
      .page-title {
        margin: 0;
        font-size: 20px;
        font-weight: 500;
        color: #303133;
      }
      
      .total-count {
        margin-left: 15px;
        color: #909399;
        font-size: 14px;
      }
    }
  }
  
  .favorite-list {
    .favorite-item {
      margin-bottom: 20px;
      cursor: pointer;
      
      .product-image {
        width: 100%;
        height: 180px;
        border-radius: 4px;
        overflow: hidden;
        
        .image {
          width: 100%;
          height: 100%;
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
      }
      
      .product-info {
        margin-top: 10px;
        
        .product-title {
          margin: 0 0 10px 0;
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
          margin-bottom: 10px;
          
          .price-value {
            font-size: 18px;
            font-weight: bold;
            color: #f56c6c;
          }
          
          .price-unit {
            font-size: 12px;
            color: #909399;
          }
        }
        
        .product-stats {
          display: flex;
          gap: 15px;
          margin-bottom: 15px;
          
          .stat-item {
            display: flex;
            align-items: center;
            font-size: 12px;
            color: #909399;
            
            .el-icon {
              margin-right: 3px;
            }
          }
        }
        
        .action-buttons {
          display: flex;
          gap: 10px;
          
          .el-button {
            flex: 1;
          }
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
