<template>
  <div class="products-page">
    <AppHeader />
    
    <div class="main-content">
      <div class="container">
        <div class="filter-section">
          <el-card shadow="never">
            <div class="filter-group">
              <span class="filter-label">分类：</span>
              <div class="filter-options">
                <el-button
                  :type="!filterParams.categoryId ? 'primary' : 'default'"
                  size="small"
                  @click="filterByCategory(null)"
                >
                  全部
                </el-button>
                <el-button
                  v-for="category in categories"
                  :key="category.id"
                  :type="filterParams.categoryId === category.id ? 'primary' : 'default'"
                  size="small"
                  @click="filterByCategory(category.id)"
                >
                  {{ category.name }}
                </el-button>
              </div>
            </div>
            
            <div class="filter-group">
              <span class="filter-label">价格：</span>
              <div class="filter-options">
                <el-button
                  :type="!priceRange ? 'primary' : 'default'"
                  size="small"
                  @click="filterByPrice(null, null)"
                >
                  不限
                </el-button>
                <el-button
                  :type="priceRange === '0-10' ? 'primary' : 'default'"
                  size="small"
                  @click="filterByPrice(0, 100000)"
                >
                  10万以下
                </el-button>
                <el-button
                  :type="priceRange === '10-30' ? 'primary' : 'default'"
                  size="small"
                  @click="filterByPrice(100000, 300000)"
                >
                  10-30万
                </el-button>
                <el-button
                  :type="priceRange === '30-50' ? 'primary' : 'default'"
                  size="small"
                  @click="filterByPrice(300000, 500000)"
                >
                  30-50万
                </el-button>
                <el-button
                  :type="priceRange === '50+' ? 'primary' : 'default'"
                  size="small"
                  @click="filterByPrice(500000, null)"
                >
                  50万以上
                </el-button>
              </div>
            </div>
            
            <div class="filter-group">
              <span class="filter-label">排序：</span>
              <div class="filter-options">
                <el-radio-group v-model="sortBy" size="small">
                  <el-radio-button label="default">综合排序</el-radio-button>
                  <el-radio-button label="price-asc">价格从低到高</el-radio-button>
                  <el-radio-button label="price-desc">价格从高到低</el-radio-button>
                  <el-radio-button label="newest">最新上架</el-radio-button>
                  <el-radio-button label="hot">最热门</el-radio-button>
                </el-radio-group>
              </div>
            </div>
          </el-card>
        </div>
        
        <div class="result-info">
          <span>共 <strong>{{ total }}</strong> 件商品</span>
        </div>
        
        <div class="product-list" v-loading="loading">
          <el-row :gutter="20">
            <el-col :span="24" :xs="12" :sm="8" :md="6" v-for="product in products" :key="product.id">
              <ProductCard :product="product" />
            </el-col>
          </el-row>
        </div>
        
        <div class="empty-tip" v-if="!loading && products.length === 0">
          <el-empty description="暂无符合条件的商品" />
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
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { api } from '@/api'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import ProductCard from '@/components/ProductCard.vue'

const route = useRoute()
const router = useRouter()

const loading = ref(false)
const categories = ref([])
const products = ref([])
const total = ref(0)
const currentPage = ref(1)
const pageSize = ref(12)
const sortBy = ref('default')
const priceRange = ref(null)

const filterParams = ref({
  categoryId: null,
  minPrice: null,
  maxPrice: null
})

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
    const params = {
      page: currentPage.value,
      pageSize: pageSize.value,
      keyword: route.query.keyword || '',
      categoryId: filterParams.value.categoryId,
      minPrice: filterParams.value.minPrice,
      maxPrice: filterParams.value.maxPrice
    }
    
    if (sortBy.value === 'price-asc') {
      params.sortBy = 'price'
      params.sortOrder = 'asc'
    } else if (sortBy.value === 'price-desc') {
      params.sortBy = 'price'
      params.sortOrder = 'desc'
    } else if (sortBy.value === 'newest') {
      params.sortBy = 'createdAt'
      params.sortOrder = 'desc'
    } else if (sortBy.value === 'hot') {
      params.sortBy = 'favorites'
      params.sortOrder = 'desc'
    }
    
    const res = await api.getProducts(params)
    products.value = res.data.list
    total.value = res.data.total
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
}

const filterByCategory = (categoryId) => {
  filterParams.value.categoryId = categoryId
  currentPage.value = 1
  fetchProducts()
}

const filterByPrice = (minPrice, maxPrice) => {
  filterParams.value.minPrice = minPrice
  filterParams.value.maxPrice = maxPrice
  
  if (minPrice === null && maxPrice === null) {
    priceRange.value = null
  } else if (minPrice === 0 && maxPrice === 100000) {
    priceRange.value = '0-10'
  } else if (minPrice === 100000 && maxPrice === 300000) {
    priceRange.value = '10-30'
  } else if (minPrice === 300000 && maxPrice === 500000) {
    priceRange.value = '30-50'
  } else if (minPrice === 500000 && maxPrice === null) {
    priceRange.value = '50+'
  }
  
  currentPage.value = 1
  fetchProducts()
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

watch(sortBy, () => {
  currentPage.value = 1
  fetchProducts()
})

watch(() => route.query, () => {
  currentPage.value = 1
  fetchProducts()
}, { deep: true })

onMounted(() => {
  if (route.query.categoryId) {
    filterParams.value.categoryId = parseInt(route.query.categoryId)
  }
  
  fetchCategories()
  fetchProducts()
})
</script>

<style lang="scss" scoped>
.products-page {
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
  
  .filter-section {
    margin-bottom: 20px;
    
    .el-card {
      border-radius: 8px;
    }
    
    .filter-group {
      display: flex;
      align-items: flex-start;
      padding: 15px 0;
      border-bottom: 1px solid #ebeef5;
      
      &:last-child {
        border-bottom: none;
        padding-bottom: 0;
      }
      
      .filter-label {
        width: 80px;
        flex-shrink: 0;
        color: #909399;
        font-size: 14px;
        line-height: 32px;
      }
      
      .filter-options {
        flex: 1;
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
      }
    }
  }
  
  .result-info {
    margin-bottom: 15px;
    color: #606266;
    font-size: 14px;
    
    strong {
      color: #409eff;
      font-size: 16px;
    }
  }
  
  .product-list {
    .el-col {
      margin-bottom: 20px;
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
