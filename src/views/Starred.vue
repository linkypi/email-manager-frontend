<template>
  <div class="starred">
    <div class="page-header">
      <h1 class="page-title">
        <i class="fas fa-star"></i>
        星标邮件
      </h1>
    </div>
    
    <div class="card">
      <div class="card-header">
        <i class="fas fa-star"></i> 星标邮件列表
      </div>
      <div class="card-body">
        <el-table :data="starredMails" style="width: 100%">
          <el-table-column prop="from" label="发件人" width="25%"></el-table-column>
          <el-table-column prop="subject" label="主题" width="35%"></el-table-column>
          <el-table-column prop="time" label="时间" width="20%"></el-table-column>
          <el-table-column prop="important" label="重要" width="10%">
            <template slot-scope="scope">
              <i v-if="scope.row.important" class="fas fa-bookmark" style="color: var(--danger);"></i>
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
import { mapGetters } from 'vuex'

export default {
  name: 'Starred',
  computed: {
    ...mapGetters(['starredMails'])
  },
  methods: {
    viewMail(mail) {
      this.$message.info('查看邮件功能开发中')
    }
  }
}
</script>

<style scoped>
.starred {
  padding: 20px;
}
</style> 