<template>
  <div class="recipients">
    <div class="page-header">
      <h1 class="page-title">
        <i class="fas fa-users"></i>
        收件人管理
      </h1>
    </div>
    
    <div class="card">
      <div class="card-header">
        <i class="fas fa-users"></i> 收件人列表
        <el-button type="primary" size="small" @click="addRecipient">
          <i class="fas fa-plus"></i> 添加收件人
        </el-button>
      </div>
      <div class="card-body">
        <el-table :data="recipients" style="width: 100%">
          <el-table-column prop="name" label="姓名" width="20%"></el-table-column>
          <el-table-column prop="email" label="邮箱" width="25%"></el-table-column>
          <el-table-column prop="group" label="所属群组" width="20%">
            <template slot-scope="scope">
              <el-tag>{{ scope.row.group }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="level" label="等级" width="15%">
            <template slot-scope="scope">
              <el-tag :type="getLevelType(scope.row.level)">
                {{ getLevelText(scope.row.level) }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="20%">
            <template slot-scope="scope">
              <el-button size="mini" @click="editRecipient(scope.row)">编辑</el-button>
              <el-button size="mini" type="danger" @click="deleteRecipient(scope.row)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
  </div>
</template>

<script>
import { recipientsData } from '@/utils/mockData'

export default {
  name: 'Recipients',
  data() {
    return {
      recipients: recipientsData
    }
  },
  methods: {
    getLevelType(level) {
      const types = {
        1: 'primary',
        2: 'success',
        3: 'warning'
      }
      return types[level] || 'info'
    },
    getLevelText(level) {
      const texts = {
        1: '一级',
        2: '二级',
        3: '三级'
      }
      return texts[level] || '未知'
    },
    addRecipient() {
      this.$message.info('添加收件人功能开发中')
    },
    editRecipient(recipient) {
      this.$message.info('编辑收件人功能开发中')
    },
    deleteRecipient(recipient) {
      this.$confirm('确定要删除这个收件人吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$message.success('收件人已删除')
      })
    }
  }
}
</script>

<style scoped>
.recipients {
  padding: 20px;
}
</style> 