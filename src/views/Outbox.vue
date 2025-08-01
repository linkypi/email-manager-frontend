<template>
  <div class="outbox">
    <div class="page-header">
      <h1 class="page-title">
        <i class="fas fa-paper-plane"></i>
        发件箱
      </h1>
    </div>
    
    <div class="card">
      <div class="card-header">
        <i class="fas fa-envelope"></i> 已发送邮件
      </div>
      <div class="card-body">
        <el-table :data="sentMails" style="width: 100%">
          <el-table-column prop="to" label="收件人" width="25%"></el-table-column>
          <el-table-column prop="subject" label="主题" width="35%"></el-table-column>
          <el-table-column prop="sendTime" label="发送时间" width="20%"></el-table-column>
          <el-table-column prop="status" label="状态" width="10%">
            <template slot-scope="scope">
              <el-tag :type="getStatusType(scope.row.status)">
                {{ scope.row.status }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="10%">
            <template slot-scope="scope">
              <el-button size="mini" @click="viewMail(scope.row)">查看</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Outbox',
  data() {
    return {
      sentMails: [
        {
          id: 1,
          to: '张经理',
          subject: '关于召开2023下半年产品策略会议的通知',
          sendTime: '2023-07-18 14:30',
          status: '已发送'
        },
        {
          id: 2,
          to: '王晓明',
          subject: '季度销售分析报告',
          sendTime: '2023-07-17 16:45',
          status: '已发送'
        }
      ]
    }
  },
  methods: {
    getStatusType(status) {
      const types = {
        '已发送': 'success',
        '发送中': 'warning',
        '发送失败': 'danger'
      }
      return types[status] || 'info'
    },
    viewMail(mail) {
      this.$message.info('查看邮件功能开发中')
    }
  }
}
</script>

<style scoped>
.outbox {
  padding: 20px;
}
</style> 