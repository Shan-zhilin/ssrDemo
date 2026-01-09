/**
 * Webpack服务端构建配置
 * 
 * 这个配置文件用于打包服务端代码（Node.js中运行的代码）
 * 打包后的代码会在服务器上执行，用于服务端渲染
 */

const path = require('path');
const nodeExternals = require('webpack-node-externals');

module.exports = {
  // 入口文件：服务端渲染的入口
  entry: './src/server/render.js',
  
  // 目标环境：Node.js
  target: 'node',
  
  // 输出配置
  output: {
    // 输出文件名
    filename: 'server-bundle.js',
    // 输出目录
    path: path.resolve(__dirname, 'dist'),
    // 使用commonjs模块系统（Node.js标准）
    libraryTarget: 'commonjs2'
  },
  
  // 模块解析规则
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: [
              '@babel/preset-env',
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
  
  // 外部依赖：不打包node_modules中的模块
  // 因为这些模块在Node.js环境中已经存在
  externals: [nodeExternals()],
  
  // 开发工具
  devtool: 'source-map'
};

