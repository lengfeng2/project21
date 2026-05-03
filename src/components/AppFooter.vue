<template>
  <el-footer class="app-footer">
    <div class="footer-container">
      <div class="footer-content">
        <div class="footer-section">
          <h3>关于我们</h3>
          <p>汽车二手交易平台是国内领先的二手车交易服务平台，致力于为用户提供安全、便捷、透明的二手车交易体验。</p>
        </div>
        <div class="footer-section">
          <h3>快速导航</h3>
          <ul>
            <li><router-link to="/products">商品列表</router-link></li>
            <li><router-link to="/publish">发布商品</router-link></li>
            <li><router-link to="/favorites">收藏夹</router-link></li>
            <li><router-link to="/orders">订单管理</router-link></li>
          </ul>
        </div>
        <div class="footer-section">
          <h3>帮助中心</h3>
          <ul>
            <li><a href="javascript:;">常见问题</a></li>
            <li><a href="javascript:;">交易指南</a></li>
            <li><a href="javascript:;">售后服务</a></li>
            <li><router-link to="/report">举报反馈</router-link></li>
          </ul>
        </div>
        <div class="footer-section">
          <h3>联系我们</h3>
          <ul>
            <li><el-icon><Phone /></el-icon> 客服热线：400-123-4567</li>
            <li><el-icon><Message /></el-icon> 邮箱：service@car-trading.com</li>
            <li><el-icon><Location /></el-icon> 工作时间：9:00-18:00</li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2024 汽车二手交易平台 版权所有 | 京ICP备12345678号</p>
      </div>
    </div>
  </el-footer>
</template>

<script setup>
</script>

<style lang="scss" scoped>
.app-footer {
  background-color: #303133;
  color: #fff;
  padding: 0;
  height: auto !important;
  
  .footer-container {
    width: 1200px;
    margin: 0 auto;
  }
  
  .footer-content {
    display: flex;
    justify-content: space-between;
    padding: 40px 0;
    
    .footer-section {
      flex: 1;
      
      h3 {
        font-size: 16px;
        margin-bottom: 20px;
        color: #fff;
      }
      
      p {
        color: #909399;
        line-height: 1.8;
        font-size: 14px;
      }
      
      ul {
        list-style: none;
        padding: 0;
        margin: 0;
        
        li {
          margin-bottom: 12px;
          font-size: 14px;
          
          a {
            color: #909399;
            text-decoration: none;
            
            &:hover {
              color: #409eff;
            }
          }
          
          .el-icon {
            margin-right: 8px;
          }
          
          color: #909399;
        }
      }
    }
  }
  
  .footer-bottom {
    border-top: 1px solid #4a4a4a;
    padding: 20px 0;
    text-align: center;
    
    p {
      margin: 0;
      color: #909399;
      font-size: 14px;
    }
  }
}
</style>
