<template>
  <div class="my-products-page">
    <AppHeader />
    
    <div class="main-content">
      <div class="container">
        <el-card shadow="never" class="filter-card">
          <el-tabs v-model="activeTab" @tab-click="handleTabClick">
            <el-tab-pane label="全部商品" name="all" />
            <el-tab-pane label="已上架" name="onSale" />
            <el-tab-pane label="已下架" name="offSale" />
          </el-tabs>
        </el-card>
        
        <div class="product-list" v-loading="loading">
          <el-card
            v-for="product in products"
            :key="product.id"
            shadow="hover"
            class="product-card"
          >
            <el-row :gutter="20">
              <el-col :span="6">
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
                  <el-tag
                    v-if="product.status === 1"
                    type="success"
                    class="status-tag"
                  >
                    已上架
                  </el-tag>
                  <el-tag
                    v-else
                    type="info"
                    class="status-tag"
                  >
                    已下架
                  </el-tag>
                </div>
              </el-col>
              <el-col :span="12">
                <div class="product-info">
                  <h3 class="product-title" @click="goDetail(product.id)">
                    {{ product.title }}
                  </h3>
                  <div class="product-meta">
                    <span class="meta-item">{{ product.year }}年上牌</span>
                    <span class="meta-item">行驶{{ product.mileage }}万公里</span>
                    <span class="meta-item">{{ product.transmission }}</span>
                    <span class="meta-item">{{ product.fuelType }}</span>
                  </div>
                  <div class="product-stats">
                    <span class="stat-item">
                      <el-icon><View /></el-icon>
                      {{ product.views }} 浏览
                    </span>
                    <span class="stat-item">
                      <el-icon><Star /></el-icon>
                      {{ product.favorites }} 收藏
                    </span>
                  </div>
                </div>
              </el-col>
              <el-col :span="6">
                <div class="product-actions">
                  <div class="price">
                    <span class="price-value">¥{{ formatPrice(product.price) }}</span>
                    <span class="price-unit">万</span>
                  </div>
                  <div class="action-buttons">
                    <el-button
                      :type="product.status === 1 ? 'warning' : 'success'"
                      size="small"
                      @click="toggleStatus(product)"
                    >
                      {{ product.status === 1 ? '下架' : '上架' }}
                    </el-button>
                    <el-button size="small" @click="editProduct(product.id)">
                      编辑
                    </el-button>
                    <el-button
                      type="danger"
                      size="small"
                      text
                      @click="handleDelete(product)"
                    >
                      删除
                    </el-button>
                  </div>
                </div>
              </el-col>
            </el-row>
          </el-card>
        </div>
        
        <div class="empty-tip" v-if="!loading && products.length === 0">
          <el-empty description="暂无商品">
            <el-button type="primary" @click="goPublish">立即发布</el-button>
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
    
    <AppFooter />
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { api } from '@/api'
import { ElMessage, ElMessageBox } from 'element-plus'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'

const router = useRouter()
const userStore = useUserStore()

const loading = ref(false)
const activeTab = ref('all')
const products = ref([])
const total = ref(0)
const currentPage = ref(1)
const pageSize = ref(10)

const formatPrice = (price) => {
  return (price / 10000).toFixed(2)
}

const goDetail = (id) => {
  router.push(`/products/${id}`)
}

const goPublish = () => {
  router.push('/publish')
}

const editProduct = (id) => {
  ElMessage.info('编辑功能开发中...')
}

const fetchProducts = async () => {
  if (!userStore.isLoggedIn) return
  
  loading.value = true
  try {
    let status = undefined
    if (activeTab.value === 'onSale') {
      status = 1
    } else if (activeTab.value === 'offSale') {
      status = 0
    }
    
    const res = await api.getMyProducts(userStore.userInfo.id, {
      status,
      page: currentPage.value,
      pageSize: pageSize.value
    })
    products.value = res.data.list
    total.value = res.data.total
  } catch (e) {
    ElMessage.error(e.message || '获取商品列表失败')
  } finally {
    loading.value = false
  }
}

const handleTabClick = () => {
  currentPage.value = 1
  fetchProducts()
}

const toggleStatus = async (product) => {
  const actionText = product.status === 1 ? '下架' : '上架'
  try {
    await ElMessageBox.confirm(`确定要${actionText}该商品吗？`, '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    await api.toggleProductStatus(product.id)
    ElMessage.success(`${actionText}成功`)
    fetchProducts()
  } catch (e) {
    if (e !== 'cancel') {
      ElMessage.error(e.message || '操作失败')
    }
  }
}

const handleDelete = async (product) => {
  try {
    await ElMessageBox.confirm('确定要删除该商品吗？此操作不可恢复', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    await api.updateProduct(product.id, { status: -1 })
    ElMessage.success('删除成功')
    fetchProducts()
  } catch (e) {
    if (e !== 'cancel') {
      ElMessage.error(e.message || '删除失败')
    }
  }
}

const handleSizeChange = (val) => {
  pageSize.value = val
  currentPage.value = 1
  fetchProducts()
}

const handleCurrentChange = (val) => {
  currentPage.value = val
  fetchProducts()
}

onMounted(() => {
  fetchProducts()
})
</script>

<style lang="scss" scoped>
.my-products-page {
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
  
  .filter-card {
    margin-bottom: 20px;
    
    .el-tabs__nav-wrap::after {
      display: none;
    }
  }
  
  .product-list {
    .product-card {
      margin-bottom: 15px;
      cursor: pointer;
      
      .product-image {
        position: relative;
        width: 100%;
        height: 150px;
        border-radius: 8px;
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
        
        .status-tag {
          position: absolute;
          top: 10px;
          left: 10px;
        }
      }
      
      .product-info {
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        
        .product-title {
          margin: 0 0 12px 0;
          font-size: 16px;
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
        
        .product-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 15px;
          margin-bottom: 12px;
          
          .meta-item {
            font-size: 13px;
            color: #909399;
          }
        }
        
        .product-stats {
          display: flex;
          gap: 20px;
          
          .stat-item {
            display: flex;
            align-items: center;
            font-size: 13px;
            color: #909399;
            
            .el-icon {
              margin-right: 5px;
            }
          }
        }
      }
      
      .product-actions {
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: flex-end;
        
        .price {
          margin-bottom: 20px;
          
          .price-value {
            font-size: 24px;
            font-weight: bold;
            color: #f56c6c;
          }
          
          .price-unit {
            font-size: 14px;
            color: #909399;
          }
        }
        
        .action-buttons {
          display: flex;
          flex-direction: column;
          gap: 10px;
          
          .el-button {
            width: 80px;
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
