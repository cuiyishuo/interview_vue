<!--
 * 登录页面组件
 * 使用Element UI构建的现代化登录界面
 * 具有完全响应式设计和流畅的用户体验
-->
<template>
  <div class="login-wrapper">
    <!-- 背景装饰 -->
    <div class="background-decoration"></div>
    
    <!-- 登录容器 -->
    <div class="login-container">
      <el-card class="login-card" shadow="always">
        <!-- 登录标题 -->
        <div class="login-header">
          <h1 class="login-title">欢迎回来</h1>
          <p class="login-subtitle">请登录您的账户</p>
        </div>

        <!-- 登录表单 -->
        <el-form
          ref="loginFormRef"
          :model="formData"
          :rules="formRules"
          class="login-form"
          size="large"
          status-icon
          @submit.prevent="handleLogin"
        >
          <!-- 用户名输入 -->
          <el-form-item prop="username" class="form-item">
            <el-input
              v-model="formData.username"
              placeholder="请输入用户名"
              prefix-icon="el-icon-user"
              clearable
              autocomplete="username"
              :disabled="isLoading"
              @keyup.enter="handleLogin"
            >
              <template #prefix>
                <el-icon><User /></el-icon>
              </template>
            </el-input>
          </el-form-item>

          <!-- 密码输入 -->
          <el-form-item prop="password" class="form-item">
            <el-input
              v-model="formData.password"
              type="password"
              placeholder="请输入密码"
              show-password
              autocomplete="current-password"
              :disabled="isLoading"
              @keyup.enter="handleLogin"
            >
              <template #prefix>
                <el-icon><Lock /></el-icon>
              </template>
            </el-input>
          </el-form-item>

          <!-- 记住我选项 -->
          <el-form-item class="remember-item">
            <el-checkbox 
              v-model="formData.rememberMe" 
              :disabled="isLoading"
              class="remember-checkbox"
            >
              记住我
            </el-checkbox>
          </el-form-item>

          <!-- 登录按钮 -->
          <el-form-item class="login-button-item">
            <el-button
              type="primary"
              class="login-button"
              :loading="isLoading"
              :disabled="isLoading"
              @click="handleLogin"
              size="large"
            >
              {{ isLoading ? '登录中...' : '登录' }}
            </el-button>
          </el-form-item>
        </el-form>

        <!-- 注册链接 -->
        <div class="register-section">
          <span class="register-text">还没有账号？</span>
          <el-link 
            type="primary" 
            :underline="false" 
            class="register-link"
            @click="handleRegister"
          >
            立即注册
          </el-link>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { User, Lock } from '@element-plus/icons-vue'

// 表单引用
const loginFormRef = ref(null)

// 表单数据
const formData = reactive({
  username: '',
  password: '',
  rememberMe: false
})

// 加载状态
const isLoading = ref(false)

// 表单验证规则
const formRules = reactive({
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '用户名长度在 3 到 20 个字符', trigger: 'blur' },
    { pattern: /^[a-zA-Z0-9_\u4e00-\u9fa5]+$/, message: '用户名只能包含字母、数字、下划线和中文', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度在 6 到 20 个字符', trigger: 'blur' },
    { pattern: /^(?=.*[a-zA-Z])(?=.*\d).+$/, message: '密码必须包含字母和数字', trigger: 'blur' }
  ]
})

/**
 * 处理登录提交
 */
const handleLogin = async () => {
  if (!loginFormRef.value) return

  try {
    // 表单验证
    const isValid = await loginFormRef.value.validate()
    if (!isValid) return

    // 设置加载状态
    isLoading.value = true

    // 模拟登录请求
    await simulateLoginRequest()

    // 登录成功处理
    ElMessage.success({
      message: `登录成功！欢迎，${formData.username}！`,
      duration: 3000,
      showClose: true
    })

    console.log('登录成功', {
      username: formData.username,
      rememberMe: formData.rememberMe,
      timestamp: new Date().toISOString()
    })

    // 实际项目中的处理：
    // 1. 调用登录API
    // 2. 存储JWT token
    // 3. 更新用户状态
    // 4. 重定向到主页
    // 5. 如果记住我，保存到localStorage

  } catch (error) {
    console.error('登录失败', error)
    
    ElMessage.error({
      message: error.message || '登录失败，请检查用户名和密码',
      duration: 4000,
      showClose: true
    })
  } finally {
    isLoading.value = false
  }
}

/**
 * 模拟登录请求
 */
const simulateLoginRequest = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // 模拟不同的登录结果
      const random = Math.random()
      if (random > 0.2) {
        resolve({ success: true })
      } else {
        reject(new Error('用户名或密码错误'))
      }
    }, 1500)
  })
}

/**
 * 处理注册跳转
 */
const handleRegister = () => {
  ElMessage.info('跳转到注册页面')
  // 实际项目中：
  // this.$router.push('/register')
  console.log('跳转到注册页面')
}
</script>

<style scoped>
/* 让当前登录页铺满视口，覆盖模板里 #app 的全局内边距与宽度限制，避免四周出现白边 */
:global(html, body, #app) {
  height: 100%;
}

:global(#app) {
  max-width: none;
  margin: 0;
  padding: 0;
  text-align: initial;
}

/* 基础样式重置 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* 登录页面包装器 */
.login-wrapper {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
  position: relative;
  overflow: hidden;
}

/* 背景装饰 */
.background-decoration {
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background-image: 
    radial-gradient(circle at 25% 25%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 75% 75%, rgba(255, 255, 255, 0.05) 0%, transparent 50%);
  animation: backgroundFloat 20s ease-in-out infinite;
  pointer-events: none;
}

@keyframes backgroundFloat {
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  33% { transform: translate(-2%, -2%) rotate(120deg); }
  66% { transform: translate(2%, -1%) rotate(240deg); }
}

/* 登录容器 */
.login-container {
  width: 100%;
  max-width: 420px;
  animation: slideUp 0.6s ease-out;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 登录卡片 */
.login-card {
  border-radius: 20px;
  overflow: hidden;
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

:deep(.el-card__body) {
  padding: 40px;
  background: rgba(255, 255, 255, 0.95);
}

/* 登录标题区域 */
.login-header {
  text-align: center;
  margin-bottom: 35px;
}

.login-title {
  font-size: 28px;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 8px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  color: #2d3748; /* 添加备用颜色 */
}

.login-subtitle {
  color: #718096;
  font-size: 16px;
  font-weight: 400;
}

/* 登录表单 */
.login-form {
  width: 100%;
}

.form-item {
  margin-bottom: 24px;
}

/* Element UI 输入框自定义样式 */
:deep(.el-input__wrapper) {
  border-radius: 12px;
  box-shadow: 0 0 0 1px #e2e8f0 inset;
  transition: all 0.3s ease;
  padding: 12px 16px;
}

:deep(.el-input__wrapper:hover) {
  box-shadow: 0 0 0 1px #cbd5e0 inset;
}

:deep(.el-input__wrapper.is-focus) {
  box-shadow: 0 0 0 1px #667eea inset, 0 0 0 3px rgba(102, 126, 234, 0.1);
}

:deep(.el-input__inner) {
  font-size: 16px;
  color: #2d3748;
}

:deep(.el-input__inner::placeholder) {
  color: #a0aec0;
}

/* 记住我选项 */
.remember-item {
  margin-bottom: 30px;
}

.remember-checkbox {
  width: 100%;
}

:deep(.el-checkbox__label) {
  font-size: 14px;
  color: #4a5568;
  font-weight: 500;
}

:deep(.el-checkbox__input.is-checked .el-checkbox__inner) {
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-color: #667eea;
}

/* 登录按钮 */
.login-button-item {
  margin-bottom: 0;
}

.login-button {
  width: 100%;
  height: 50px;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0.5px;
  border-radius: 12px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  transition: all 0.3s ease;
}

:deep(.login-button:hover) {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(102, 126, 234, 0.3);
}

:deep(.login-button:active) {
  transform: translateY(0);
}

:deep(.login-button.is-loading) {
  transform: none;
}

/* 注册区域 */
.register-section {
  text-align: center;
  margin-top: 30px;
  padding-top: 20px;
  border-top: 1px solid #e2e8f0;
}

.register-text {
  color: #718096;
  font-size: 14px;
  margin-right: 4px;
}

.register-link {
  font-weight: 600;
  font-size: 14px;
}

:deep(.register-link:hover) {
  color: #764ba2;
}

/* 表单验证错误样式 */
:deep(.el-form-item.is-error .el-input__wrapper) {
  box-shadow: 0 0 0 1px #f56565 inset;
}

:deep(.el-form-item__error) {
  font-size: 13px;
  color: #e53e3e;
  margin-top: 6px;
}

/* 响应式设计 */
@media (max-width: 480px) {
  .login-wrapper {
    padding: 15px;
  }

  :deep(.el-card__body) {
    padding: 30px 25px;
  }

  .login-title {
    font-size: 24px;
  }

  .login-subtitle {
    font-size: 14px;
  }

  .form-item {
    margin-bottom: 20px;
  }

  :deep(.el-input__wrapper) {
    padding: 10px 14px;
  }

  .login-button {
    height: 46px;
    font-size: 15px;
  }
}

@media (max-width: 320px) {
  :deep(.el-card__body) {
    padding: 25px 20px;
  }

  .login-header {
    margin-bottom: 25px;
  }
}

/* 横屏小屏幕优化 */
@media (max-height: 600px) and (orientation: landscape) {
  .login-wrapper {
    padding: 10px;
  }
  
  :deep(.el-card__body) {
    padding: 25px 30px;
  }
  
  .login-header {
    margin-bottom: 20px;
  }
  
  .form-item {
    margin-bottom: 16px;
  }

  .remember-item {
    margin-bottom: 20px;
  }
}

/* 高对比度模式支持 */
@media (prefers-contrast: high) {
  .login-card {
    border: 2px solid #000;
  }
  
  :deep(.el-card__body) {
    background: white;
  }
  
  .login-button {
    background: #000 !important;
  }
}

/* 减少动画偏好支持 */
@media (prefers-reduced-motion: reduce) {
  .background-decoration {
    animation: none;
  }
  
  .login-container {
    animation: none;
  }
  
  :deep(.login-button:hover) {
    transform: none;
  }
}

/* 深色模式支持 */
@media (prefers-color-scheme: dark) {
  :deep(.el-card__body) {
    background: rgba(45, 55, 72, 0.95);
    color: #e2e8f0;
  }
  
  .login-title {
    color: #e2e8f0;
  }
  
  .login-subtitle {
    color: #a0aec0;
  }
  
  :deep(.el-input__wrapper) {
    background-color: rgba(255, 255, 255, 0.1);
    box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.2) inset;
  }
  
  :deep(.el-input__inner) {
    color: #e2e8f0;
    background: transparent;
  }
}
</style>