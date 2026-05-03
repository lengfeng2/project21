<template>
  <div class="reviews-page">
    <AppHeader />
    
    <div class="main-content">
      <div class="container">
        <el-card shadow="hover" class="main-card">
          <template #header>
            <span class="card-title">我的评价</span>
          </template>
          
          <div class="review-list" v-loading="loading">
            <div
              v-for="review in reviews"
              :key="review.id"
              class="review-item"
            >
              <div class="review-header">
                <div class="product-info" @click="goDetail(review.productId)">
                  <el-image
                    :src="review.productImage"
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
                    <h4 class="product-title">{{ review.productTitle }}</h4>
                  </div>
                </div>
                <div class="review-time">
                  {{ formatDate(review.createdAt) }}
                </div>
              </div>
              
              <div class="review-content">
                <div class="rating-section">
                  <el-rate
                    v-model="review.rating"
                    disabled
                    :max="5"
                  />
                  <span class="rating-text">{{ getRatingText(review.rating) }}</span>
                </div>
                <div class="content-text">
                  {{ review.content }}
                </div>
              </div>
            </div>
            
            <el-empty
              v-if="!loading && reviews.length === 0"
              description="暂无评价"
              style="padding: 40px 0"
            />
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
        </el-card>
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
import { ElMessage } from 'element-plus'
import dayjs from 'dayjs'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'

const router = useRouter()
const userStore = useUserStore()

const loading = ref(false)
const reviews = ref([])
const total = ref(0)
const currentPage = ref(1)
const pageSize = ref(10)

const formatDate = (timestamp) => {
  return dayjs(timestamp).format('YYYY-MM-DD HH:mm')
}

const getRatingText = (rating) => {
  const texts = ['', '极差', '失望', '一般', '满意', '惊喜']
  return texts[rating] || ''
}

const goDetail = (id) => {
  router.push(`/products/${id}`)
}

const fetchReviews = async () => {
  if (!userStore.isLoggedIn) return
  
  loading.value = true
  try {
    const res = await api.getReviews({
      userId: userStore.userInfo.id,
      page: currentPage.value,
      pageSize: pageSize.value
    })
    reviews.value = res.data.list
    total.value = res.data.total
  } catch (e) {
    ElMessage.error(e.message || '获取评价列表失败')
  } finally {
    loading.value = false
  }
}

const handleSizeChange = (val) => {
  pageSize.value = val
  currentPage.value = 1
  fetchReviews()
}

const handleCurrentChange = (val) => {
  currentPage.value = val
  fetchReviews()
}

onMounted(() => {
  fetchReviews()
})
</script>

<style lang="scss" scoped>
.reviews-page {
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
  
  .main-card {
    .card-title {
      font-size: 18px;
      font-weight: 500;
      color: #303133;
    }
  }
  
  .review-list {
    .review-item {
      padding: 20px 0;
      border-bottom: 1px solid #ebeef5;
      
      &:last-child {
        border-bottom: none;
      }
      
      .review-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 15px;
        
        .product-info {
          display: flex;
          align-items: center;
          cursor: pointer;
          
          .product-image {
            width: 80px;
            height: 60px;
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
              margin: 0;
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
          }
        }
        
        .review-time {
          font-size: 13px;
          color: #909399;
        }
      }
      
      .review-content {
        padding-left: 95px;
        
        .rating-section {
          display: flex;
          align-items: center;
          margin-bottom: 10px;
          
          .rating-text {
            margin-left: 10px;
            font-size: 14px;
            color: #f56c6c;
          }
        }
        
        .content-text {
          font-size: 14px;
          color: #606266;
          line-height: 1.8;
        }
      }
    }
  }
  
  .pagination-section {
    display: flex;
    justify-content: center;
    margin-top: 30px;
  }
}
</style>
