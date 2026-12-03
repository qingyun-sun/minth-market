# minth-market

敏实集团 AI 助手的插件仓库。助手里的「插件市场」只读这个仓库的 `plugins.json`，不连 dsh-market 的公共目录。

- 技能（skill）不放这里，走助手现有的「公司技能」，由公司服务端发布。
- 员工自己的插件和技能，在助手侧边栏的「本地上传」里上传，只保存在本机。

## 目录结构

```
plugins.json              插件目录，市场读的就是它
plugins/<插件名>/          插件源码（运行需要的构建产物也要提交）
Releases                  每个版本一个 <插件名>-<版本>.tgz（npm pack 打出来的）
```

助手通过 jsDelivr 读目录：`https://fastly.jsdelivr.net/gh/qingyun-sun/minth-market@main/plugins.json`
（公司网络访问不了 raw.githubusercontent.com，但能访问 jsDelivr 和 GitHub Release 下载）。

## 发布一个插件

1. **先在助手上试装。** 不兼容的插件会让助手打不开，所以每个插件进仓库前都要先在本机装一遍：
   助手侧边栏「本地上传」→ 上传插件 → 到插件市场「我的上传」里安装 → 重启助手确认正常。
2. 把源码放到 `plugins/<插件名>/`，`package.json` 里的 `name` 就是插件名，并带上 `dsh` 字段。
3. 在插件目录里执行 `npm pack`，得到 `<插件名>-<版本>.tgz`。
4. 在 GitHub 上新建 Release：标签写 `<插件名>-v<版本>`（如 `minth-sample-v0.1.0`），把 `.tgz` 作为附件上传。
5. 在 `plugins.json` 的 `plugins` 里加一条（照着 `minth-sample` 写）：
   - `name`：包名；
   - `url`：`https://github.com/qingyun-sun/minth-market/tree/main/plugins/<插件名>`，**每个插件必须不同**，市场靠它区分插件；
   - `tarball`：第 4 步那个附件的下载地址；
   - `category`、`description`（`zh` / `en`）、`added`。
6. 提交并推送到 `main`，然后打开下面的地址刷新 jsDelivr 缓存（不刷新的话最多要等十几个小时）：
   `https://purge.jsdelivr.net/gh/qingyun-sun/minth-market@main/plugins.json`

升级版本：改 `version`，重新打包、发新 Release，再把 `tarball` 改成新地址。

## 注意

- 插件有其他依赖（`package.json` 的 `dependencies`）时，员工安装时还要能访问 npm。尽量不用依赖，或者把依赖打包进插件。
- `url` 和 `tarball` 都必须指向本仓库；指向别的仓库的条目，市场不会按 Release 安装。
