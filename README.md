# 🐋👑 dsh-golden-crown

把 DeepSeek Harness 侧栏左上角的品牌位换成**戴皇冠的金色鲸鱼**——鲸鱼与「deepseek」字标使用金色渐变，`HARNESS` 徽章改为金底深色字。

![preview](icon.svg)

## 安装

### 在线安装（推荐）

DSH → 设置 → 插件 → 从 URL 安装：

```
github:jindaxia/dsh-golden-crown
```

### 本地安装

```bash
pnpm pack
# 然后在 DSH 设置 → 插件 → 从文件安装 local-dsh-golden-crown-*.tgz
```

## 覆盖范围

| 插槽 | 内容 |
| --- | --- |
| `sidebar.brand.mark` | 金色鲸鱼 + 皇冠 |
| `sidebar.brand.name` | 金色 `deepseek` 字标 + 金底 `HARNESS` 徽章 |

只占用两个 Client 插槽，不修改程序文件。卸载即恢复官方品牌。

## 皇冠设计

皇冠造型采用 [Software Mansion 的 crown-2 图标](https://www.svgrepo.com/svg/505354/crown-2)（MIT 许可），等比例缩放适配鲸鱼头部尺寸。

## 主题

- **深色主题**：亮金渐变（`#FFD75E → #F0B429 → #B87300`），皇冠描边 `#7A5000`
- **浅色主题**：深金渐变（`#C98A00 → #B07400 → #8A5A00`），皇冠描边 `#5C3A00`

通过 CSS 变量和 `[data-ds-dark-theme]` 属性自动切换。

## 开发

```bash
# 修改 artwork.json 中的皇冠/鲸鱼/字标数据
bash tools/py build.py    # 需在 CTF 工作区环境下运行

# 重新生成 client.js + icon.svg
```

## 许可

MIT License。鲸鱼与字标矢量来自 DeepSeek 官方包（品牌用途），皇冠图标来自 [Software Mansion](https://github.com/kamilagraf/react-swm-icon-pack)（MIT）。