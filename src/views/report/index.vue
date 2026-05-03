<template>
  <div class="report-page">
    <AppHeader />
    
    <div class="main-content">
      <div class="container">
        <el-card shadow="hover" class="main-card">
          <template #header>
            <div class="card-header">
              <span class="card-title">举报反馈</span>
            </div>
          </template>
          
          <el-form
            ref="reportFormRef"
            :model="reportForm"
            :rules="reportRules"
            label-width="120px"
            class="report-form"
          >
            <el-form-item label="举报类型" prop="type">
              <el-radio-group v-model="reportForm.type">
                <el-radio label="虚假信息">虚假信息</el-radio>
                <el-radio label="价格欺诈">价格欺诈</el-radio>
                <el-radio label="事故车">事故车</el-radio>
                <el-radio label="泡水车">泡水车</el-radio>
                <el-radio label="其他问题">其他问题</el-radio>
              </el-radio-group>
            </el-form-item>
            
            <el-form-item label="商品链接" prop="productId">
              <el-input
                v-model="reportForm.productId"
                placeholder="请输入商品ID或链接"
              >
                <template #prepend>商品ID</template>
              </el-input>
            </el-form-item>
            
            <el-form-item label="问题描述" prop="content">
              <el-input
                v-model="reportForm.content"
                type="textarea"
                :rows="6"
                placeholder="请详细描述问题，以便我们更好地处理您的举报"
                maxlength="1000"
                show-word-limit
              />
            </el-form-item>
            
            <el-form-item label="联系方式">
              <el-input
                v-model="reportForm.contact"
                placeholder="请留下您的联系方式（选填）"
              />
            </el-form-item>
            
            <el-form-item>
              <el-button type="primary" size="large" :loading="submitting" @click="handleSubmit">
                提交举报
              </el-button>
              <el-button size="large" @click="resetForm">重置</el-button>
            </el-form-item>
          </el-form>
        </el-card>
        
        <el-card shadow="hover" class="history-card" style="margin-top: 20px">
          <template #header>
            <span class="card-title">举报历史</span>
          </template>
          
          <el-table :data="reportHistory" v-loading="loading" style="width: 100%">
            <el-table-column prop="productTitle" label="举报商品" min-width="200" />
            <el-table-column prop="type" label="举报类型" width="120" />
            <el-table-column prop="content" label="问题描述" min-width="250" show-overflow-tooltip />
            <el-table-column prop="statusText" label="处理状态" width="100">
              <template #default="scope">
                <el-tag :type="scope.row.status === 0 ? 'warning' : 'success'">
                  {{ scope.row.statusText }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="createdAt" label="举报时间" width="180">
              <template #default="scope">
                {{ formatDate(scope.row.createdAt) }}
              </template>
            </el-table-column>
          </el-table>
          
          <el-empty
            v-if="!loading && reportHistory.length === 0"
            description="暂无举报记录"
            style="padding: 40px 0"
          />
        </el-card>
      </div>
    </div>
    
    <AppFooter />
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useUserStore } from '@/stores/user'
import { api } from '@/api'
import { ElMessage } from 'element-plus'
import dayjs from 'dayjs'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'

const userStore = useUserStore()

const reportFormRef = ref(null)
const loading = ref(false)
const submitting = ref(false)
const reportHistory = ref([])

const reportForm = reactive({
  type: '',
  productId: '',
  content: '',
  contact: ''
})

const reportRules = {
  type: [
    { required: true, message: '请选择举报类型', trigger: 'change' }
  ],
  productId: [
    { required: true, message: '请输入商品ID', trigger: 'blur' }
  ],
  content: [
    { required: true, message: '请填写问题描述', trigger: 'blur' },
    { min: 10, message: '描述内容不能少于10个字符', trigger: 'blur' }
  ]
}

const formatDate = (timestamp) => {
  return dayjs(timestamp).format('YYYY-MM-DD HH:mm:ss')
}

const resetForm = () => {
  if (reportFormRef.value) {
    reportFormRef.value.resetFields()
  }
}

const fetchHistory = async () => {
  if (!userStore.isLoggedIn) return
  
  loading.value = true
  try {
    const res = await api.getStatistics()
    reportHistory.value = []
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
}

const handleSubmit = async () => {
  if (!userStore.isLoggedIn) {
    ElMessage.warning('请先登录')
    return
  }
  
  if (!reportFormRef.value) return
  
  await reportFormRef.value.validate(async (valid) => {
    if (valid) {
      submitting.value = true
      try {
        await api.createReport({
          userId: userStore.userInfo.id,
          userName: userStore.userInfo.nickname,
          productId: parseInt(reportForm.productId),
          productTitle: `商品ID: ${reportForm.productId}`,
          type: reportForm.type,
          content: reportForm.content
        })
        
        ElMessage.success('举报提交成功，我们会尽快处理')
        resetForm()
      } catch (e) {
        ElMessage.error(e.message || '提交失败')
      } finally {
        submitting.value = false
      }
    }
  })
}

onMounted(() => {
  fetchHistory()
})
</script>

<style lang="scss" scoped>
.report-page {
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
  
  .main-card,
  .history-card {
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
  }
  
  .report-form {
    max-width: 700px;
  }
}
</style>
