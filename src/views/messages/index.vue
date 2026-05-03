<template>
  <div class="messages-page">
    <AppHeader />
    
    <div class="main-content">
      <div class="container">
        <el-card shadow="hover" class="messages-card">
          <template #header>
            <span class="card-title">消息中心</span>
          </template>
          
          <div class="messages-container">
            <div class="contacts-panel">
              <div class="panel-header">
                <span class="panel-title">联系人</span>
              </div>
              <div class="contacts-list" v-loading="loading">
                <div
                  v-for="contact in contacts"
                  :key="contact.contactId"
                  class="contact-item"
                  :class="{ active: selectedContact?.contactId === contact.contactId }"
                  @click="selectContact(contact)"
                >
                  <div class="contact-avatar">
                    <el-avatar :size="50" :src="contact.contactAvatar">
                      <el-icon><User /></el-icon>
                    </el-avatar>
                    <el-badge
                      :value="contact.unreadCount"
                      :hidden="contact.unreadCount === 0"
                      class="unread-badge"
                    />
                  </div>
                  <div class="contact-info">
                    <div class="contact-header">
                      <span class="contact-name">{{ contact.contactName }}</span>
                      <span class="contact-time">{{ formatTime(contact.lastTime) }}</span>
                    </div>
                    <p class="contact-message">{{ contact.lastMessage }}</p>
                  </div>
                </div>
                
                <el-empty
                  v-if="!loading && contacts.length === 0"
                  description="暂无消息"
                  :image-size="80"
                />
              </div>
            </div>
            
            <div class="chat-panel">
              <div class="panel-header" v-if="selectedContact">
                <span class="panel-title">{{ selectedContact.contactName }}</span>
              </div>
              <div class="panel-header-empty" v-else>
                <span>请选择联系人开始聊天</span>
              </div>
              
              <div class="chat-content" ref="chatContentRef" v-if="selectedContact">
                <div
                  v-for="(msg, index) in messageList"
                  :key="msg.id"
                  class="message-item"
                  :class="{ 'self-message': msg.senderId === currentUserId }"
                >
                  <el-avatar
                    :size="40"
                    :src="msg.senderId === currentUserId ? currentUserAvatar : msg.senderAvatar"
                    class="message-avatar"
                  >
                    <el-icon><User /></el-icon>
                  </el-avatar>
                  <div class="message-bubble">
                    <p class="message-text">{{ msg.content }}</p>
                    <span class="message-time">{{ formatTime(msg.createdAt) }}</span>
                  </div>
                </div>
              </div>
              
              <div class="chat-input" v-if="selectedContact">
                <el-input
                  v-model="inputMessage"
                  type="textarea"
                  :rows="3"
                  placeholder="输入消息..."
                  @keyup.enter.ctrl="sendMessage"
                />
                <div class="input-actions">
                  <span class="tips">按 Ctrl + Enter 发送</span>
                  <el-button type="primary" @click="sendMessage">发送</el-button>
                </div>
              </div>
            </div>
          </div>
        </el-card>
      </div>
    </div>
    
    <AppFooter />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { api } from '@/api'
import { ElMessage } from 'element-plus'
import dayjs from 'dayjs'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'

const route = useRoute()
const userStore = useUserStore()

const loading = ref(false)
const contacts = ref([])
const selectedContact = ref(null)
const messageList = ref([])
const inputMessage = ref('')
const chatContentRef = ref(null)

const currentUserId = computed(() => userStore.userInfo?.id || 0)
const currentUserAvatar = computed(() => userStore.userInfo?.avatar || '')

const formatTime = (timestamp) => {
  if (!timestamp) return ''
  const now = dayjs()
  const msgTime = dayjs(timestamp)
  if (now.isSame(msgTime, 'day')) {
    return msgTime.format('HH:mm')
  }
  return msgTime.format('MM-DD HH:mm')
}

const scrollToBottom = () => {
  nextTick(() => {
    if (chatContentRef.value) {
      chatContentRef.value.scrollTop = chatContentRef.value.scrollHeight
    }
  })
}

const fetchContacts = async () => {
  if (!userStore.isLoggedIn) return
  
  loading.value = true
  try {
    const res = await api.getMessageContacts(userStore.userInfo.id)
    contacts.value = res.data
  } catch (e) {
    ElMessage.error(e.message || '获取联系人失败')
  } finally {
    loading.value = false
  }
}

const selectContact = async (contact) => {
  selectedContact.value = contact
  
  if (!userStore.isLoggedIn) return
  
  try {
    const res = await api.getMessages(userStore.userInfo.id, contact.contactId)
    messageList.value = res.data
    scrollToBottom()
  } catch (e) {
    ElMessage.error(e.message || '获取消息失败')
  }
}

const sendMessage = async () => {
  if (!inputMessage.value.trim()) {
    ElMessage.warning('请输入消息内容')
    return
  }
  
  if (!selectedContact.value || !userStore.isLoggedIn) return
  
  try {
    await api.sendMessage({
      senderId: userStore.userInfo.id,
      senderName: userStore.userInfo.nickname,
      senderAvatar: userStore.userInfo.avatar,
      receiverId: selectedContact.value.contactId,
      receiverName: selectedContact.value.contactName,
      receiverAvatar: selectedContact.value.contactAvatar,
      content: inputMessage.value.trim()
    })
    
    inputMessage.value = ''
    fetchContacts()
    selectContact(selectedContact.value)
  } catch (e) {
    ElMessage.error(e.message || '发送失败')
  }
}

const autoSelectContact = async () => {
  if (!route.query.contactId) return
  
  await fetchContacts()
  
  const contactId = parseInt(route.query.contactId)
  const contact = contacts.value.find(c => c.contactId === contactId)
  
  if (contact) {
    selectContact(contact)
  }
}

watch(() => route.query, () => {
  if (route.query.contactId) {
    autoSelectContact()
  }
}, { immediate: false })

onMounted(() => {
  autoSelectContact()
})
</script>

<style lang="scss" scoped>
.messages-page {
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
  
  .messages-card {
    .card-title {
      font-size: 18px;
      font-weight: 500;
      color: #303133;
    }
  }
  
  .messages-container {
    display: flex;
    height: 600px;
    
    .contacts-panel {
      width: 320px;
      border-right: 1px solid #ebeef5;
      display: flex;
      flex-direction: column;
      
      .panel-header {
        padding: 15px 20px;
        border-bottom: 1px solid #ebeef5;
        
        .panel-title {
          font-size: 16px;
          font-weight: 500;
          color: #303133;
        }
      }
      
      .contacts-list {
        flex: 1;
        overflow-y: auto;
        
        .contact-item {
          display: flex;
          padding: 15px 20px;
          cursor: pointer;
          transition: background-color 0.3s;
          
          &:hover {
            background-color: #f5f7fa;
          }
          
          &.active {
            background-color: #ecf5ff;
          }
          
          .contact-avatar {
            position: relative;
            flex-shrink: 0;
            
            .unread-badge {
              position: absolute;
              top: -5px;
              right: -5px;
            }
          }
          
          .contact-info {
            margin-left: 12px;
            flex: 1;
            min-width: 0;
            
            .contact-header {
              display: flex;
              justify-content: space-between;
              align-items: center;
              margin-bottom: 5px;
              
              .contact-name {
                font-size: 15px;
                font-weight: 500;
                color: #303133;
              }
              
              .contact-time {
                font-size: 12px;
                color: #909399;
              }
            }
            
            .contact-message {
              margin: 0;
              font-size: 13px;
              color: #909399;
              white-space: nowrap;
              overflow: hidden;
              text-overflow: ellipsis;
            }
          }
        }
      }
    }
    
    .chat-panel {
      flex: 1;
      display: flex;
      flex-direction: column;
      
      .panel-header {
        padding: 15px 20px;
        border-bottom: 1px solid #ebeef5;
        
        .panel-title {
          font-size: 16px;
          font-weight: 500;
          color: #303133;
        }
      }
      
      .panel-header-empty {
        padding: 15px 20px;
        border-bottom: 1px solid #ebeef5;
        text-align: center;
        color: #909399;
      }
      
      .chat-content {
        flex: 1;
        padding: 20px;
        overflow-y: auto;
        background-color: #f5f7fa;
        
        .message-item {
          display: flex;
          margin-bottom: 20px;
          
          &.self-message {
            flex-direction: row-reverse;
            
            .message-bubble {
              background-color: #409eff;
              color: #fff;
              
              .message-time {
                color: rgba(255, 255, 255, 0.7);
              }
            }
          }
          
          .message-avatar {
            flex-shrink: 0;
          }
          
          .message-bubble {
            max-width: 60%;
            margin: 0 12px;
            padding: 12px 16px;
            background-color: #fff;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
            
            .message-text {
              margin: 0;
              font-size: 14px;
              line-height: 1.6;
              word-break: break-word;
            }
            
            .message-time {
              display: block;
              margin-top: 8px;
              font-size: 12px;
              color: #909399;
            }
          }
        }
      }
      
      .chat-input {
        padding: 15px 20px;
        border-top: 1px solid #ebeef5;
        background-color: #fff;
        
        .input-actions {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 10px;
          
          .tips {
            font-size: 12px;
            color: #909399;
          }
        }
      }
    }
  }
}
</style>
