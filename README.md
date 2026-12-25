# Motion Gallery

[打开动效预览网站](https://dou1007.github.io/motion-gallery/)

按分类或关键词查找动效，切换视频和图形预览。★ 表示同组有多个变体。进入详情页可查看参数、复制提示词。

本站为静态网站，使用 GitHub Pages 发布。素材和示例的来源见各动效详情页。

## 安装与更新

首页的「复制安装 Skill」可将安装指令交给支持 Skill 的 AI。也可以[下载压缩包](https://dou1007.github.io/motion-gallery/leona-motion-kit.zip)，解压后将 leona-motion-kit 文件夹放入工具支持的 Skill 目录。

维护网站时，修改 data.js 或 catalog.js 后在仓库根目录运行以下命令，然后一起提交目录与安装包。

```powershell
node sync-skill.cjs
Compress-Archive -Path skills/leona-motion-kit -DestinationPath leona-motion-kit.zip -Force
```
