<template>
  <div class="batch-sending">
    <div class="page-header">
      <div>
        <h1 class="page-title">
          <i class="fas fa-share-square"></i>
          邮件批量发送
        </h1>
      </div>
      <div>
        <el-button @click="refresh">
          <i class="fas fa-sync-alt"></i>
          刷新
        </el-button>
      </div>
    </div>

    <!-- 顶部统计信息 -->
    <div class="stats-panel">
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-title">预设模板</div>
          <div class="stat-value">{{ templates.length }}</div>
        </div>
        <div class="stat-card">
          <div class="stat-title">发件邮箱</div>
          <div class="stat-value">{{ emailAccounts.length }}</div>
        </div>
        <div class="stat-card">
          <div class="stat-title">联系人总数</div>
          <div class="stat-value">1,245</div>
        </div>
        <div class="stat-card">
          <div class="stat-title">平均回复率</div>
          <div class="stat-value">64.8%</div>
        </div>
      </div>
    </div>

    <div class="flex-section">
      <div class="form-area">
        <!-- 选择模板 -->
        <div class="card">
          <div class="card-header">
            <i class="fas fa-file-alt"></i> 选择邮件模板
          </div>
          <div class="card-body">
            <div class="form-group">
              <label class="form-label">选择使用模板：</label>
              <el-select v-model="selectedTemplate" placeholder="-- 选择模板 --" style="width: 100%">
                <el-option
                  v-for="template in templates"
                  :key="template.id"
                  :label="template.name"
                  :value="template.id"
                >
                  <span style="float: left">{{ template.name }}</span>
                  <span style="float: right; color: #8492a6; font-size: 13px">
                    使用{{ template.usage }}次
                  </span>
                </el-option>
              </el-select>
            </div>
            <div class="form-group" v-if="selectedTemplate">
              <label class="form-label">模板使用统计：</label>
              <div class="info-box">
                <p style="color: var(--text-light); font-size: 13px;">
                  <span style="margin-right: 15px;">使用次数: <strong>{{ getTemplateUsage() }}</strong></span>
                  <span>最近使用: <strong>{{ getTemplateLastUsed() }}</strong></span>
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- 发件邮箱设置 -->
        <div class="card">
          <div class="card-header">
            <i class="fas fa-at"></i> 发件邮箱配置
            <el-button size="small" @click="addEmailAccount">
              <i class="fas fa-plus"></i> 添加邮箱
            </el-button>
          </div>
          <div class="card-body">
            <el-table :data="emailAccounts" style="width: 100%">
              <el-table-column prop="email" label="邮箱账号" width="30%"></el-table-column>
              <el-table-column prop="name" label="账号名称" width="25%"></el-table-column>
              <el-table-column label="发送上限" width="25%">
                <template slot-scope="scope">
                  <el-input-number 
                    v-model="scope.row.limit" 
                    :min="50" 
                    size="small"
                    @change="updateEmailLimit(scope.row.id, scope.row.limit)"
                  ></el-input-number>
                </template>
              </el-table-column>
              <el-table-column label="操作" width="20%">
                <template slot-scope="scope">
                  <el-button size="mini" icon="fas fa-arrow-up"></el-button>
                  <el-button size="mini" icon="fas fa-arrow-down"></el-button>
                  <el-button size="mini" type="danger" icon="fas fa-trash"></el-button>
                </template>
              </el-table-column>
            </el-table>
            <div style="margin-top: 15px; padding: 10px; background: #f9f9f9; border-radius: 4px; font-size: 13px;">
              <p>发件能力总计: <strong>{{ totalCapacity }}</strong> 封/天，当前任务需要: <strong>{{ requiredCount }}</strong> 封 
                <span style="color: var(--success);">({{ capacityStatus }})</span>
              </p>
            </div>
          </div>
        </div>

        <!-- 收件人选择 -->
        <div class="card">
          <div class="card-header">
            <i class="fas fa-users"></i> 收件人选择
            <span>已选: <strong>{{ selectedRecipientsCount }}</strong> 人</span>
          </div>
          <div class="card-body">
            <el-tabs v-model="activeTab">
              <el-tab-pane label="按群组选择" name="groups">
                <div class="selector-container">
                  <div
                    v-for="group in groups"
                    :key="group.id"
                    class="option-item"
                    :class="{ selected: group.selected }"
                    @click="toggleGroupSelection(group.id)"
                  >
                    {{ group.name }} ({{ group.count }}人)
                  </div>
                </div>
              </el-tab-pane>
              <el-tab-pane label="按标签选择" name="labels">
                <div class="selector-container">
                  <div class="option-item">重要联系人 (45人)</div>
                  <div class="option-item">VIP客户 (23人)</div>
                  <div class="option-item">新客户 (67人)</div>
                </div>
              </el-tab-pane>
              <el-tab-pane label="手动选择" name="manual">
                <div class="selector-container">
                  <div class="option-item">张经理 (zhang@company.com)</div>
                  <div class="option-item">王晓明 (wang@company.com)</div>
                  <div class="option-item">李思思 (li@company.com)</div>
                </div>
              </el-tab-pane>
            </el-tabs>

            <div style="margin-top: 15px;">
              <div class="form-label">已选择收件人群组：</div>
              <div>
                <el-tag
                  v-for="group in selectedGroups"
                  :key="group.id"
                  class="group-tag"
                  closable
                  @close="removeGroup(group.id)"
                >
                  {{ group.name }}
                </el-tag>
              </div>
            </div>

            <div style="margin-top: 15px;">
              <el-button @click="addContact">
                <i class="fas fa-plus"></i> 添加联系人
              </el-button>
              <el-button style="margin-left: 10px;" @click="importRecipients">
                <i class="fas fa-file-import"></i> 批量导入
              </el-button>
            </div>
          </div>
        </div>

        <!-- 发送设置 -->
        <div class="card">
          <div class="card-header">
            <i class="fas fa-cog"></i> 发送设置
          </div>
          <div class="card-body">
            <div class="form-group">
              <el-checkbox v-model="sendImmediately">立即发送</el-checkbox>
              <el-checkbox v-model="batchSend" style="margin-left: 15px;">分批间隔发送</el-checkbox>
            </div>

            <div class="form-group">
              <label class="form-label">发送策略：</label>
              <div>
                <el-radio v-model="sendStrategy" label="rotate">轮流使用发件邮箱（达到发送上限后自动切换）</el-radio>
                <el-radio v-model="sendStrategy" label="sequential" disabled>顺序发送（完成当前账号发送任务后切换到下一邮箱）</el-radio>
              </div>
            </div>

            <div class="actions-container">
              <el-button @click="saveDraft">
                <i class="fas fa-save"></i> 保存为草稿
              </el-button>
              <el-button type="primary" @click="startSending" :loading="isSending">
                <i class="fas fa-paper-plane"></i> 开始发送
              </el-button>
            </div>
          </div>
        </div>
      </div>

      <!-- 预览区域 -->
      <div class="preview-area">
        <div class="preview-panel">
          <div class="card-header">
            <i class="fas fa-eye"></i> 邮件内容预览
          </div>
          <div class="preview-content">
            <h3 class="preview-title">关于召开2023下半年产品策略会议的通知</h3>
            <div class="preview-metadata">
              <div>
                <strong>发件人：</strong>
                <span>公司公共邮箱 &lt;public@company.com&gt;</span>
              </div>
              <div>
                <strong>收件人数：</strong>
                <span>{{ selectedRecipientsCount }}</span>
              </div>
            </div>

            <div class="email-body">
              <p>尊敬的各位领导、同事：</p>

              <p>为规划公司2023下半年产品发展战略与市场策略，定于2023年7月25日（下周二）下午14:00在公司大会议室召开产品策略会议。</p>

              <p>会议议程如下：</p>

              <ul style="margin: 15px 0 15px 30px; line-height: 1.7;">
                <li>2023上半年产品运营数据汇报</li>
                <li>市场环境与行业趋势分析</li>
                <li>下半年产品规划与战略目标</li>
                <li>跨部门协作机制讨论</li>
              </ul>

              <p>请各部门负责人、产品经理、市场部核心成员准时参加。如有疑问或需要临时调整，请提前与行政部王琳联系。</p>

              <p>此致</p>
              <p>敬礼</p>
              <p>产品管理部<br>
                2023年7月18日</p>
            </div>
          </div>

          <div class="progress-section">
            <div class="progress-info">
              <span>发送状态：<span id="status-text">{{ statusText }}</span></span>
              <span><span id="sent-count">{{ sentCount }}</span>/{{ totalCount }}</span>
            </div>
            <div class="progress-bar">
              <div id="progress-value" class="progress-value" :style="{ width: progress + '%' }"></div>
            </div>
            <div id="status-indicator" class="status-indicator" :class="{ sending: isSending }">
              <i :class="statusIcon"></i>
              <span>{{ statusMessage }}</span>
            </div>
          </div>
        </div>

        <div class="preview-panel" style="margin-top: 20px;">
          <div class="card-header">
            <i class="fas fa-tachometer-alt"></i> 系统参数
          </div>
          <div style="padding: 20px;">
            <div class="info-item" style="margin-bottom: 12px;">
              <div style="font-size: 13px; color: var(--text-light);">预估发送时间：</div>
              <div style="font-weight: 500;">25-30分钟</div>
            </div>
            <div class="info-item" style="margin-bottom: 12px;">
              <div style="font-size: 13px; color: var(--text-light);">每封间隔：</div>
              <div style="font-weight: 500;">10秒</div>
            </div>
            <div class="info-item">
              <div style="font-size: 13px; color: var(--text-light);">预计完成时间：</div>
              <div style="font-weight: 500;">19:45 - 19:50</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="footer-note">
      企业内部邮件管理系统 | 批量发送功能 - © 2023 版权所有
    </div>
  </div>
</template>

<script>
import { mapState, mapGetters, mapActions } from 'vuex'
import { templatesData, groupsData, emailAccountsData } from '@/utils/mockData'

export default {
  name: 'BatchSending',
  data() {
    return {
      selectedTemplate: '',
      activeTab: 'groups',
      sendImmediately: true,
      batchSend: false,
      sendStrategy: 'rotate',
      isSending: false,
      statusText: '准备就绪',
      statusMessage: '等待操作',
      statusIcon: 'fas fa-pause-circle',
      sentCount: 0,
      totalCount: 0,
      progress: 0,
      templates: templatesData,
      groups: groupsData,
      emailAccounts: emailAccountsData
    }
  },
  computed: {
    ...mapGetters(['batchSendingStats']),
    
    selectedRecipientsCount() {
      return this.groups.filter(g => g.selected).reduce((sum, g) => sum + g.count, 0)
    },
    
    selectedGroups() {
      return this.groups.filter(g => g.selected)
    },
    
    totalCapacity() {
      return this.emailAccounts.reduce((sum, account) => sum + account.limit, 0)
    },
    
    requiredCount() {
      return this.selectedRecipientsCount
    },
    
    capacityStatus() {
      return this.totalCapacity >= this.requiredCount ? '满足需求' : '容量不足'
    }
  },
  
  methods: {
    ...mapActions(['startBatchSending']),
    
    refresh() {
      this.$message.success('页面已刷新')
    },
    
    getTemplateUsage() {
      const template = this.templates.find(t => t.id === this.selectedTemplate)
      return template ? template.usage : 0
    },
    
    getTemplateLastUsed() {
      const template = this.templates.find(t => t.id === this.selectedTemplate)
      return template ? template.lastUsed : ''
    },
    
    addEmailAccount() {
      this.$message.info('添加邮箱功能开发中')
    },
    
    updateEmailLimit(id, limit) {
      this.$store.commit('UPDATE_EMAIL_ACCOUNT_LIMIT', { id, limit })
    },
    
    toggleGroupSelection(groupId) {
      const group = this.groups.find(g => g.id === groupId)
      if (group) {
        group.selected = !group.selected
      }
    },
    
    removeGroup(groupId) {
      const group = this.groups.find(g => g.id === groupId)
      if (group) {
        group.selected = false
      }
    },
    
    addContact() {
      this.$message.info('添加联系人功能开发中')
    },
    
    importRecipients() {
      this.$message.info('批量导入功能开发中')
    },
    
    saveDraft() {
      this.$message.success('已保存为草稿')
    },
    
    async startSending() {
      if (!this.selectedTemplate) {
        this.$message.warning('请选择邮件模板')
        return
      }
      
      if (this.selectedRecipientsCount === 0) {
        this.$message.warning('请选择收件人')
        return
      }
      
      this.isSending = true
      this.statusText = '正在发送中...'
      this.statusMessage = '正在发送'
      this.statusIcon = 'fas fa-sync fa-spin'
      this.totalCount = this.selectedRecipientsCount
      this.sentCount = 0
      this.progress = 0
      
      try {
        const result = await this.startBatchSending({
          template: this.selectedTemplate,
          recipients: this.selectedGroups,
          accounts: this.emailAccounts
        })
        
        if (result.success) {
          this.$message.success(result.message)
          this.statusText = '发送完成'
          this.statusMessage = '已完成发送'
          this.statusIcon = 'fas fa-check-circle'
        }
      } catch (error) {
        this.$message.error('发送失败')
        this.statusText = '发送失败'
        this.statusMessage = '发送失败'
        this.statusIcon = 'fas fa-exclamation-circle'
      } finally {
        this.isSending = false
      }
    }
  },
  
  watch: {
    batchSendingStats: {
      handler(newStats) {
        this.sentCount = newStats.sentCount
        this.progress = newStats.progress
        
        if (newStats.status === 'switching') {
          this.statusText = '已达到第1个邮箱上限，切换到下一邮箱...'
        } else if (newStats.status === 'completed') {
          this.statusText = '发送完成'
          this.statusMessage = '已完成发送'
          this.statusIcon = 'fas fa-check-circle'
        }
      },
      deep: true
    }
  }
}
</script>

<style scoped>
.batch-sending {
  padding: 20px;
}

.flex-section {
  display: flex;
  gap: 20px;
}

.form-area {
  flex: 2;
}

.preview-area {
  flex: 1;
}

.selector-container {
  max-height: 260px;
  overflow-y: auto;
  border: 1px solid var(--border);
  border-radius: 4px;
}

.option-item {
  padding: 10px 15px;
  border-bottom: 1px solid var(--border);
  cursor: pointer;
  transition: all 0.2s;
}

.option-item:hover {
  background: #f5f9ff;
}

.option-item.selected {
  background: #e8f4ff;
  position: relative;
}

.option-item.selected::after {
  content: "✓";
  position: absolute;
  right: 15px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--primary);
  font-weight: bold;
}

.preview-panel {
  background: white;
  border-radius: 6px;
  box-shadow: var(--card-shadow);
  border: 1px solid var(--border);
}

.preview-content {
  padding: 20px;
  max-height: 500px;
  overflow-y: auto;
}

.preview-title {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 15px;
  color: #1a375c;
  line-height: 1.4;
  padding-bottom: 15px;
  border-bottom: 1px solid var(--border);
}

.preview-metadata {
  display: flex;
  gap: 15px;
  font-size: 13px;
  color: var(--text-light);
  margin-bottom: 15px;
  padding-bottom: 15px;
  border-bottom: 1px solid var(--border);
}

.preview-metadata div {
  display: flex;
  flex-direction: column;
}

.preview-metadata strong {
  margin-bottom: 3px;
  font-size: 12px;
}

.email-body {
  line-height: 1.7;
  color: #333;
}

.email-body p {
  margin-bottom: 15px;
  font-size: 14px;
}

.progress-section {
  padding: 15px;
  border-top: 1px solid var(--border);
}

.progress-bar {
  height: 8px;
  background: #e0e6ed;
  border-radius: 4px;
  margin: 15px 0;
  overflow: hidden;
}

.progress-value {
  height: 100%;
  background: var(--primary);
  width: 0%;
  transition: width 0.5s;
}

.progress-info {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: var(--text-light);
}

.status-indicator {
  display: flex;
  justify-content: center;
  margin-top: 5px;
  font-size: 13px;
}

.status-indicator i {
  margin-right: 5px;
}

.status-indicator.sending {
  color: var(--primary);
}

.actions-container {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 15px;
}

.footer-note {
  text-align: center;
  color: #909399;
  font-size: 12px;
  padding: 15px;
  border-top: 1px solid var(--border);
  margin-top: 20px;
}

/* 响应式设计 */
@media (max-width: 1200px) {
  .flex-section {
    flex-direction: column;
  }

  .preview-area {
    width: 100%;
  }
}
</style> 