// 邮件模拟数据
export const mailData = [
  {
    id: 1,
    from: "人力资源部",
    email: "hr@company.com",
    subject: "2023年带薪休假政策更新通知",
    excerpt: "尊敬的员工：根据最新国家政策和公司规定，我们对2023年带薪休假政策进行了以下更新...",
    time: "10:22 AM",
    unread: true,
    starred: false,
    important: false,
    body: "<h2 class='preview-title'>2023年带薪休假政策更新通知</h2>" +
      "<div class='preview-info'>" +
      "  <div class='info-row'><div class='info-label'>发件人：</div><div>人力资源部 &lt;hr@company.com&gt; </div></div>" +
      "  <div class='info-row'><div class='info-label'>时间：</div><div>2023年6月30日 10:22</div></div>" +
      "</div>" +
      "<p>尊敬的各位员工：</p>" +
      "<p>根据最新国家政策和公司规定，我们对2023年带薪休假政策作了如下更新：</p>" +
      "<p><strong>1. 假期天数调整</strong></p>" +
      "<p>所有正式员工每年带薪休假天数增加至15天；工龄超过5年的员工增加到18天；超过10年的员工增加到22天。</p>" +
      "<p><strong>2. 休假申请流程优化</strong></p>" +
      "<p>即日起，3天以内的休假可直接在人事系统申请，无需部门经理层层审批。</p>" +
      "<p><strong>3. 法定节假日调整</strong></p>" +
      "<p>结合国家规定的2023年假期安排，我司将于以下日期安排放假...详细安排见附件文件。</p>" +
      "<p>请各部门负责人及时通知下属员工，并合理安排工作安排。</p>" +
      "<div class='mail-attachments'>" +
      "  <p><strong>附件：</strong></p>" +
      "  <div class='attachment'>" +
      "    <i class='fas fa-file-pdf'></i>" +
      "    <div class='attachment-name'>2023年休假政策实施细则.pdf</div>" +
      "    <div class='attachment-size'>2.1MB</div>" +
      "  </div>" +
      "  <div class='attachment'>" +
      "    <i class='fas fa-file-excel'></i>" +
      "    <div class='attachment-name'>假期申请单.xlsx</div>" +
      "    <div class='attachment-size'>356KB</div>" +
      "  </div>" +
      "</div>",
    attachments: true
  },
  {
    id: 2,
    from: "技术部 张大伟",
    email: "zwang@company.com",
    subject: "生产环境系统升级提醒",
    excerpt: "各位同事：计划于今晚23:00至次日凌晨3:00进行生产环境系统升级，升级期间将暂停...",
    time: "9:45 AM",
    unread: true,
    starred: true,
    important: true,
    body: "<h2 class='preview-title'>生产环境系统升级提醒</h2>" +
      "<div class='preview-info'>" +
      "  <div class='info-row'><div class='info-label'>发件人：</div><div>技术部 张大伟 &lt;zwang@company.com&gt; </div></div>" +
      "  <div class='info-row'><div class='info-label'>时间：</div><div>2023年6月30日 9:45</div></div>" +
      "</div>" +
      "<p>各位同事：</p>" +
      "<p>技术部计划于今天晚上23:00至次日凌晨3:00进行生产环境系统升级，主要包含以下内容：</p>" +
      "<ul style='margin:15px;'>" +
      "  <li>数据库迁移和优化</li>" +
      "  <li>订单处理系统V3.5上线</li>" +
      "  <li>安全漏洞修复补丁升级</li>" +
      "</ul>" +
      "<p><strong>影响范围：</strong></p>" +
      "<p>升级期间以下服务将暂时停用：</p>" +
      "<ul style='margin:15px;'>" +
      "  <li>客户订单系统</li>" +
      "  <li>内部审批流程</li>" +
      "  <li>API接口服务</li>" +
      "</ul>" +
      "<p><strong>请各部门提前做好以下准备：</strong></p>" +
      "<p>建议各部门在系统升级前保存手头正在进行的工作，并在升级完成后进行功能测试。</p>" +
      "<div class='action-buttons'>" +
      "<button class='btn btn-primary'><i class='fas fa-reply'></i> 回复</button>" +
      "<button class='btn btn-outline'><i class='fas fa-print'></i> 打印</button>" +
      "</div>"
  },
  {
    id: 3,
    from: "项目组周报",
    email: "noreply@pm-system.com",
    subject: "【周报】数字化项目进度报告 - 第25周",
    excerpt: "项目整体进度：完成86%，本周完成需求分析会议3次，核心模块...",
    time: "昨天",
    unread: false,
    starred: true,
    important: false,
    body: "<h2 class='preview-title'>【周报】数字化项目进度报告 - 第25周</h2>" +
      "<div class='preview-info'>" +
      "  <div class='info-row'><div class='info-label'>发件人：</div><div>项目自动报告系统 &lt;noreply@pm-system.com&gt; </div></div>" +
      "  <div class='info-row'><div class='info-label'>时间：</div><div>2023年6月29日 18:15</div></div>" +
      "</div>" +
      "<h3>项目总体进度</h3>" +
      "<p>当前项目总体进度：<strong>86%</strong></p>" +
      "<p><strong>已完成模块</strong></p>" +
      "<ul style='margin:15px;'>" +
      "  <li>用户认证子系统</li>" +
      "  <li>核心业务处理</li>" +
      "  <li>数据接口服务</li>" +
      "</ul>" +
      "<p><strong>本周工作成果</strong></p>" +
      "<ol>" +
      "  <li>完成需求分析会议3次</li>" +
      "  <li>财务模块核心逻辑开发完成</li>" +
      "  <li>安全审计功能完成80%</li>" +
      "  <li>测试用例覆盖率达到85%</li>" +
      "</ol>" +
      "<h3>下周工作计划</h3>" +
      "<ul>" +
      "  <li>完成安全审计功能开发与测试</li>" +
      "  <li>系统级压力测试准备</li>" +
      "  <li>编写用户操作手册 (初稿)</li>" +
      "  <li>项目管理委员会第四次会议</li>" +
      "</ul>" +
      "<div class='action-buttons'>" +
      "<button class='btn btn-reply'><i class='fas fa-reply'></i> 回复项目组</button>" +
      "<button class='btn btn-forward'><i class='fas fa-share'></i> 转发</button>" +
      "<button class='btn btn-outline'><i class='fas fa-download'></i> 下载完整报告</button>" +
      "</div>"
  },
  {
    id: 4,
    from: "市场部 李婷",
    email: "tli@company.com",
    subject: "季度销售分析报告（2023年Q2）",
    excerpt: "第二季度公司整体销售额突破1200万元，较去年同期增长24%，环比增长18%...",
    time: "昨天",
    unread: false,
    starred: false,
    important: false
  },
  {
    id: 5,
    from: "总裁办公室",
    email: "chairman@company.com",
    subject: "半年工作总结与表彰大会邀请函",
    excerpt: "谨定于2023年7月15日（星期六）下午14:00在公司大礼堂召开2023年度...",
    time: "昨天",
    unread: false,
    starred: false,
    important: true
  },
  {
    id: 6,
    from: "财务部",
    email: "finance@company.com",
    subject: "关于差旅费用报销的最新说明",
    excerpt: "为了规范差旅管理，财务部对本年度差旅报销政策进行了完善与更新...",
    time: "星期一",
    unread: false,
    starred: false,
    important: false
  },
  {
    id: 7,
    from: "IT服务台",
    email: "helpdesk@company.com",
    subject: "您的IT服务请求已解决【#SD-230712】",
    excerpt: "您的电脑无法联网的问题已由技术员王小波于2023年6月28日解决...",
    time: "星期一",
    unread: false,
    starred: true,
    important: false
  }
]

// 收件人数据
export const recipientsData = [
  { id: 1, name: '张经理', email: 'zhang@company.com', group: '管理层', level: 1 },
  { id: 2, name: '王晓明', email: 'wang@company.com', group: '销售部', level: 3 },
  { id: 3, name: '李思思', email: 'li@company.com', group: '人事部', level: 2 },
  { id: 4, name: '赵工程师', email: 'zhao@company.com', group: '技术部', level: 2 },
  { id: 5, name: '刘总监', email: 'liu@company.com', group: '管理层', level: 1 }
]

// 群组数据
export const groupsData = [
  { id: 1, name: '管理层', count: 18, selected: true },
  { id: 2, name: '销售部', count: 56, selected: false },
  { id: 3, name: '技术部', count: 42, selected: true },
  { id: 4, name: '人力资源', count: 12, selected: false },
  { id: 5, name: '财务部', count: 14, selected: true },
  { id: 6, name: '客户服务', count: 24, selected: false },
  { id: 7, name: '研发中心', count: 36, selected: false }
]

// 模板数据
export const templatesData = [
  { id: 1, name: '产品推广邮件模板', usage: 24, lastUsed: '2023-07-12' },
  { id: 2, name: '会议邀请模板', usage: 18, lastUsed: '2023-07-10' },
  { id: 3, name: '月度报表通知', usage: 12, lastUsed: '2023-07-08' },
  { id: 4, name: '公司内部通告模板', usage: 31, lastUsed: '2023-07-05' },
  { id: 5, name: '客户关怀邮件模板', usage: 15, lastUsed: '2023-07-03' }
]

// 邮箱账号数据
export const emailAccountsData = [
  { id: 1, email: 'marketing@company.com', name: '市场部邮箱', limit: 100, used: 0 },
  { id: 2, email: 'support@company.com', name: '客户支持邮箱', limit: 80, used: 0 },
  { id: 3, email: 'public@company.com', name: '公司公共邮箱', limit: 120, used: 0 }
] 