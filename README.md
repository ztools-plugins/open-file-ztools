# 打开文件插件

一个 ZTools/uTools 插件，用于快速在主流编辑器中打开文件或文件夹。

## 支持的编辑器

| 编辑器 | 关键词 |
|--------|--------|
| VSCode | `vscode`、`code` |
| Cursor | `cursor` |
| TRAE | `trae` |
| Antigravity | `antigravity` |

## 功能

- 支持通过复制文件路径在编辑器中打开
- 支持拖拽文件到插件中打开
- 支持多个文件同时打开
- 支持在 Finder（访达）/ 资源管理器中直接打开当前目录

## 使用方法

### 通过文件路径打开

1. 复制文件路径到剪贴板，或选中文件
2. 呼出输入框
3. 输入对应编辑器关键词（如 `cursor`、`vscode`）
4. 回车确认，文件将在对应编辑器中打开

### 通过 Finder / 资源管理器打开

在 Finder（访达）中打开文件夹时，可直接触发插件，将当前目录在编辑器中打开。

## 注意事项

- 请确保对应编辑器已安装
- VSCode 和 Cursor 需确保 `code` / `cursor` 命令行工具已添加到系统环境变量（`/usr/local/bin/`）
- 通过 Finder 打开目录的功能仅支持 macOS
- 支持 Windows、macOS 和 Linux 系统
