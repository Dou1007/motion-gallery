---
name: leona-motion-kit
description: Implement UI motion from Leona Motion Kit by effect ID, name or gallery number. 在 App 或网页中复现 Leona 动效库的指定动效，按复制的调用词、名称或编号查找参数和示例。
---

# Leona Motion Kit

## 选择动效

- 调用词带 ID 时，直接读取本目录下的 `references/<id>.json`。ID 必须是索引中的小写字母、数字和短横线组合。编号随排序变化，同组变体共用编号，以 ID 为准。
- 只给出名称或编号时，查 [动效索引](references/index.md)。同组有多个匹配且无法从需求区分时，列出该组名称供选择。
- 缺少对应文件时说明版本可能过旧，提示从网站更新。不要用同编号的其他效果替代。

## 接入项目

1. 根据当前选中的组件、项目上下文和用户要求确定作用对象。仅在目标不明确时询问。
2. 阅读目标条目的 goalZh / goalEn、params、specZh / specEn 和 code。按 params 的时序、曲线、延迟、锚点和状态变化实现。code 是示例或轨道数据，先检查再适配项目框架。duration 以秒表示预览长度，不等于单次交互时长。
3. 优先保留原布局、样式和文案。按实际容器尺寸换算坐标，避免拉伸文字和图形。预览中的自动循环和复位只用于演示，业务中按真实事件触发。
4. 支持中途反向、重复触发和卸载清理。系统要求减少动态效果时，用静态终态或短淡入替代大幅运动。
5. 验证起止状态、连续操作与不同尺寸，说明修改位置及实际验证结果。
