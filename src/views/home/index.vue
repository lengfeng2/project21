<template>
  <div class="home-page">
    <AppHeader />
    
    <div class="banner-section">
      <el-carousel height="350px" :interval="4000" arrow="hover">
        <el-carousel-item v-for="(banner, index) in banners" :key="index">
          <div class="banner-item" :style="{ background: banner.bg }">
            <div class="banner-content">
              <h2>{{ banner.title }}</h2>
              <p>{{ banner.subtitle }}</p>
              <el-button type="primary" size="large" @click="goProducts">立即查看</el-button>
            </div>
          </div>
        </el-carousel-item>
      </el-carousel>
    </div>
    
    <div class="category-section">
      <div class="container">
        <div class="section-title">
          <h2>热门分类</h2>
          <p>选择您感兴趣的车型类别</p>
        </div>
        <div class="category-list">
          <div
            v-for="category in categories"
            :key="category.id"
            class="category-item"
            @click="goCategory(category.id)"
          >
            <el-icon :size="48" color="#409eff">
              <component :is="category.icon" />
            </el-icon>
            <span class="category-name">{{ category.name }}</span>
          </div>
        </div>
      </div>
    </div>
    
    <div class="hot-section">
      <div class="container">
        <div class="section-header">
          <div class="section-title">
            <h2>热门推荐</h2>
            <p>最受欢迎的优质二手车</p>
          </div>
          <el-button text @click="goProducts">
            查看更多 <el-icon><ArrowRight /></el-icon>
          </el-button>
        </div>
        <div class="product-grid" v-loading="loading">
          <el-col :span="24" :xs="12" :sm="8" :md="6" v-for="product in hotProducts" :key="product.id">
            <ProductCard :product="product" />
          </el-col>
        </div>
        <div class="empty-tip" v-if="!loading && hotProducts.length === 0">
          <el-empty description="暂无热门商品" />
        </div>
      </div>
    </div>
    
    <div class="new-section">
      <div class="container">
        <div class="section-header">
          <div class="section-title">
            <h2>最新上架</h2>
            <p>最新发布的优质二手车</p>
          </div>
          <el-button text @click="goProducts">
            查看更多 <el-icon><ArrowRight /></el-icon>
          </el-button>
        </div>
        <div class="product-grid" v-loading="loading">
          <el-col :span="24" :xs="12" :sm="8" :md="6" v-for="product in newProducts" :key="product.id">
            <ProductCard :product="product" />
          </el-col>
        </div>
        <div class="empty-tip" v-if="!loading && newProducts.length === 0">
          <el-empty description="暂无最新商品" />
        </div>
      </div>
    </div>
    
    <div class="feature-section">
      <div class="container">
        <div class="feature-list">
          <div class="feature-item">
            <el-icon :size="48" color="#409eff"><ShieldCheck /></el-icon>
            <h3>车况保障</h3>
            <p>专业检测，拒绝事故车</p>
          </div>
          <div class="feature-item">
            <el-icon :size="48" color="#67c23a"><Money /></el-icon>
            <h3>价格透明</h3>
            <p>真实报价，无隐形消费</p>
          </div>
          <div class="feature-item">
            <el-icon :size="48" color="#e6a23c"><Service /></el-icon>
            <h3>贴心服务</h3>
            <p>全程陪同，专业咨询</p>
          </div>
          <div class="feature-item">
            <el-icon :size="48" color="#f56c6c"><Promotion /></el-icon>
            <h3>优惠多多</h3>
            <p>限时优惠，好礼不停</p>
          </div>
        </div>
      </div>
    </div>
    
    <AppFooter />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { api } from '@/api'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import ProductCard from '@/components/ProductCard.vue'

const router = useRouter()

const loading = ref(false)
const categories = ref([])
const hotProducts = ref([])
const newProducts = ref([])

const banners = [
  {
    title: '精选优质二手车',
    subtitle: '百万车源，专业检测，放心购买',
    bg: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },
  {
    title: '限时特惠活动',
    subtitle: '购车即享千元优惠礼包',
    bg: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
  },
  {
    title: '新车上架',
    subtitle: '最新优质车源抢先看',
    bg: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
  }
]

const goProducts = () => {
  router.push('/products')
}

const goCategory = (categoryId) => {
  router.push({
    path: '/products',
    query: { categoryId }
  })
}

const fetchCategories = async () => {
  try {
    const res = await api.getCategories()
    categories.value = res.data
  } catch (e) {
    console.error(e)
  }
}

const fetchProducts = async () => {
  loading.value = true
  try {
    const hotRes = await api.getProducts({
      sortBy: 'favorites',
      sortOrder: 'desc',
      pageSize: 8
    })
    hotProducts.value = hotRes.data.list
    
    const newRes = await api.getProducts({
      sortBy: 'createdAt',
      sortOrder: 'desc',
      pageSize: 8
    })
    newProducts.value = newRes.data.list
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchCategories()
  fetchProducts()
})
</script>

<style lang="scss" scoped>
.home-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  
  .container {
    width: 1200px;
    margin: 0 auto;
  }
  
  .banner-section {
    .el-carousel__item {
      height: 350px;
    }
    
    .banner-item {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100%;
      
      .banner-content {
        text-align: center;
        color: #fff;
        
        h2 {
          font-size: 36px;
          margin: 0 0 15px 0;
          text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
        }
        
        p {
          font-size: 18px;
          margin: 0 0 25px 0;
          opacity: 0.9;
        }
      }
    }
  }
  
  .category-section {
    padding: 50px 0;
    background-color: #fff;
    
    .section-title {
      text-align: center;
      margin-bottom: 40px;
      
      h2 {
        font-size: 28px;
        margin: 0 0 10px 0;
        color: #303133;
      }
      
      p {
        margin: 0;
        color: #909399;
        font-size: 14px;
      }
    }
    
    .category-list {
      display: flex;
      justify-content: center;
      gap: 30px;
      flex-wrap: wrap;
      
      .category-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        width: 120px;
        height: 120px;
        background-color: #f5f7fa;
        border-radius: 12px;
        cursor: pointer;
        transition: all 0.3s;
        
        &:hover {
          background-color: #ecf5ff;
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
        }
        
        .category-name {
          margin-top: 10px;
          font-size: 14px;
          color: #606266;
        }
      }
    }
  }
  
  .hot-section,
  .new-section {
    padding: 50px 0;
    background-color: #f5f5f5;
    
    &.new-section {
      background-color: #fff;
    }
    
    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      margin-bottom: 30px;
      
      .section-title {
        h2 {
          font-size: 24px;
          margin: 0 0 8px 0;
          color: #303133;
        }
        
        p {
          margin: 0;
          color: #909399;
          font-size: 14px;
        }
      }
    }
    
    .product-grid {
      .el-col {
        padding: 10px;
      }
    }
    
    .empty-tip {
      padding: 40px 0;
    }
  }
  
  .feature-section {
    padding: 60px 0;
    background-color: #303133;
    
    .feature-list {
      display: flex;
      justify-content: space-around;
      flex-wrap: wrap;
      
      .feature-item {
        text-align: center;
        color: #fff;
        padding: 0 20px;
        
        h3 {
          font-size: 18px;
          margin: 15px 0 8px 0;
        }
        
        p {
          margin: 0;
          font-size: 14px;
          color: #909399;
        }
      }
    }
  }
}
</style>
