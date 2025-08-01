<template>
  <div class="trash">
    <div class="page-header">
      <h1 class="page-title">
        <i class="fas fa-trash-alt"></i>
        已删除
      </h1>
    </div>
    
    <div class="card">
      <div class="card-header">
        <i class="fas fa-trash-alt"></i> 已删除邮件
        <el-button size="small" type="danger" @click="clearTrash">
          <i class="fas fa-trash"></i> 清空回收站
        </el-button>
      </div>
      <div class="card-body">
        <el-table :data="trashMails" style="width: 100%">
          <el-table-column prop="from" label="发件人" width="25%"></el-table-column>
          <el-table-column prop="subject" label="主题" width="35%"></el-table-column>
          <el-table-column prop="deleteTime" label="删除时间" width="20%"></el-table-column>
          <el-table-column label="操作" width="20%">
            <template slot-scope="scope">
              <el-button size="mini" @click="restoreMail(scope.row)">恢复</el-button>
              <el-button size="mini" type="danger" @click="deletePermanently(scope.row)">彻底删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Trash',
  data() {
    return {
      trashMails: [
        {
          id: 1,
          from: '系统通知',
          subject: '系统维护通知',
          deleteTime: '2023-07-15 10:30'
        }
      ]
    }
  },
  methods: {
    restoreMail(mail) {
      this.$message.success('邮件已恢复')
    },
    deletePermanently(mail) {
      this.$confirm('确定要彻底删除这封邮件吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$message.success('邮件已彻底删除')
      })
    },
    clearTrash() {
      this.$confirm('确定要清空回收站吗？此操作不可恢复！', '警告', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$message.success('回收站已清空')
      })
    }
  }
}
</script>

<style scoped>
.trash {
  padding: 20px;
}
</style> 