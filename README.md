# Roomie Design Component Library

Roomie Design 是一个基于 Ant Design 和 Tailwind CSS 封装的 React 组件库，旨在提供高可用、易扩展的 UI 组件。

## 🛠️ 开发者指南

如果你是第一次参与本项目开发，请按照以下步骤配置环境。

### 环境要求
*   **Node.js**: 推荐 `v18.x` 或更高版本。
*   **Package Manager**: 推荐使用 `pnpm`。

### 快速开始

1.  **安装依赖**
    ```bash
    pnpm install
    # 或者使用 npm
    npm install
    ```

2.  **启动开发预览**
    本项目使用 **Storybook** 进行组件开发和预览。
    ```bash
    pnpm run storybook
    ```
    启动后访问 [http://localhost:6006](http://localhost:6006) 即可查看组件库。

3.  **创建新组件**
    在 `src/components` 下创建新文件夹，并按照以下结构组织：
    - `index.tsx`: 组件源码
    - `[ComponentName].stories.tsx`: Storybook 预览配置

### 构建命令

*   **构建库文件**: `pnpm run build` (产物在 `dist` 目录)
*   **构建文档静态页**: `pnpm run build-storybook` (产物在 `storybook-static` 目录)

## 🎨 样式规范
本项目深度集成 Tailwind CSS。所有组件样式优先使用 Tailwind Utility Classes 编写。全局样式定义在 `src/styles/index.css`。

## 📄 许可证
Internal Project.
