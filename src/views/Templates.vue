<template>
  <div class="templates">
    <div class="page-header">
      <h1 class="page-title">
        <i class="fas fa-file-medical"></i>
        邮件模板
      </h1>
    </div>
    
    <div class="card">
      <div class="card-header">
        <i class="fas fa-file-medical"></i> 模板列表
        <el-button type="primary" size="small" @click="addTemplate">
          <i class="fas fa-plus"></i> 添加模板
        </el-button>
      </div>
      <div class="card-body">
        <el-table :data="templates" style="width: 100%">
          <el-table-column prop="name" label="模板名称" width="30%"></el-table-column>
          <el-table-column prop="usage" label="使用次数" width="15%"></el-table-column>
          <el-table-column prop="lastUsed" label="最近使用" width="20%"></el-table-column>
          <el-table-column prop="category" label="分类" width="15%">
            <template slot-scope="scope">
              <el-tag>{{ scope.row.category }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="20%">
            <template slot-scope="scope">
              <el-button size="mini" @click="editTemplate(scope.row)">编辑</el-button>
              <el-button size="mini" @click="previewTemplate(scope.row)">预览</el-button>
              <el-button size="mini" type="danger" @click="deleteTemplate(scope.row)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
  </div>
</template>

<script>
import { templatesData } from '@/utils/mockData'

export default {
  name: 'Templates',
  data() {
    return {
      templates: templatesData.map(template => ({
        ...template,
        category: this.getCategory(template.name)
      }))
    }
  },
  methods: {
    getCategory(name) {
      if (name.includes('推广')) return '营销'
      if (name.includes('会议')) return '通知'
      if (name.includes('报表')) return '报告'
      if (name.includes('通告')) return '通知'
      if (name.includes('关怀')) return '营销'
      return '其他'
    },
    addTemplate() {
      this.$message.info('添加模板功能开发中')
    },
    editTemplate(template) {
      this.$message.info('编辑模板功能开发中')
    },
    previewTemplate(template) {
      this.$message.info('预览模板功能开发中')
    },
    deleteTemplate(template) {
      this.$confirm('确定要删除这个模板吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$message.success('模板已删除')
      })
    }
  }
}
</script>

<style scoped>
.templates {
  padding: 20px;
}
</style> 