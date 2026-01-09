/**
 * 客户端入口文件
 * 
 * 这个文件在浏览器中执行，负责：
 * 1. 接收服务端渲染好的HTML
 * 2. 进行"水合"（Hydration）操作
 * 3. 为静态HTML添加事件监听器和交互功能
 * 4. 接管后续的路由导航（客户端路由）
 * 
 * 水合（Hydration）是什么？
 * - 服务端渲染的HTML是静态的，没有JavaScript事件监听器
 * - 水合就是在客户端重新渲染React组件，但复用服务端生成的DOM结构
 * - 这样既能享受SSR的SEO和首屏加载优势，又能有完整的交互功能
 */

const React = require('react');
const ReactDOM = require('react-dom/client');
const { BrowserRouter } = require('react-router-dom');
// 导入App组件，兼容不同的导出方式
const AppModule = require('../shared/App');
const App = AppModule.default || AppModule;

/**
 * 客户端渲染函数
 * 这个函数在浏览器中执行，进行水合操作
 */
function hydrate() {
  // 获取服务端渲染的根DOM节点
  const container = document.getElementById('root');

  // ========== 水合（Hydration）核心步骤 ==========
  
  // 步骤1: 创建React根节点
  // 使用hydrateRoot而不是createRoot，因为DOM已经存在
  const root = ReactDOM.hydrateRoot(
    container,
    // 步骤2: 创建客户端React应用
    // 使用BrowserRouter来处理客户端路由
    React.createElement(
      BrowserRouter,
      null,
      React.createElement(App)
    )
  );

  // 步骤3: React会自动比较服务端渲染的HTML和客户端组件
  // 如果匹配，会复用现有DOM，只添加事件监听器
  // 如果不匹配，会发出警告（开发环境）
  
  console.log('✅ 客户端水合完成！React应用已激活');
}

// 等待DOM加载完成后执行水合
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', hydrate);
} else {
  hydrate();
}

