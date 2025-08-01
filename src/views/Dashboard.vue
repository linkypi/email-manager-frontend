<template>
  <div class="dashboard">
    <el-breadcrumb separator="/">
      <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
      <el-breadcrumb-item>控制台</el-breadcrumb-item>
    </el-breadcrumb>

    <!-- 统计概览 -->
    <div class="stats-overview">
      <div class="stat-card">
        <div class="stat-label">今日发送邮件数</div>
        <div class="stat-value">287</div>
        <div class="stat-footer">昨天: 215</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">总邮件发送数</div>
        <div class="stat-value">4,586</div>
        <div class="stat-footer">月增长率 +15%</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">总收件人数</div>
        <div class="stat-value">1,425</div>
        <div class="stat-footer">已激活: 1,389</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">平均回复率</div>
        <div class="stat-value">64.7%</div>
        <div class="stat-footer">目标: 75%</div>
      </div>
    </div>

    <!-- 快捷操作 -->
    <div class="card">
      <div class="card-header">
        <i class="fas fa-paper-plane"></i> 快捷操作
      </div>
      <div class="card-body">
        <div class="btn-group">
          <el-button type="primary" icon="fas fa-edit">写邮件</el-button>
          <el-button icon="fas fa-upload">导入收件人</el-button>
          <el-button icon="fas fa-users">管理群组</el-button>
          <el-button icon="fas fa-tags">管理标签</el-button>
          <el-button icon="fas fa-address-book">收件人管理</el-button>
          <el-button icon="fas fa-share-alt">批量发送</el-button>
        </div>
      </div>
    </div>

    <!-- 收件人统计概览 -->
    <div class="card">
      <div class="card-header">
        <i class="fas fa-users"></i> 收件人统计概览
      </div>
      <div class="card-body">
        <el-table :data="recipientsData" style="width: 100%">
          <el-table-column prop="name" label="收件人姓名" width="20%"></el-table-column>
          <el-table-column prop="group" label="所属群组/标签" width="25%">
            <template slot-scope="scope">
              <span class="tag group-tag">{{ scope.row.group }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="level" label="等级" width="15%">
            <template slot-scope="scope">
              <span class="tag" :class="getLevelClass(scope.row.level)">
                {{ getLevelText(scope.row.level) }}
              </span>
            </template>
          </el-table-column>
          <el-table-column prop="history" label="邮件历史 (发送/回复)" width="20%">
            <template slot-scope="scope">
              {{ getMailHistory(scope.row.id) }}
            </template>
          </el-table-column>
          <el-table-column prop="replyRate" label="回复率" width="20%">
            <template slot-scope="scope">
              <span class="rate-value">{{ getReplyRate(scope.row.id) }}%</span>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>

    <!-- 模板使用统计 -->
    <div class="card">
      <div class="card-header">
        <i class="fas fa-envelope"></i> 模板使用统计
      </div>
      <div class="card-body">
        <el-table :data="templateStats" style="width: 100%">
          <el-table-column prop="name" label="模板名称" width="25%"></el-table-column>
          <el-table-column prop="sent" label="发送数" width="10%"></el-table-column>
          <el-table-column prop="delivered" label="送达数" width="10%"></el-table-column>
          <el-table-column prop="opened" label="打开数" width="10%"></el-table-column>
          <el-table-column prop="replied" label="回复数" width="10%"></el-table-column>
          <el-table-column prop="deliveryRate" label="送达率" width="15%"></el-table-column>
          <el-table-column prop="conversionRate" label="转化率" width="20%"></el-table-column>
        </el-table>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState } from 'vuex'
import { recipientsData } from '@/utils/mockData'

export default {
  name: 'Dashboard',
  data() {
    return {
      recipientsData: recipientsData,
      templateStats: [
        {
          name: '产品推广邮件模板',
          sent: 287,
          delivered: 281,
          opened: 189,
          replied: 54,
          deliveryRate: '97.9%',
          conversionRate: '19.2%'
        },
        {
          name: '会议邀请模板',
          sent: 128,
          delivered: 126,
          opened: 109,
          replied: 68,
          deliveryRate: '98.4%',
          conversionRate: '62.4%'
        },
        {
          name: '月度报表通知',
          sent: 54,
          delivered: 54,
          opened: 43,
          replied: 22,
          deliveryRate: '100%',
          conversionRate: '51.2%'
        },
        {
          name: '公司内部通告模板',
          sent: 96,
          delivered: 93,
          opened: 82,
          replied: 31,
          deliveryRate: '96.9%',
          conversionRate: '37.8%'
        }
      ]
    }
  },
  methods: {
    getLevelClass(level) {
      const classes = {
        1: 'level-1',
        2: 'level-2',
        3: 'level-3'
      }
      return classes[level] || 'level-3'
    },
    getLevelText(level) {
      const texts = {
        1: '一级',
        2: '二级',
        3: '三级'
      }
      return texts[level] || '三级'
    },
    getMailHistory(id) {
      // 模拟邮件历史数据
      const histories = {
        1: '132 / 89',
        2: '78 / 42',
        3: '56 / 43',
        4: '67 / 35',
        5: '92 / 79'
      }
      return histories[id] || '0 / 0'
    },
    getReplyRate(id) {
      // 模拟回复率数据
      const rates = {
        1: '67.4',
        2: '53.8',
        3: '76.8',
        4: '52.2',
        5: '85.9'
      }
      return rates[id] || '0'
    }
  }
}
</script>

<style scoped>
.dashboard {
  padding: 20px;
}

.btn-group {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.el-button--primary {
  background-color: var(--primary);
  border-color: var(--primary);
}

.rate-value {
  font-weight: 600;
}

.level-1 {
  background-color: #e8f4ff;
  color: var(--primary);
}

.level-2 {
  background-color: #e3f2e9;
  color: #2e7d32;
}

.level-3 {
  background-color: #fdf0e5;
  color: #e65100;
}

.group-tag {
  background-color: #f5f5f5;
  color: #555;
}
</style> 