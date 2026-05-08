# 设计工作流

本项目使用 Pencil CLI 辅助设计首页和后续视觉迭代。

## 安装状态

全局命令：

```bash
pencil version
pencil status
```

项目内依赖：

```bash
npm install
npm run design:pencil -- create
```

## 认证

Pencil 生成或编辑设计前需要认证：

```bash
pencil login
```

也可以在自动化环境设置：

```bash
export PENCIL_CLI_KEY="pencil_cli_..."
```

## 生成首页设计

```bash
npm run design:pencil -- create
```

默认输入 prompt：

```text
design/prompts/hans-blog-editorial-home.md
```

默认输出：

```text
design/pencil/hans-blog-home.pen
design/pencil/hans-blog-home.png
```

## 编辑已有设计

```bash
npm run design:pencil -- edit \
  design/pencil/hans-blog-home-v2.pen \
  design/pencil/hans-blog-home-v2.png \
  design/prompts/hans-blog-editorial-home.md \
  design/pencil/hans-blog-home.pen
```

## 约束

- Pencil 用于视觉探索，不直接替代 Astro 源码。
- 设计确认后，再将视觉决策手动落实到 `src/styles`、`src/components` 和 `src/pages`。
- 未认证时脚本会退出，不会创建设计文件。
