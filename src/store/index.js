import Vue from 'vue'
import Vuex from 'vuex'
import { mailData } from '@/utils/mockData'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
    // 邮件相关
    mails: mailData,
    selectedMails: [],
    currentMail: null,
    unreadCount: 0,
    
    // 用户相关
    user: {
      name: '管理员',
      avatar: '',
      role: 'admin'
    },
    
    // 收件人相关
    recipients: [],
    groups: [],
    templates: [],
    
    // 邮箱账号
    emailAccounts: [
      {
        id: 1,
        email: 'marketing@company.com',
        name: '市场部邮箱',
        limit: 100,
        used: 0
      },
      {
        id: 2,
        email: 'support@company.com',
        name: '客户支持邮箱',
        limit: 80,
        used: 0
      },
      {
        id: 3,
        email: 'public@company.com',
        name: '公司公共邮箱',
        limit: 120,
        used: 0
      }
    ],
    
    // 批量发送状态
    batchSending: {
      isSending: false,
      progress: 0,
      sentCount: 0,
      totalCount: 0,
      status: 'ready'
    }
  },
  
  mutations: {
    // 邮件相关
    SET_SELECTED_MAILS(state, mails) {
      state.selectedMails = mails
    },
    
    SET_CURRENT_MAIL(state, mail) {
      state.currentMail = mail
    },
    
    MARK_AS_READ(state, mailId) {
      const mail = state.mails.find(m => m.id === mailId)
      if (mail && mail.unread) {
        mail.unread = false
        state.unreadCount = state.mails.filter(m => m.unread).length
      }
    },
    
    TOGGLE_STAR(state, mailId) {
      const mail = state.mails.find(m => m.id === mailId)
      if (mail) {
        mail.starred = !mail.starred
      }
    },
    
    TOGGLE_IMPORTANT(state, mailId) {
      const mail = state.mails.find(m => m.id === mailId)
      if (mail) {
        mail.important = !mail.important
      }
    },
    
    UPDATE_UNREAD_COUNT(state) {
      state.unreadCount = state.mails.filter(mail => mail.unread).length
    },
    
    // 批量发送相关
    SET_BATCH_SENDING_STATUS(state, status) {
      state.batchSending.status = status
    },
    
    SET_BATCH_PROGRESS(state, progress) {
      state.batchSending.progress = progress
    },
    
    SET_SENT_COUNT(state, count) {
      state.batchSending.sentCount = count
    },
    
    SET_TOTAL_COUNT(state, count) {
      state.batchSending.totalCount = count
    },
    
    SET_SENDING_STATE(state, isSending) {
      state.batchSending.isSending = isSending
    },
    
    // 收件人相关
    SET_RECIPIENTS(state, recipients) {
      state.recipients = recipients
    },
    
    SET_GROUPS(state, groups) {
      state.groups = groups
    },
    
    SET_TEMPLATES(state, templates) {
      state.templates = templates
    },
    
    // 邮箱账号相关
    UPDATE_EMAIL_ACCOUNT_LIMIT(state, { id, limit }) {
      const account = state.emailAccounts.find(a => a.id === id)
      if (account) {
        account.limit = limit
      }
    },
    
    UPDATE_EMAIL_ACCOUNT_USED(state, { id, used }) {
      const account = state.emailAccounts.find(a => a.id === id)
      if (account) {
        account.used = used
      }
    }
  },
  
  actions: {
    // 邮件操作
    markAsRead({ commit }, mailId) {
      commit('MARK_AS_READ', mailId)
      commit('UPDATE_UNREAD_COUNT')
    },
    
    toggleStar({ commit }, mailId) {
      commit('TOGGLE_STAR', mailId)
    },
    
    toggleImportant({ commit }, mailId) {
      commit('TOGGLE_IMPORTANT', mailId)
    },
    
    selectMail({ commit }, mail) {
      commit('SET_CURRENT_MAIL', mail)
      if (mail.unread) {
        commit('MARK_AS_READ', mail.id)
      }
    },
    
    // 批量发送操作
    async startBatchSending({ commit, state }, { template, recipients, accounts }) {
      commit('SET_SENDING_STATE', true)
      commit('SET_BATCH_SENDING_STATUS', 'sending')
      commit('SET_TOTAL_COUNT', recipients.length)
      commit('SET_SENT_COUNT', 0)
      commit('SET_BATCH_PROGRESS', 0)
      
      // 模拟发送过程
      for (let i = 0; i < recipients.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 100))
        
        commit('SET_SENT_COUNT', i + 1)
        commit('SET_BATCH_PROGRESS', Math.floor(((i + 1) / recipients.length) * 100))
        
        // 模拟邮箱切换
        if (i === 99) {
          commit('SET_BATCH_SENDING_STATUS', 'switching')
          await new Promise(resolve => setTimeout(resolve, 1000))
          commit('SET_BATCH_SENDING_STATUS', 'sending')
        }
      }
      
      commit('SET_SENDING_STATE', false)
      commit('SET_BATCH_SENDING_STATUS', 'completed')
      
      return { success: true, message: '批量发送完成' }
    },
    
    // 数据加载
    async loadRecipients({ commit }) {
      // 模拟API调用
      const recipients = [
        { id: 1, name: '张经理', email: 'zhang@company.com', group: '管理层' },
        { id: 2, name: '王晓明', email: 'wang@company.com', group: '销售部' },
        { id: 3, name: '李思思', email: 'li@company.com', group: '人事部' }
      ]
      commit('SET_RECIPIENTS', recipients)
    },
    
    async loadGroups({ commit }) {
      const groups = [
        { id: 1, name: '管理层', count: 18 },
        { id: 2, name: '销售部', count: 56 },
        { id: 3, name: '技术部', count: 42 },
        { id: 4, name: '人力资源', count: 12 },
        { id: 5, name: '财务部', count: 14 },
        { id: 6, name: '客户服务', count: 24 },
        { id: 7, name: '研发中心', count: 36 }
      ]
      commit('SET_GROUPS', groups)
    },
    
    async loadTemplates({ commit }) {
      const templates = [
        { id: 1, name: '产品推广邮件模板', usage: 24, lastUsed: '2023-07-12' },
        { id: 2, name: '会议邀请模板', usage: 18, lastUsed: '2023-07-10' },
        { id: 3, name: '月度报表通知', usage: 12, lastUsed: '2023-07-08' },
        { id: 4, name: '公司内部通告模板', usage: 31, lastUsed: '2023-07-05' },
        { id: 5, name: '客户关怀邮件模板', usage: 15, lastUsed: '2023-07-03' }
      ]
      commit('SET_TEMPLATES', templates)
    }
  },
  
  getters: {
    // 邮件相关
    unreadMails: state => state.mails.filter(mail => mail.unread),
    starredMails: state => state.mails.filter(mail => mail.starred),
    importantMails: state => state.mails.filter(mail => mail.important),
    
    // 统计信息
    mailStats: state => ({
      total: state.mails.length,
      unread: state.unreadCount,
      starred: state.mails.filter(mail => mail.starred).length,
      important: state.mails.filter(mail => mail.important).length
    }),
    
    // 批量发送相关
    batchSendingStats: state => ({
      progress: state.batchSending.progress,
      sentCount: state.batchSending.sentCount,
      totalCount: state.batchSending.totalCount,
      isSending: state.batchSending.isSending,
      status: state.batchSending.status
    }),
    
    // 邮箱账号统计
    emailAccountStats: state => {
      const total = state.emailAccounts.reduce((sum, account) => sum + account.limit, 0)
      const used = state.emailAccounts.reduce((sum, account) => sum + account.used, 0)
      return { total, used, available: total - used }
    }
  }
}) 