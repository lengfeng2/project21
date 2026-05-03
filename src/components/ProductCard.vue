<template>
  <el-card class="product-card" :body-style="{ padding: 0 }" shadow="hover">
    <div class="card-image" @click="goDetail">
      <el-image
        :src="product.coverImage"
        :alt="product.title"
        fit="cover"
        class="image"
      >
        <template #placeholder>
          <div class="image-placeholder">
            <el-icon :size="48"><Picture /></el-icon>
          </div>
        </template>
        <template #error>
          <div class="image-placeholder">
            <el-icon :size="48"><PictureFilled /></el-icon>
          </div>
        </template>
      </el-image>
      <div class="card-tags">
        <el-tag v-if="product.favorites > 50" type="danger" size="small">热门</el-tag>
        <el-tag v-if="product.views > 1000" type="warning" size="small">热销</el-tag>
      </div>
    </div>
    <div class="card-content">
      <h3 class="card-title" :title="product.title" @click="goDetail">
        {{ product.title }}
      </h3>
      <div class="card-info">
        <span class="info-item">{{ product.year }}年</span>
        <span class="info-item">{{ product.mileage }}万公里</span>
        <span class="info-item">{{ product.transmission }}</span>
      </div>
      <div class="card-bottom">
        <div class="price">
          <span class="price-symbol">¥</span>
          <span class="price-value">{{ formatPrice(product.price) }}</span>
          <span class="price-unit">万</span>
        </div>
        <div class="original-price" v-if="product.originalPrice > product.price">
          新车价 ¥{{ formatPrice(product.originalPrice) }}万
        </div>
        <div class="actions">
          <el-button
            :type="isFavorite ? 'danger' : 'default'"
            :icon="isFavorite ? 'Star' : 'Star'"
            size="small"
            circle
            @click.stop="handleFavorite"
          />
        </div>
      </div>
    </div>
  </el-card>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { api } from '@/api'
import { ElMessage } from 'element-plus'

const props = defineProps({
  product: {
    type: Object,
    required: true
  },
  showFavorite: {
    type: Boolean,
    default: true
  }
})

const router = useRouter()
const userStore = useUserStore()

const isFavorite = ref(false)

const formatPrice = (price) => {
  return (price / 10000).toFixed(2)
}

const goDetail = () => {
  router.push(`/products/${props.product.id}`)
}

const checkFavorite = async () => {
  if (!userStore.isLoggedIn || !props.showFavorite || !userStore.userInfo) return
  try {
    const res = await api.checkFavorite(userStore.userInfo.id, props.product.id)
    isFavorite.value = res.data.isFavorite
  } catch (e) {
    console.error(e)
  }
}

const handleFavorite = async () => {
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
    const res = await api.toggleFavorite(userStore.userInfo.id, props.product.id)
    isFavorite.value = res.data.isFavorite
    ElMessage.success(res.data.isFavorite ? '收藏成功' : '取消收藏')
  } catch (e) {
    ElMessage.error(e.message || '操作失败')
  }
}

onMounted(() => {
  checkFavorite()
})
</script>

<style lang="scss" scoped>
.product-card {
  cursor: pointer;
  transition: all 0.3s;
  
  &:hover {
    transform: translateY(-5px);
  }
  
  .card-image {
    position: relative;
    height: 180px;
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
    
    .card-tags {
      position: absolute;
      top: 10px;
      left: 10px;
      
      .el-tag {
        margin-right: 5px;
      }
    }
  }
  
  .card-content {
    padding: 15px;
    
    .card-title {
      margin: 0 0 10px 0;
      font-size: 15px;
      font-weight: 500;
      color: #303133;
      line-height: 1.5;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      text-overflow: ellipsis;
      
      &:hover {
        color: #409eff;
      }
    }
    
    .card-info {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 12px;
      
      .info-item {
        font-size: 13px;
        color: #909399;
        padding: 2px 8px;
        background-color: #f5f7fa;
        border-radius: 4px;
      }
    }
    
    .card-bottom {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      
      .price {
        display: flex;
        align-items: baseline;
        
        .price-symbol {
          font-size: 14px;
          color: #f56c6c;
        }
        
        .price-value {
          font-size: 22px;
          font-weight: bold;
          color: #f56c6c;
          margin: 0 2px;
        }
        
        .price-unit {
          font-size: 14px;
          color: #909399;
        }
      }
      
      .original-price {
        font-size: 12px;
        color: #c0c4cc;
        text-decoration: line-through;
      }
      
      .actions {
        flex-shrink: 0;
      }
    }
  }
}
</style>
