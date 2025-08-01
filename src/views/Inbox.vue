<template>
  <div class="inbox">
    <div class="page-header">
      <h1 class="page-title">
        <i class="fas fa-inbox"></i>
        收件箱
      </h1>
    </div>

    <!-- 邮件工具栏 -->
    <div class="mail-toolbar">
      <el-checkbox v-model="selectAll" @change="handleSelectAll">全选</el-checkbox>

      <el-button size="small" @click="refreshMails">
        <i class="fas fa-redo"></i> 刷新
      </el-button>

      <el-button size="small" @click="markAsRead">
        <i class="fas fa-envelope-open"></i> 标记为已读
      </el-button>

      <el-button size="small" @click="archiveMails">
        <i class="fas fa-archive"></i> 归档
      </el-button>

      <el-button size="small" @click="markAsSpam">
        <i class="fas fa-ban"></i> 标记为垃圾邮件
      </el-button>

      <el-button size="small" type="danger" @click="deleteMails">
        <i class="fas fa-trash"></i> 删除
      </el-button>

      <div class="search-box">
        <el-input
          v-model="searchTerm"
          placeholder="搜索邮件..."
          prefix-icon="fas fa-search"
          size="small"
          @input="handleSearch"
        ></el-input>
      </div>

      <el-button size="small" @click="showFilter">
        <i class="fas fa-filter"></i> 筛选
      </el-button>
    </div>

    <!-- 邮件视图区域 -->
    <div class="mail-view">
      <!-- 邮件列表 -->
      <div class="mail-list">
        <div class="list-header">
          <div>今日邮件 ({{ filteredMails.length }})</div>
          <div>{{ currentPage }}-{{ Math.min(currentPage + 19, filteredMails.length) }}封，共{{ filteredMails.length }}封</div>
        </div>

        <div class="mail-list-content">
          <div
            v-for="mail in paginatedMails"
            :key="mail.id"
            class="mail-item"
            :class="{ 
              unread: mail.unread, 
              selected: selectedMails.includes(mail.id) 
            }"
            @click="selectMail(mail)"
          >
            <div class="item-checkbox">
              <el-checkbox 
                :value="selectedMails.includes(mail.id)"
                @change="(val) => handleMailSelect(mail.id, val)"
              ></el-checkbox>
            </div>
            
            <div 
              class="item-star"
              :class="{ starred: mail.starred }"
              @click.stop="toggleStar(mail.id)"
            >
              <i :class="mail.starred ? 'fas fa-star' : 'far fa-star'"></i>
            </div>
            
            <div 
              class="item-important"
              :class="{ high: mail.important }"
              @click.stop="toggleImportant(mail.id)"
            >
              <i :class="mail.important ? 'fas fa-bookmark' : 'far fa-bookmark'"></i>
            </div>
            
            <div class="mail-content">
              <div class="mail-from">
                {{ mail.from }}
                <span v-if="mail.unread" class="mail-unread"></span>
              </div>
              <div class="mail-subject">{{ mail.subject }}</div>
              <div class="mail-excerpt">{{ mail.excerpt }}</div>
            </div>
            
            <div class="mail-time">{{ mail.time }}</div>
          </div>
        </div>

        <div class="pagination">
          <div class="pagination-info">第{{ currentPage }}到第{{ Math.min(currentPage + 19, filteredMails.length) }}封</div>
          <div class="pagination-controls">
            <el-button 
              size="mini" 
              :disabled="currentPage <= 1"
              @click="changePage(currentPage - 1)"
            >
              <i class="fas fa-angle-left"></i>
            </el-button>
            <el-button 
              v-for="page in visiblePages" 
              :key="page"
              size="mini"
              :type="page === currentPage ? 'primary' : ''"
              @click="changePage(page)"
            >
              {{ page }}
            </el-button>
            <el-button 
              size="mini" 
              :disabled="currentPage >= totalPages"
              @click="changePage(currentPage + 1)"
            >
              <i class="fas fa-angle-right"></i>
            </el-button>
          </div>
          <div>每页20封邮件</div>
        </div>
      </div>

      <!-- 邮件预览 -->
      <div class="mail-preview">
        <div v-if="currentMail" class="mail-preview-header">
          <div>
            <strong>{{ currentMail.from }}</strong>
            <span style="color: var(--text-light);">&lt;{{ currentMail.email }}&gt;</span>
          </div>
          <div class="mail-preview-header">
            <span>{{ currentMail.time }}</span>
          </div>
          <div class="action-buttons">
            <el-button size="small" icon="fas fa-reply"></el-button>
            <el-button size="small" icon="fas fa-share"></el-button>
            <el-button size="small" icon="fas fa-trash"></el-button>
          </div>
        </div>
        <div v-else class="mail-preview-header">
          <span>请选择邮件查看详情</span>
        </div>

        <div class="mail-preview-body">
          <div v-if="currentMail" v-html="currentMail.body"></div>
          <div v-else class="empty-preview">
            <i class="fas fa-envelope-open"></i>
            <p>从左侧列表中选择一封邮件进行查看</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState, mapGetters, mapActions } from 'vuex'

export default {
  name: 'Inbox',
  data() {
    return {
      searchTerm: '',
      selectedMails: [],
      selectAll: false,
      currentPage: 1,
      pageSize: 20
    }
  },
  computed: {
    ...mapState(['mails']),
    ...mapGetters(['unreadMails']),
    
    filteredMails() {
      if (!this.searchTerm) {
        return this.mails
      }
      
      const term = this.searchTerm.toLowerCase()
      return this.mails.filter(mail =>
        mail.from.toLowerCase().includes(term) ||
        mail.subject.toLowerCase().includes(term) ||
        mail.excerpt.toLowerCase().includes(term)
      )
    },
    
    paginatedMails() {
      const start = (this.currentPage - 1) * this.pageSize
      const end = start + this.pageSize
      return this.filteredMails.slice(start, end)
    },
    
    totalPages() {
      return Math.ceil(this.filteredMails.length / this.pageSize)
    },
    
    visiblePages() {
      const pages = []
      const start = Math.max(1, this.currentPage - 2)
      const end = Math.min(this.totalPages, this.currentPage + 2)
      
      for (let i = start; i <= end; i++) {
        pages.push(i)
      }
      
      return pages
    },
    
    currentMail() {
      return this.$store.state.currentMail
    }
  },
  
  methods: {
    ...mapActions(['selectMail', 'toggleStar', 'toggleImportant']),
    
    handleSearch() {
      this.currentPage = 1
    },
    
    handleSelectAll(val) {
      if (val) {
        this.selectedMails = this.paginatedMails.map(mail => mail.id)
      } else {
        this.selectedMails = []
      }
    },
    
    handleMailSelect(mailId, selected) {
      if (selected) {
        this.selectedMails.push(mailId)
      } else {
        const index = this.selectedMails.indexOf(mailId)
        if (index > -1) {
          this.selectedMails.splice(index, 1)
        }
      }
    },
    
    refreshMails() {
      this.$message.success('邮件已刷新')
    },
    
    markAsRead() {
      if (this.selectedMails.length === 0) {
        this.$message.warning('请先选择邮件')
        return
      }
      
      this.selectedMails.forEach(mailId => {
        this.$store.dispatch('markAsRead', mailId)
      })
      
      this.$message.success('已标记为已读')
      this.selectedMails = []
    },
    
    archiveMails() {
      if (this.selectedMails.length === 0) {
        this.$message.warning('请先选择邮件')
        return
      }
      
      this.$message.success('邮件已归档')
      this.selectedMails = []
    },
    
    markAsSpam() {
      if (this.selectedMails.length === 0) {
        this.$message.warning('请先选择邮件')
        return
      }
      
      this.$message.success('已标记为垃圾邮件')
      this.selectedMails = []
    },
    
    deleteMails() {
      if (this.selectedMails.length === 0) {
        this.$message.warning('请先选择邮件')
        return
      }
      
      this.$confirm('确定要删除选中的邮件吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$message.success('邮件已删除')
        this.selectedMails = []
      })
    },
    
    showFilter() {
      this.$message.info('筛选功能开发中')
    },
    
    changePage(page) {
      this.currentPage = page
    }
  },
  
  watch: {
    filteredMails() {
      this.currentPage = 1
    }
  }
}
</script>

<style scoped>
.inbox {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.page-header {
  padding: 20px;
  background: white;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}

/* 邮件工具栏 */
.mail-toolbar {
  padding: 12px 20px;
  background: white;
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  gap: 10px;
}

.search-box {
  flex-grow: 1;
  max-width: 350px;
  margin: 0 15px;
}

/* 邮件视图区域 */
.mail-view {
  display: flex;
  flex: 1;
  overflow: hidden;
  padding: 0 20px 20px;
}

.mail-list {
  flex: 1;
  background: white;
  border-radius: 6px;
  box-shadow: var(--card-shadow);
  margin-right: 20px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--border);
}

.mail-preview {
  width: 45%;
  background: white;
  border-radius: 6px;
  box-shadow: var(--card-shadow);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--border);
}

.mail-item {
  padding: 15px;
  border-bottom: 1px solid var(--border);
  display: flex;
  cursor: pointer;
  transition: all 0.2s;
}

.mail-item:hover {
  background: #f5f9ff;
}

.mail-item.selected {
  background: #e8f4ff;
}

.mail-item.unread {
  background: var(--unread-bg);
  font-weight: bold;
}

.item-checkbox {
  margin-right: 12px;
}

.item-star {
  color: #ddd;
  margin-right: 12px;
  font-size: 16px;
  transition: all 0.2s;
  cursor: pointer;
}

.item-star.starred {
  color: #FFB800;
}

.item-important {
  color: #ddd;
  margin-right: 12px;
  transition: all 0.2s;
  cursor: pointer;
}

.item-important.high {
  color: var(--danger);
}

.mail-content {
  flex: 1;
  min-width: 0;
  margin-right: 15px;
}

.mail-from {
  font-size: 15px;
  margin-bottom: 5px;
  display: flex;
  align-items: center;
}

.mail-subject {
  font-size: 14px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: 5px;
}

.mail-excerpt {
  font-size: 13px;
  color: var(--text-light);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.mail-time {
  font-size: 12px;
  color: var(--text-light);
  white-space: nowrap;
  margin-left: 15px;
}

.mail-unread {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--primary);
  margin-left: 8px;
  vertical-align: middle;
}

.mail-preview-header {
  padding: 15px 20px;
  border-bottom: 1px solid var(--border);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.mail-preview-body {
  padding: 20px;
  flex: 1;
  overflow-y: auto;
  line-height: 1.7;
}

.empty-preview {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: var(--text-light);
  text-align: center;
}

.empty-preview i {
  font-size: 60px;
  margin-bottom: 20px;
  color: #e0e0e0;
}

.list-header {
  padding: 12px 15px;
  border-bottom: 1px solid var(--border);
  display: flex;
  justify-content: space-between;
  background: #f5f7fa;
  font-size: 13px;
  color: var(--text-light);
}

.mail-list-content {
  flex: 1;
  overflow-y: auto;
}

.pagination {
  display: flex;
  justify-content: space-between;
  padding: 12px;
  border-top: 1px solid var(--border);
  font-size: 13px;
  color: var(--text-light);
  align-items: center;
}

.pagination-controls {
  display: flex;
  gap: 8px;
}

.action-buttons {
  display: flex;
  gap: 10px;
}

/* 响应式设计 */
@media (max-width: 1200px) {
  .mail-preview {
    width: 50%;
  }
}

@media (max-width: 980px) {
  .mail-view {
    flex-direction: column;
  }

  .mail-list, .mail-preview {
    width: 100%;
    margin-right: 0;
    margin-bottom: 20px;
    flex: none;
  }

  .mail-list {
    height: 50vh;
  }

  .mail-preview {
    height: 50vh;
  }
}
</style> 