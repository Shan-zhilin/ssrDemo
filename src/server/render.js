/**
 * 服务端渲染核心函数
 * 
 * 这个文件是SSR的核心，负责：
 * 1. 在Node.js环境中渲染React组件
 * 2. 将React组件转换为HTML字符串
 * 3. 将HTML字符串嵌入到HTML模板中
 * 4. 返回完整的HTML文档
 * 
 * SSR的关键点：
 * - 使用ReactDOMServer.renderToString()在服务端渲染组件
 * - 生成的HTML会被发送到客户端
 * - 客户端接收到HTML后，会进行"水合"（hydration）操作
 */

const React = require('react');
const ReactDOMServer = require('react-dom/server');
// ⚠️ 重要：在react-router-dom v6中，StaticRouter需要从server版本导入
const { StaticRouter } = require('react-router-dom/server');
const fs = require('fs');
const path = require('path');

// 导入App组件，兼容不同的导出方式
const AppModule = require('../shared/App');
const App = AppModule.default || AppModule;

/**
 * 服务端渲染函数
 * @param {string} url - 请求的URL路径
 * @returns {string} 完整的HTML字符串
 */
function render(url) {
  // 读取HTML模板文件
  // ⚠️ 注意：打包后 __dirname 指向 dist 目录
  // 所以需要从项目根目录开始解析路径
  // 使用 process.cwd() 获取项目根目录（运行npm start时的目录）
  const projectRoot = process.cwd();
  const templatePath = path.resolve(projectRoot, 'public/index.html');
  
  // 检查文件是否存在
  if (!fs.existsSync(templatePath)) {
    throw new Error(`HTML模板文件不存在: ${templatePath}\n请确认项目结构正确，public/index.html 文件存在`);
  }
  
  const template = fs.readFileSync(templatePath, 'utf-8');

  // ========== SSR核心步骤 ==========
  
  // 步骤1: 在服务端创建React应用
  // 使用StaticRouter来处理服务端路由
  // location属性传入当前请求的URL
  const app = React.createElement(
    StaticRouter,
    { location: url },
    React.createElement(App)
  );

  // 步骤2: 将React组件渲染为HTML字符串
  // 这是SSR的关键！在服务端执行React组件，生成HTML
  // 注意：这里生成的HTML是静态的，还没有事件监听器
  const htmlContent = ReactDOMServer.renderToString(app);

  // 步骤3: 将渲染好的HTML内容插入到模板中
  // 替换模板中的占位符
  const html = template
    .replace('<!--SSR_CONTENT-->', htmlContent)
    .replace(
      '<!--SSR_DATA-->',
      `<script>window.__INITIAL_STATE__ = ${JSON.stringify({ url })};</script>`
    );

  // 步骤4: 返回完整的HTML文档
  return html;
}

// 导出渲染函数
// 同时支持 default 和直接导出，确保兼容性
module.exports = render;
module.exports.default = render;

