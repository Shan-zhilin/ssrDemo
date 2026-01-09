/**
 * 共享的React应用组件
 * 
 * 这个组件既在服务端使用，也在客户端使用
 * 这是SSR架构的关键：代码复用
 * 
 * 注意：
 * - 服务端使用StaticRouter（静态路由）
 * - 客户端使用BrowserRouter（浏览器路由）
 * - 但App组件本身是共享的
 */

const React = require('react');
const { Routes, Route, Link, useParams } = require('react-router-dom');

/**
 * 首页组件
 */
function Home() {
  return (
    <div className="page">
      <h1>🏠 首页</h1>
      <p>这是SSR渲染的首页内容</p>
      <div className="info-box">
        <h2>SSR的优势：</h2>
        <ul>
          <li>✅ SEO友好：搜索引擎可以直接抓取HTML内容</li>
          <li>✅ 首屏加载快：用户立即看到内容，不需要等待JS加载</li>
          <li>✅ 更好的用户体验：特别是对于慢速网络</li>
        </ul>
      </div>
      <nav>
        <Link to="/about">关于我们</Link> | <Link to="/user/123">用户页面</Link>
      </nav>
    </div>
  );
}

/**
 * 关于页面组件
 */
function About() {
  return (
    <div className="page">
      <h1>📖 关于我们</h1>
      <p>这是关于页面的内容</p>
      <div className="info-box">
        <h2>SSR实现原理：</h2>
        <ol>
          <li><strong>服务端渲染</strong>：服务器执行React组件，生成HTML字符串</li>
          <li><strong>发送HTML</strong>：将HTML发送给客户端浏览器</li>
          <li><strong>客户端水合</strong>：浏览器接收HTML后，React重新渲染并"激活"页面</li>
          <li><strong>后续导航</strong>：之后的页面跳转由客户端路由处理（SPA模式）</li>
        </ol>
      </div>
      <nav>
        <Link to="/">返回首页</Link> | <Link to="/user/456">用户页面</Link>
      </nav>
    </div>
  );
}

/**
 * 用户页面组件（动态路由示例）
 */
function User() {
  // 获取URL参数
  const { id } = useParams();
  
  return (
    <div className="page">
      <h1>👤 用户页面</h1>
      <p>用户ID: <strong>{id}</strong></p>
      <div className="info-box">
        <h2>动态路由说明：</h2>
        <p>这个页面展示了SSR如何处理动态路由（/user/:id）</p>
        <p>服务端会根据URL参数渲染对应的内容</p>
      </div>
      <nav>
        <Link to="/">返回首页</Link> | <Link to="/about">关于我们</Link>
      </nav>
    </div>
  );
}

/**
 * 404页面组件
 */
function NotFound() {
  return (
    <div className="page">
      <h1>❌ 404 - 页面未找到</h1>
      <p>抱歉，您访问的页面不存在</p>
      <nav>
        <Link to="/">返回首页</Link>
      </nav>
    </div>
  );
}

/**
 * 主应用组件
 * 定义路由配置
 */
function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>🚀 SSR Demo - 服务端渲染学习示例</h1>
        <nav className="nav">
          <Link to="/">首页</Link>
          <Link to="/about">关于</Link>
          <Link to="/user/123">用户123</Link>
          <Link to="/user/456">用户456</Link>
        </nav>
      </header>
      
      <main className="main">
        {/* 路由配置 */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/user/:id" element={<User />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      
      <footer className="footer">
        <p>SSR Demo - 查看浏览器控制台和网络请求了解SSR工作原理</p>
      </footer>
    </div>
  );
}

// 导出App组件
// 同时支持 default 和直接导出，确保兼容性
module.exports = App;
module.exports.default = App;

