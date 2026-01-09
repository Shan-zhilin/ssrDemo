/**
 * Express服务器入口文件
 * 
 * 这是SSR的核心服务器，负责：
 * 1. 接收客户端请求
 * 2. 在服务端渲染React组件
 * 3. 将渲染好的HTML返回给客户端
 * 4. 提供静态资源服务
 */

const express = require('express');
const path = require('path');
const fs = require('fs');

// 检查dist目录和server-bundle.js是否存在
const serverBundlePath = path.resolve(__dirname, '../dist/server-bundle.js');
if (!fs.existsSync(serverBundlePath)) {
  console.error('❌ 错误：找不到 server-bundle.js');
  console.error('   请先运行: npm run build');
  process.exit(1);
}

// 导入服务端渲染函数
// 兼容不同的导出方式
let render;
try {
  const serverBundle = require(serverBundlePath);
  render = serverBundle.default || serverBundle;
  if (typeof render !== 'function') {
    throw new Error('render不是一个函数');
  }
} catch (error) {
  console.error('❌ 错误：无法加载 server-bundle.js');
  console.error('   错误信息:', error.message);
  console.error('   请重新运行: npm run build');
  process.exit(1);
}

const app = express();
const PORT = process.env.PORT || 3000;

// 提供静态资源服务（打包后的客户端JS文件）
const distPath = path.resolve(__dirname, '../dist');
const clientBundlePath = path.resolve(distPath, 'client-bundle.js');

// 检查client-bundle.js是否存在
if (!fs.existsSync(clientBundlePath)) {
  console.error('❌ 警告：找不到 client-bundle.js');
  console.error('   客户端水合功能将无法工作');
  console.error('   请运行: npm run build:client');
}

// 配置静态资源路径
// ⚠️ 重要：静态资源中间件必须在路由处理之前注册
// /static 路径映射到 dist 目录
app.use('/static', express.static(distPath, {
  // 设置缓存控制（开发环境）
  maxAge: process.env.NODE_ENV === 'production' ? '1y' : '0',
  // 设置索引文件
  index: false,
  // 允许列出文件（仅开发环境）
  dotfiles: 'ignore',
  // 设置ETag
  etag: true,
  // 最后修改时间
  lastModified: true
}));

// 添加调试信息（仅在开发环境）
if (process.env.NODE_ENV !== 'production') {
  console.log(`📁 静态资源目录: ${distPath}`);
  console.log(`🌐 静态资源URL: http://localhost:${PORT}/static/`);
  console.log(`📦 client-bundle.js 路径: ${clientBundlePath}`);
  console.log(`   ${fs.existsSync(clientBundlePath) ? '✅' : '❌'} 文件存在: ${fs.existsSync(clientBundlePath)}`);
  if (fs.existsSync(clientBundlePath)) {
    const stats = fs.statSync(clientBundlePath);
    console.log(`   📊 文件大小: ${(stats.size / 1024).toFixed(2)} KB`);
  }
}

// 处理所有路由请求（必须在静态资源之后）
// 注意：app.get('*') 会匹配所有GET请求，但静态资源中间件会优先处理 /static 路径
app.get('*', (req, res) => {
  // 调用服务端渲染函数
  // 这个函数会在服务端执行React组件，生成HTML字符串
  const html = render(req.url);
  
  // 将渲染好的HTML返回给客户端
  res.send(html);
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`🚀 SSR服务器运行在 http://localhost:${PORT}`);
  console.log(`📝 访问 http://localhost:${PORT} 查看SSR效果`);
});

