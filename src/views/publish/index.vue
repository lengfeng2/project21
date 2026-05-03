<template>
  <div class="publish-page">
    <AppHeader />
    
    <div class="main-content">
      <div class="container">
        <el-card shadow="hover">
          <template #header>
            <span class="card-title">{{ isEdit ? '编辑商品' : '发布二手车' }}</span>
          </template>
          
          <el-form
            ref="publishFormRef"
            :model="publishForm"
            :rules="publishRules"
            label-width="120px"
            class="publish-form"
          >
            <el-form-item label="商品标题" prop="title">
              <el-input
                v-model="publishForm.title"
                placeholder="请输入商品标题，如：2020款 宝马3系 325Li M运动套装"
                maxlength="100"
                show-word-limit
              />
            </el-form-item>
            
            <el-form-item label="车辆图片">
              <el-upload
                v-model:file-list="fileList"
                :action="uploadAction"
                list-type="picture-card"
                :limit="9"
                :on-preview="handlePictureCardPreview"
                :on-remove="handleRemove"
                :on-change="handleChange"
                :auto-upload="false"
                accept="image/*"
              >
                <el-icon class="avatar-uploader-icon"><Plus /></el-icon>
                <template #tip>
                  <div class="el-upload__tip">
                    最多上传9张图片，支持 jpg、png、gif 格式
                  </div>
                </template>
              </el-upload>
            </el-form-item>
            
            <el-divider content-position="left">车辆基本信息</el-divider>
            
            <el-row :gutter="20">
              <el-col :span="8">
                <el-form-item label="品牌" prop="brand">
                  <el-input v-model="publishForm.brand" placeholder="请输入品牌，如：宝马" />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="车型" prop="model">
                  <el-input v-model="publishForm.model" placeholder="请输入车型，如：3系" />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="分类" prop="categoryId">
                  <el-select v-model="publishForm.categoryId" placeholder="请选择分类" style="width: 100%">
                    <el-option
                      v-for="category in categories"
                      :key="category.id"
                      :label="category.name"
                      :value="category.id"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            
            <el-row :gutter="20">
              <el-col :span="8">
                <el-form-item label="上牌年份" prop="year">
                  <el-date-picker
                    v-model="publishForm.yearValue"
                    type="year"
                    placeholder="请选择上牌年份"
                    value-format="YYYY"
                    style="width: 100%"
                    @change="handleYearChange"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="行驶里程" prop="mileage">
                  <el-input-number
                    v-model="publishForm.mileage"
                    :min="0"
                    :max="999"
                    :precision="1"
                    placeholder="万公里"
                    style="width: 100%"
                  />
                  <span class="unit">万公里</span>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="颜色" prop="color">
                  <el-input v-model="publishForm.color" placeholder="请输入颜色，如：白色" />
                </el-form-item>
              </el-col>
            </el-row>
            
            <el-row :gutter="20">
              <el-col :span="8">
                <el-form-item label="燃油类型" prop="fuelType">
                  <el-select v-model="publishForm.fuelType" placeholder="请选择燃油类型" style="width: 100%">
                    <el-option label="汽油" value="汽油" />
                    <el-option label="柴油" value="柴油" />
                    <el-option label="纯电动" value="纯电动" />
                    <el-option label="混动" value="混动" />
                    <el-option label="其他" value="其他" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="变速箱" prop="transmission">
                  <el-select v-model="publishForm.transmission" placeholder="请选择变速箱" style="width: 100%">
                    <el-option label="自动" value="自动" />
                    <el-option label="手动" value="手动" />
                    <el-option label="手自一体" value="手自一体" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="排量" prop="displacement">
                  <el-input v-model="publishForm.displacement" placeholder="如：2.0T、纯电动" />
                </el-form-item>
              </el-col>
            </el-row>
            
            <el-divider content-position="left">价格信息</el-divider>
            
            <el-row :gutter="20">
              <el-col :span="12">
                <el-form-item label="售价" prop="price">
                  <el-input-number
                    v-model="publishForm.price"
                    :min="0"
                    :max="99999999"
                    :precision="0"
                    style="width: 100%"
                  />
                  <span class="unit">元</span>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="新车原价" prop="originalPrice">
                  <el-input-number
                    v-model="publishForm.originalPrice"
                    :min="0"
                    :max="99999999"
                    :precision="0"
                    style="width: 100%"
                  />
                  <span class="unit">元</span>
                </el-form-item>
              </el-col>
            </el-row>
            
            <el-divider content-position="left">其他信息</el-divider>
            
            <el-form-item label="所在地" prop="location">
              <el-input v-model="publishForm.location" placeholder="请输入车辆所在地，如：北京市朝阳区" />
            </el-form-item>
            
            <el-form-item label="车辆描述" prop="description">
              <el-input
                v-model="publishForm.description"
                type="textarea"
                :rows="6"
                placeholder="请详细描述车辆情况，包括车况、配置、保养情况等"
                maxlength="2000"
                show-word-limit
              />
            </el-form-item>
            
            <el-form-item>
              <el-button type="primary" size="large" :loading="loading" @click="handleSubmit">
                发布商品
              </el-button>
              <el-button size="large" @click="resetForm">重置</el-button>
            </el-form-item>
          </el-form>
        </el-card>
      </div>
    </div>
    
    <el-dialog v-model="dialogVisible" title="图片预览" width="80%">
      <img w-full :src="dialogImageUrl" alt="Preview Image" />
    </el-dialog>
    
    <AppFooter />
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { api } from '@/api'
import { ElMessage } from 'element-plus'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

const publishFormRef = ref(null)
const loading = ref(false)
const categories = ref([])
const fileList = ref([])
const dialogVisible = ref(false)
const dialogImageUrl = ref('')
const uploadAction = ref('')
const isEdit = ref(!!route.params.id)
const editingProductId = ref(route.params.id ? parseInt(route.params.id) : null)

const publishForm = reactive({
  title: '',
  brand: '',
  model: '',
  categoryId: null,
  categoryName: '',
  year: null,
  yearValue: null,
  mileage: null,
  color: '',
  fuelType: '',
  transmission: '',
  displacement: '',
  price: null,
  originalPrice: null,
  location: '',
  description: '',
  images: [],
  coverImage: ''
})

const publishRules = {
  title: [
    { required: true, message: '请输入商品标题', trigger: 'blur' },
    { min: 10, message: '标题长度不能少于10个字符', trigger: 'blur' }
  ],
  brand: [
    { required: true, message: '请输入品牌', trigger: 'blur' }
  ],
  model: [
    { required: true, message: '请输入车型', trigger: 'blur' }
  ],
  categoryId: [
    { required: true, message: '请选择分类', trigger: 'change' }
  ],
  year: [
    { required: true, message: '请选择上牌年份', trigger: 'change' }
  ],
  mileage: [
    { required: true, message: '请输入行驶里程', trigger: 'blur' }
  ],
  color: [
    { required: true, message: '请输入颜色', trigger: 'blur' }
  ],
  fuelType: [
    { required: true, message: '请选择燃油类型', trigger: 'change' }
  ],
  transmission: [
    { required: true, message: '请选择变速箱', trigger: 'change' }
  ],
  displacement: [
    { required: true, message: '请输入排量', trigger: 'blur' }
  ],
  price: [
    { required: true, message: '请输入售价', trigger: 'blur' }
  ],
  location: [
    { required: true, message: '请输入所在地', trigger: 'blur' }
  ],
  description: [
    { required: true, message: '请输入车辆描述', trigger: 'blur' },
    { min: 20, message: '描述长度不能少于20个字符', trigger: 'blur' }
  ]
}

const fetchCategories = async () => {
  try {
    const res = await api.getCategories()
    categories.value = res.data
  } catch (e) {
    console.error(e)
  }
}

const loadProductForEdit = async () => {
  if (!editingProductId.value) return
  
  loading.value = true
  try {
    const res = await api.getProductById(editingProductId.value)
    const product = res.data
    
    publishForm.title = product.title
    publishForm.brand = product.brand
    publishForm.model = product.model
    publishForm.categoryId = product.categoryId
    publishForm.year = product.year
    publishForm.yearValue = product.year?.toString()
    publishForm.mileage = product.mileage
    publishForm.color = product.color
    publishForm.fuelType = product.fuelType
    publishForm.transmission = product.transmission
    publishForm.displacement = product.displacement
    publishForm.price = product.price
    publishForm.originalPrice = product.originalPrice
    publishForm.location = product.location
    publishForm.description = product.description
    publishForm.images = product.images
    publishForm.coverImage = product.coverImage
    
    if (product.images && product.images.length > 0) {
      fileList.value = product.images.map((url, index) => ({
        name: `image-${index}`,
        url: url,
        status: 'success'
      }))
    }
  } catch (e) {
    ElMessage.error(e.message || '加载商品信息失败')
    router.push('/my-products')
  } finally {
    loading.value = false
  }
}

const handleYearChange = (val) => {
  publishForm.year = parseInt(val)
}

const handleRemove = (file, fileList) => {
  console.log(file, fileList)
}

const handlePictureCardPreview = (file) => {
  dialogImageUrl.value = file.url
  dialogVisible.value = true
}

const handleChange = (file, files) => {
  fileList.value = files
}

const generateMockImages = () => {
  const mockImages = [
    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20car%20front%20view&image_size=square',
    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20car%20side%20view&image_size=square',
    'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20car%20interior&image_size=square'
  ]
  
  if (fileList.value.length === 0) {
    return mockImages
  }
  
  return mockImages.slice(0, Math.max(1, fileList.value.length))
}

const handleSubmit = async () => {
  if (!publishFormRef.value) return
  
  await publishFormRef.value.validate(async (valid) => {
    if (valid) {
      if (fileList.value.length === 0 && !isEdit.value) {
        ElMessage.warning('请至少上传一张车辆图片')
        return
      }
      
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
      
      loading.value = true
      try {
        const category = categories.value.find(c => c.id === publishForm.categoryId)
        
        const productData = {
          title: publishForm.title,
          categoryId: publishForm.categoryId,
          categoryName: category ? category.name : '',
          brand: publishForm.brand,
          model: publishForm.model,
          year: publishForm.year,
          mileage: publishForm.mileage,
          color: publishForm.color,
          fuelType: publishForm.fuelType,
          transmission: publishForm.transmission,
          displacement: publishForm.displacement,
          price: publishForm.price,
          originalPrice: publishForm.originalPrice || publishForm.price,
          location: publishForm.location,
          description: publishForm.description
        }
        
        if (isEdit.value) {
          if (fileList.value.length > 0) {
            productData.images = generateMockImages()
            productData.coverImage = productData.images[0]
          }
          await api.updateProduct(editingProductId.value, productData)
          ElMessage.success('编辑成功！')
        } else {
          productData.images = generateMockImages()
          productData.coverImage = productData.images[0]
          productData.sellerId = userStore.userInfo.id
          productData.sellerName = userStore.userInfo.nickname
          productData.sellerPhone = userStore.userInfo.phone
          await api.createProduct(productData)
          ElMessage.success('发布成功！')
        }
        router.push('/my-products')
      } catch (e) {
        ElMessage.error(e.message || (isEdit.value ? '编辑失败' : '发布失败'))
      } finally {
        loading.value = false
      }
    }
  })
}

const resetForm = () => {
  if (publishFormRef.value) {
    publishFormRef.value.resetFields()
  }
  fileList.value = []
}

onMounted(async () => {
  await fetchCategories()
  if (isEdit.value) {
    await loadProductForEdit()
  }
})
</script>

<style lang="scss" scoped>
.publish-page {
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
  
  .card-title {
    font-size: 18px;
    font-weight: 500;
    color: #303133;
  }
  
  .publish-form {
    max-width: 900px;
    padding: 20px;
    
    .unit {
      margin-left: 10px;
      color: #909399;
    }
    
    .avatar-uploader-icon {
      font-size: 28px;
      color: #8c939d;
      width: 148px;
      height: 148px;
      line-height: 148px;
      text-align: center;
    }
    
    .el-upload {
      width: 150px;
      height: 150px;
      border: 1px dashed #d9d9d9;
      border-radius: 6px;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      
      &:hover {
        border-color: #409eff;
      }
    }
    
    .el-upload-list--picture-card {
      :deep(.el-upload-list__item) {
        width: 150px;
        height: 150px;
      }
    }
    
    .el-divider {
      margin: 30px 0;
      
      .el-divider__text {
        font-size: 16px;
        font-weight: 500;
        color: #303133;
      }
    }
  }
}
</style>
