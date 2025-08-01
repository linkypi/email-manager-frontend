<template>
  <div class="app-container">
    <!-- 头部 -->
    <header class="app-header">
      <div class="logo">
        <i class="fas fa-envelope"></i>
        <span>企业内部邮件管理系统</span>
      </div>
      <div class="header-right">
        <el-dropdown>
          <span class="el-dropdown-link">
            <el-avatar size="small" src="https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png"></el-avatar>
            <span style="margin-left:8px;">{{ user.name }}</span>
            <i class="el-icon-arrow-down el-icon--right"></i>
          </span>
          <el-dropdown-menu slot="dropdown">
            <el-dropdown-item><i class="fas fa-user"></i> 个人中心</el-dropdown-item>
            <el-dropdown-item><i class="fas fa-cog"></i> 系统设置</el-dropdown-item>
            <el-dropdown-item divided><i class="fas fa-sign-out-alt"></i> 退出登录</el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
      </div>
    </header>

    <!-- 主内容区 -->
    <div class="main-container">
      <!-- 侧边栏 -->
      <nav class="sidebar">
        <div class="menu-group">
          <div class="menu-title">个人邮件</div>
          <div 
            class="menu-item" 
            :class="{ active: $route.name === 'Inbox' }"
            @click="$router.push('/inbox')"
          >
            <i class="fas fa-inbox"></i>
            <span>收件箱</span>
            <span v-if="unreadCount > 0" class="count-badge badge-unread">{{ unreadCount }}</span>
          </div>
          <div 
            class="menu-item" 
            :class="{ active: $route.name === 'Outbox' }"
            @click="$router.push('/outbox')"
          >
            <i class="fas fa-paper-plane"></i>
            <span>发件箱</span>
          </div>
          <div 
            class="menu-item" 
            :class="{ active: $route.name === 'Starred' }"
            @click="$router.push('/starred')"
          >
            <i class="fas fa-star"></i>
            <span>星标邮件</span>
            <span v-if="starredCount > 0" class="count-badge">{{ starredCount }}</span>
          </div>
          <div 
            class="menu-item" 
            :class="{ active: $route.name === 'Trash' }"
            @click="$router.push('/trash')"
          >
            <i class="fas fa-trash-alt"></i>
            <span>已删除</span>
          </div>
        </div>

        <div class="menu-group">
          <div class="menu-title">邮件管理</div>
          <div 
            class="menu-item" 
            :class="{ active: $route.name === 'Recipients' }"
            @click="$router.push('/recipients')"
          >
            <i class="fas fa-users"></i>
            <span>收件人管理</span>
          </div>
          <div 
            class="menu-item" 
            :class="{ active: $route.name === 'Groups' }"
            @click="$router.push('/groups')"
          >
            <i class="fas fa-folder"></i>
            <span>群组管理</span>
          </div>
          <div 
            class="menu-item" 
            :class="{ active: $route.name === 'Templates' }"
            @click="$router.push('/templates')"
          >
            <i class="fas fa-file-medical"></i>
            <span>邮件模板</span>
          </div>
        </div>

        <div class="menu-group">
          <div class="menu-title">批量操作</div>
          <div 
            class="menu-item" 
            :class="{ active: $route.name === 'Import' }"
            @click="$router.push('/import')"
          >
            <i class="fas fa-upload"></i>
            <span>导入收件人</span>
          </div>
          <div 
            class="menu-item" 
            :class="{ active: $route.name === 'BatchSending' }"
            @click="$router.push('/batch-sending')"
          >
            <i class="fas fa-share-square"></i>
            <span>邮件批量发送</span>
          </div>
        </div>

        <div class="menu-group">
          <div class="menu-title">系统管理</div>
          <div 
            class="menu-item" 
            :class="{ active: $route.name === 'Accounts' }"
            @click="$router.push('/accounts')"
          >
            <i class="fas fa-at"></i>
            <span>邮箱账号管理</span>
          </div>
          <div 
            class="menu-item" 
            :class="{ active: $route.name === 'Statistics' }"
            @click="$router.push('/statistics')"
          >
            <i class="fas fa-chart-bar"></i>
            <span>数据统计</span>
          </div>
          <div 
            class="menu-item" 
            :class="{ active: $route.name === 'Permissions' }"
            @click="$router.push('/permissions')"
          >
            <i class="fas fa-user-shield"></i>
            <span>账号权限管理</span>
          </div>
          <div 
            class="menu-item" 
            :class="{ active: $route.name === 'Logs' }"
            @click="$router.push('/logs')"
          >
            <i class="fas fa-history"></i>
            <span>系统日志</span>
          </div>
        </div>
      </nav>

      <!-- 内容区域 -->
      <main class="content-area">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script>
import { mapState, mapGetters } from 'vuex'

export default {
  name: 'Layout',
  computed: {
    ...mapState(['user']),
    ...mapGetters(['mailStats']),
    unreadCount() {
      return this.mailStats.unread
    },
    starredCount() {
      return this.mailStats.starred
    }
  },
  mounted() {
    // 初始化数据
    this.$store.dispatch('loadRecipients')
    this.$store.dispatch('loadGroups')
    this.$store.dispatch('loadTemplates')
  }
}
</script>

<style scoped>
.el-dropdown-link {
  display: flex;
  align-items: center;
  cursor: pointer;
  color: white;
}

.el-dropdown-link:hover {
  opacity: 0.8;
}
</style> 