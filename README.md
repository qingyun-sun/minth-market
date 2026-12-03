# minth-market

敏实集团 AI 助手的插件仓库。助手侧边栏「插件市场」只读这个仓库的 `plugins.json`，不连 dsh-market 的公共目录。

- 技能（skill）不放这里，走助手现有的「公司技能」，由公司服务端发布。
- 员工自己的插件和技能，在助手侧边栏的「本地上传」里上传，只保存在本机。

## 目录结构

```
plugins.json              插件目录，市场读的就是它
plugins/<包名>/            从 GitHub 源码转存的插件（原样，附原作者 LICENSE）
Releases                  转存插件的安装包 <包名>-<版本>.tgz
```

助手读的是固定 Release 里的目录：`https://github.com/qingyun-sun/minth-market/releases/download/catalog/plugins.json`。
每次把 `plugins.json` 推到 `main`，GitHub Actions（`.github/workflows/catalog.yml`）会自动把它更新到这个 Release，一分钟内生效。
（公司网络访问不了 raw.githubusercontent.com；jsDelivr 对分支最长缓存 12 小时，所以不用它。）

## 插件从哪里下载

| 条目写法 | 下载来源 |
|---|---|
| `npm` + `minthVersion` | npm 国内镜像，固定装 `minthVersion` 这个测过的版本 |
| `tarball`（本仓库 Release 地址） | 本仓库的 GitHub Release |

## 条目字段

| 字段 | 说明 |
|---|---|
| `name` | 包名，必须和插件 `package.json` 的 `name` 一致 |
| `title` | 显示名称，`zh` / `en` 两版，按助手语言显示 |
| `description` | 一句话说明，`zh` / `en` 两版 |
| `category` | 分类 id，见 `categories`；市场首页按分类分组 |
| `url` | 唯一标识。npm 包填 `https://www.npmjs.com/package/<包名>`；转存的填 `https://github.com/qingyun-sun/minth-market/tree/main/plugins/<包名>` |
| `npm` + `minthVersion` | npm 包名和测过的版本 |
| `tarball` | 转存插件的 Release 附件地址 |

## 上架一个插件

1. **先在助手上试装。** 不兼容的插件会让助手打不开。用「本地上传」上传 `.tgz`，到插件市场安装，关闭并重新打开助手，确认能正常启动。
2. 只上架不会把公司数据发到外部服务的插件。
3. npm 包：在 `plugins.json` 加一条，写 `npm` 和测过的 `minthVersion`。
4. GitHub 源码插件：把仓库打包（`npm pack`），源码放到 `plugins/<包名>/`，在 Release 里新建标签 `<包名>-v<版本>` 并上传 `.tgz`，条目写 `tarball`。
5. 推送到 `main`，在仓库的 Actions 页面确认「publish catalog」运行成功。
