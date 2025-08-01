<template>
  <div class="import">
    <div class="page-header">
      <h1 class="page-title">
        <i class="fas fa-upload"></i>
        导入收件人
      </h1>
    </div>
    
    <div class="card">
      <div class="card-header">
        <i class="fas fa-upload"></i> 批量导入收件人
      </div>
      <div class="card-body">
        <el-upload
          class="upload-demo"
          drag
          action="#"
          :auto-upload="false"
          :on-change="handleFileChange"
          accept=".xlsx,.xls,.csv"
        >
          <i class="el-icon-upload"></i>
          <div class="el-upload__text">将文件拖到此处，或<em>点击上传</em></div>
          <div class="el-upload__tip" slot="tip">只能上传xlsx/xls/csv文件</div>
        </el-upload>
        
        <div style="margin-top: 20px;">
          <h4>导入说明：</h4>
          <ul>
            <li>支持Excel(.xlsx/.xls)和CSV格式文件</li>
            <li>文件第一行应为表头，包含：姓名、邮箱、群组、等级</li>
            <li>邮箱格式必须正确，系统会自动验证</li>
            <li>重复的邮箱地址将被跳过</li>
          </ul>
        </div>
        
        <div style="margin-top: 20px;">
          <el-button type="primary" @click="downloadTemplate">下载模板</el-button>
          <el-button @click="startImport" :disabled="!selectedFile">开始导入</el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Import',
  data() {
    return {
      selectedFile: null
    }
  },
  methods: {
    handleFileChange(file) {
      this.selectedFile = file
      this.$message.success('文件已选择：' + file.name)
    },
    downloadTemplate() {
      this.$message.info('下载模板功能开发中')
    },
    startImport() {
      if (!this.selectedFile) {
        this.$message.warning('请先选择文件')
        return
      }
      
      this.$message.success('导入功能开发中')
    }
  }
}
</script>

<style scoped>
.import {
  padding: 20px;
}

.upload-demo {
  text-align: center;
}
</style> 