/**
 * Webpack客户端构建配置
 * 
 * 这个配置文件用于打包客户端代码（浏览器端运行的代码）
 * 打包后的代码会被注入到HTML中，在浏览器中执行
 */

const path = require('path');

module.exports = {
  // 入口文件：客户端React应用的入口
  entry: './src/client/index.js',
  
  // 输出配置
  output: {
    // 输出文件名
    filename: 'client-bundle.js',
    // 输出目录
    path: path.resolve(__dirname, 'dist'),
    // 公共路径（用于CDN等场景）
    publicPath: '/',
  },
  
  // 模块解析规则
  module: {
    rules: [
      {
        // 匹配所有.js和.jsx文件
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: [
              // 转换ES6+语法
              '@babel/preset-env',
              // 转换JSX语法
              '@babel/preset-react'
            ]
          }
        }
      }
    ]
  },
  
  // 解析配置
  resolve: {
    extensions: ['.js', '.jsx']
  },
  
  // 开发工具：生成source map便于调试
  devtool: 'source-map'
};

