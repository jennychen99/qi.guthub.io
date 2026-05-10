# 陪伴之旅 v2

三页静态网页：

- `index.html`：首页，今日问候、天气、穿衣、饮食、喝水、睡眠提醒。
- `care.html`：照护页，根据身体状态显示休息、饮食与关心话。
- `settings.html`：设置页，可填写妈妈称呼、城市/区县、作息、饮食偏好、忌口和自定义留言。

## 本地运行

直接双击 `index.html` 可以预览，但更建议使用 VS Code 的 Live Server 插件运行。

## 部署为稳定网址

推荐两种方式：

### GitHub Pages

1. 新建 GitHub 仓库。
2. 上传本文件夹中的全部文件。
3. 在仓库 Settings → Pages 中，选择 `main` 分支和根目录。
4. 保存后等待生成 `github.io` 网址。

### Vercel

1. 新建 GitHub 仓库并上传本项目。
2. 打开 Vercel，Import Project。
3. 选择该仓库。
4. Framework Preset 选 Other 或默认静态站点设置。
5. Deploy。

## 隐私说明

设置页的信息保存在当前浏览器的 localStorage 中，没有自建后端，不会上传到你自己的服务器。天气会调用 Open-Meteo 的地理编码与天气接口，因此建议只填写城市或区县，不填写精确门牌地址。
