/**
 * 构建检查脚本
 * 在启动服务器前检查是否已经构建，如果没有则提示用户
 */

const fs = require('fs');
const path = require('path');

const distDir = path.resolve(__dirname, '../dist');
const serverBundle = path.resolve(distDir, 'server-bundle.js');
const clientBundle = path.resolve(distDir, 'client-bundle.js');

// 检查dist目录和必要的文件是否存在
if (!fs.existsSync(distDir)) {
  console.log('⚠️  dist目录不存在');
  console.log('📦 正在自动构建...\n');
  process.exit(1); // 退出码1会触发prestart脚本继续执行
}

if (!fs.existsSync(serverBundle)) {
  console.log('⚠️  server-bundle.js 不存在');
  console.log('📦 正在自动构建...\n');
  process.exit(1);
}

if (!fs.existsSync(clientBundle)) {
  console.log('⚠️  client-bundle.js 不存在');
  console.log('📦 正在自动构建...\n');
  process.exit(1);
}

// 额外检查：验证文件大小（确保不是空文件）
const serverStats = fs.statSync(serverBundle);
const clientStats = fs.statSync(clientBundle);

if (serverStats.size === 0) {
  console.log('⚠️  server-bundle.js 文件为空');
  console.log('📦 正在重新构建...\n');
  process.exit(1);
}

if (clientStats.size === 0) {
  console.log('⚠️  client-bundle.js 文件为空');
  console.log('📦 正在重新构建...\n');
  process.exit(1);
}

// 所有文件都存在，可以启动
console.log('✅ 构建文件检查通过，准备启动服务器...\n');

