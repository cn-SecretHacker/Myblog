# 将项目上传到 GitHub 仓库指南

## 步骤 1: 安装 Git

如果你的系统中还没有安装 Git，请按照以下步骤安装：

1. 访问 [Git 官方网站](https://git-scm.com/downloads)
2. 下载适合你操作系统的 Git 安装包
3. 运行安装程序，按照默认选项完成安装
4. 安装完成后，打开命令提示符或 PowerShell，运行 `git --version` 验证安装是否成功

## 步骤 2: 初始化 Git 仓库

在项目根目录执行以下命令：

```bash
# 初始化 Git 仓库
git init

# 查看当前状态
git status
```

## 步骤 3: 配置 Git 用户名和邮箱

```bash
# 配置全局用户名
git config --global user.name "你的GitHub用户名"

# 配置全局邮箱
git config --global user.email "你的GitHub邮箱"
```

## 步骤 4: 创建 .gitignore 文件

如果项目中还没有 `.gitignore` 文件，创建一个，内容如下：

```gitignore
# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

node_modules
dist
dist-ssr
*.local

# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?
```

## 步骤 5: 添加文件到暂存区

```bash
# 添加所有文件到暂存区
git add .

# 查看暂存状态
git status
```

## 步骤 6: 提交代码

```bash
# 提交代码，添加提交信息
git commit -m "初始化项目，添加个人作品集网站"
```

## 步骤 7: 关联远程仓库

```bash
# 关联到你的 GitHub 仓库
git remote add origin https://github.com/cn-SecretHacker/Myblog.git

# 查看远程仓库信息
git remote -v
```

## 步骤 8: 推送代码到 GitHub

```bash
# 推送到远程仓库的 main 分支
git push -u origin main
```

## 步骤 9: 验证上传结果

1. 打开浏览器，访问你的 GitHub 仓库：https://github.com/cn-SecretHacker/Myblog.git
2. 确认所有文件都已成功上传

## 后续操作

每当你对项目进行修改后，都可以通过以下步骤更新 GitHub 仓库：

```bash
# 添加修改的文件
git add .

# 提交修改
git commit -m "描述你的修改"

# 推送到远程仓库
git push
```

## 常见问题

1. **推送失败，提示权限不足**：
   - 确保你的 GitHub 账号有权限访问该仓库
   - 可能需要输入 GitHub 用户名和密码，或使用 SSH 密钥认证

2. **推送失败，提示分支不存在**：
   - 尝试使用 `git push -u origin master` 或查看远程仓库的默认分支名称

3. **文件没有被添加到暂存区**：
   - 检查 `.gitignore` 文件，确保没有忽略你想要上传的文件
   - 使用 `git add --force` 强制添加被忽略的文件（谨慎使用）

## 注意事项

- 不要上传 `node_modules` 目录，因为它包含大量依赖文件，会使仓库变得很大
- 确保 `dist` 目录已经被 `.gitignore` 忽略，因为它是构建产物
- 定期提交代码，保持仓库的更新
- 使用有意义的提交信息，便于后续查看和管理