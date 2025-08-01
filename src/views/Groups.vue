<template>
  <div class="groups">
    <div class="page-header">
      <h1 class="page-title">
        <i class="fas fa-folder"></i>
        群组管理
      </h1>
    </div>
    
    <div class="card">
      <div class="card-header">
        <i class="fas fa-folder"></i> 群组列表
        <el-button type="primary" size="small" @click="addGroup">
          <i class="fas fa-plus"></i> 添加群组
        </el-button>
      </div>
      <div class="card-body">
        <el-table :data="groups" style="width: 100%">
          <el-table-column prop="name" label="群组名称" width="30%"></el-table-column>
          <el-table-column prop="count" label="成员数量" width="20%"></el-table-column>
          <el-table-column prop="description" label="描述" width="30%"></el-table-column>
          <el-table-column label="操作" width="20%">
            <template slot-scope="scope">
              <el-button size="mini" @click="editGroup(scope.row)">编辑</el-button>
              <el-button size="mini" @click="viewMembers(scope.row)">查看成员</el-button>
              <el-button size="mini" type="danger" @click="deleteGroup(scope.row)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
  </div>
</template>

<script>
import { groupsData } from '@/utils/mockData'

export default {
  name: 'Groups',
  data() {
    return {
      groups: groupsData.map(group => ({
        ...group,
        description: `${group.name}相关联系人`
      }))
    }
  },
  methods: {
    addGroup() {
      this.$message.info('添加群组功能开发中')
    },
    editGroup(group) {
      this.$message.info('编辑群组功能开发中')
    },
    viewMembers(group) {
      this.$message.info('查看成员功能开发中')
    },
    deleteGroup(group) {
      this.$confirm('确定要删除这个群组吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$message.success('群组已删除')
      })
    }
  }
}
</script>

<style scoped>
.groups {
  padding: 20px;
}
</style> 