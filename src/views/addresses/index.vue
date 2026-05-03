<template>
  <div class="addresses-page">
    <AppHeader />
    
    <div class="main-content">
      <div class="container">
        <el-card shadow="hover" class="main-card">
          <template #header>
            <div class="card-header">
              <span class="card-title">收货地址</span>
              <el-button type="primary" @click="handleAdd">
                <el-icon><Plus /></el-icon>
                新增地址
              </el-button>
            </div>
          </template>
          
          <div class="address-list" v-loading="loading">
            <el-row :gutter="20">
              <el-col
                :span="12"
                v-for="address in addresses"
                :key="address.id"
              >
                <el-card
                  class="address-card"
                  :class="{ 'default-card': address.isDefault }"
                  shadow="hover"
                >
                  <div class="address-content">
                    <div class="address-header">
                      <span class="name">{{ address.name }}</span>
                      <span class="phone">{{ address.phone }}</span>
                      <el-tag v-if="address.isDefault" type="success" size="small">默认</el-tag>
                    </div>
                    <div class="address-detail">
                      {{ address.province }}{{ address.city }}{{ address.district }}{{ address.detail }}
                    </div>
                  </div>
                  <div class="address-actions">
                    <el-button
                      type="primary"
                      text
                      size="small"
                      @click="setDefault(address)"
                      v-if="!address.isDefault"
                    >
                      设为默认
                    </el-button>
                    <el-button type="primary" text size="small" @click="handleEdit(address)">
                      编辑
                    </el-button>
                    <el-button type="danger" text size="small" @click="handleDelete(address)">
                      删除
                    </el-button>
                  </div>
                </el-card>
              </el-col>
            </el-row>
            
            <el-empty
              v-if="!loading && addresses.length === 0"
              description="暂无收货地址"
              style="padding: 40px 0"
            >
              <el-button type="primary" @click="handleAdd">添加地址</el-button>
            </el-empty>
          </div>
        </el-card>
      </div>
    </div>
    
    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? '编辑地址' : '新增地址'"
      width="600px"
      :close-on-click-modal="false"
    >
      <el-form
        ref="addressFormRef"
        :model="addressForm"
        :rules="addressRules"
        label-width="100px"
      >
        <el-form-item label="收货人" prop="name">
          <el-input v-model="addressForm.name" placeholder="请输入收货人姓名" />
        </el-form-item>
        <el-form-item label="手机号" prop="phone">
          <el-input v-model="addressForm.phone" placeholder="请输入手机号" />
        </el-form-item>
        <el-form-item label="所在地区" prop="region">
          <el-cascader
            v-model="addressForm.region"
            :options="regionOptions"
            placeholder="请选择省/市/区"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="详细地址" prop="detail">
          <el-input
            v-model="addressForm.detail"
            type="textarea"
            :rows="2"
            placeholder="请输入详细地址，如街道、门牌号等"
          />
        </el-form-item>
        <el-form-item label="设为默认">
          <el-switch v-model="addressForm.isDefault" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitting" @click="handleSubmit">
          保存
        </el-button>
      </template>
    </el-dialog>
    
    <AppFooter />
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useUserStore } from '@/stores/user'
import { api } from '@/api'
import { ElMessage, ElMessageBox } from 'element-plus'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'

const userStore = useUserStore()

const loading = ref(false)
const submitting = ref(false)
const dialogVisible = ref(false)
const isEdit = ref(false)
const addresses = ref([])
const addressFormRef = ref(null)

const regionOptions = [
  {
    value: '北京市',
    label: '北京市',
    children: [
      {
        value: '北京市',
        label: '北京市',
        children: [
          { value: '朝阳区', label: '朝阳区' },
          { value: '海淀区', label: '海淀区' },
          { value: '东城区', label: '东城区' },
          { value: '西城区', label: '西城区' },
          { value: '丰台区', label: '丰台区' }
        ]
      }
    ]
  },
  {
    value: '上海市',
    label: '上海市',
    children: [
      {
        value: '上海市',
        label: '上海市',
        children: [
          { value: '浦东新区', label: '浦东新区' },
          { value: '黄浦区', label: '黄浦区' },
          { value: '徐汇区', label: '徐汇区' },
          { value: '静安区', label: '静安区' },
          { value: '长宁区', label: '长宁区' }
        ]
      }
    ]
  },
  {
    value: '广东省',
    label: '广东省',
    children: [
      {
        value: '广州市',
        label: '广州市',
        children: [
          { value: '天河区', label: '天河区' },
          { value: '越秀区', label: '越秀区' },
          { value: '海珠区', label: '海珠区' },
          { value: '白云区', label: '白云区' }
        ]
      },
      {
        value: '深圳市',
        label: '深圳市',
        children: [
          { value: '南山区', label: '南山区' },
          { value: '福田区', label: '福田区' },
          { value: '罗湖区', label: '罗湖区' },
          { value: '宝安区', label: '宝安区' }
        ]
      }
    ]
  },
  {
    value: '浙江省',
    label: '浙江省',
    children: [
      {
        value: '杭州市',
        label: '杭州市',
        children: [
          { value: '西湖区', label: '西湖区' },
          { value: '拱墅区', label: '拱墅区' },
          { value: '上城区', label: '上城区' },
          { value: '滨江区', label: '滨江区' }
        ]
      }
    ]
  },
  {
    value: '四川省',
    label: '四川省',
    children: [
      {
        value: '成都市',
        label: '成都市',
        children: [
          { value: '武侯区', label: '武侯区' },
          { value: '锦江区', label: '锦江区' },
          { value: '青羊区', label: '青羊区' },
          { value: '金牛区', label: '金牛区' }
        ]
      }
    ]
  }
]

const addressForm = reactive({
  id: null,
  name: '',
  phone: '',
  province: '',
  city: '',
  district: '',
  detail: '',
  region: [],
  isDefault: false
})

const addressRules = {
  name: [
    { required: true, message: '请输入收货人姓名', trigger: 'blur' }
  ],
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
  ],
  region: [
    { required: true, message: '请选择地区', trigger: 'change' }
  ],
  detail: [
    { required: true, message: '请输入详细地址', trigger: 'blur' }
  ]
}

const fetchAddresses = async () => {
  if (!userStore.isLoggedIn) return
  
  loading.value = true
  try {
    const res = await api.getAddresses(userStore.userInfo.id)
    addresses.value = res.data
  } catch (e) {
    ElMessage.error(e.message || '获取地址列表失败')
  } finally {
    loading.value = false
  }
}

const resetForm = () => {
  addressForm.id = null
  addressForm.name = ''
  addressForm.phone = ''
  addressForm.province = ''
  addressForm.city = ''
  addressForm.district = ''
  addressForm.detail = ''
  addressForm.region = []
  addressForm.isDefault = false
}

const handleAdd = () => {
  isEdit.value = false
  resetForm()
  dialogVisible.value = true
}

const handleEdit = (address) => {
  isEdit.value = true
  addressForm.id = address.id
  addressForm.name = address.name
  addressForm.phone = address.phone
  addressForm.province = address.province
  addressForm.city = address.city
  addressForm.district = address.district
  addressForm.detail = address.detail
  addressForm.region = [address.province, address.city, address.district]
  addressForm.isDefault = address.isDefault
  dialogVisible.value = true
}

const handleDelete = async (address) => {
  try {
    await ElMessageBox.confirm('确定要删除该地址吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    await api.deleteAddress(address.id)
    ElMessage.success('删除成功')
    fetchAddresses()
  } catch (e) {
    if (e !== 'cancel') {
      ElMessage.error(e.message || '删除失败')
    }
  }
}

const setDefault = async (address) => {
  try {
    await api.updateAddress(address.id, { isDefault: true })
    ElMessage.success('已设为默认地址')
    fetchAddresses()
  } catch (e) {
    ElMessage.error(e.message || '操作失败')
  }
}

const handleSubmit = async () => {
  if (!addressFormRef.value) return
  
  await addressFormRef.value.validate(async (valid) => {
    if (valid) {
      submitting.value = true
      try {
        if (addressForm.region.length === 3) {
          addressForm.province = addressForm.region[0]
          addressForm.city = addressForm.region[1]
          addressForm.district = addressForm.region[2]
        }
        
        const addressData = {
          name: addressForm.name,
          phone: addressForm.phone,
          province: addressForm.province,
          city: addressForm.city,
          district: addressForm.district,
          detail: addressForm.detail,
          isDefault: addressForm.isDefault,
          userId: userStore.userInfo.id
        }
        
        if (isEdit.value) {
          await api.updateAddress(addressForm.id, addressData)
          ElMessage.success('更新成功')
        } else {
          await api.createAddress(addressData)
          ElMessage.success('添加成功')
        }
        
        dialogVisible.value = false
        fetchAddresses()
      } catch (e) {
        ElMessage.error(e.message || '操作失败')
      } finally {
        submitting.value = false
      }
    }
  })
}

onMounted(() => {
  fetchAddresses()
})
</script>

<style lang="scss" scoped>
.addresses-page {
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
  
  .address-list {
    .address-card {
      margin-bottom: 20px;
      transition: all 0.3s;
      
      &.default-card {
        border-color: #409eff;
        
        :deep(.el-card__header) {
          background-color: #ecf5ff;
          border-bottom-color: #c6e2ff;
        }
      }
      
      .address-content {
        .address-header {
          display: flex;
          align-items: center;
          margin-bottom: 10px;
          
          .name {
            font-size: 16px;
            font-weight: 500;
            color: #303133;
          }
          
          .phone {
            margin-left: 15px;
            font-size: 14px;
            color: #606266;
          }
          
          .el-tag {
            margin-left: 10px;
          }
        }
        
        .address-detail {
          font-size: 14px;
          color: #606266;
          line-height: 1.6;
        }
      }
      
      .address-actions {
        display: flex;
        justify-content: flex-end;
        gap: 15px;
        margin-top: 15px;
        padding-top: 15px;
        border-top: 1px solid #ebeef5;
      }
    }
  }
}
</style>
