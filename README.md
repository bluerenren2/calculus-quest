# 高数远征 · Calculus Quest

把高数，玩明白。面向中国《高等数学》上册常见教学顺序的一元微积分闯关游戏。

## 第一版可以玩什么

- 4 个区域、12 个关卡、36 个任务：极限之森、导数山脊、微分峡谷、积分星原。
- 24 道附思路与解析的选择题，以及 12 个可操作的函数实验。
- 实验包含逼近可去间断点、观察重要极限、趋向无穷远、校准切线、寻找极值、细分黎曼矩形。
- 顺序解锁、三星评价、经验等级、9 枚成就、每日挑战、错题重做。
- 进度保存在当前浏览器的 localStorage；无需注册，无服务器、追踪或第三方脚本。
- 支持手机与桌面，键盘操作和减少动画的系统偏好。

首版聚焦核心概念，尚未覆盖上册所有内容；如数列极限的严格证明、高阶导数、更多积分技巧及微分方程可继续扩展。

## 本地运行

直接双击 `index.html` 即可玩。建议使用本地服务器获得稳定的存档来源：

```sh
node server.cjs
```

打开 http://127.0.0.1:4173 。需要 Node.js 20 或更高版本，不需要安装任何依赖。

```sh
node --test tests/engine.test.cjs
```

## GitHub Pages 发布

仓库预期名称为 `calculus-quest`，默认分支为 `main`。

1. 在 GitHub 创建仓库，把本目录推送至 `main`。
2. 仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
3. 在 **Actions → Verify and deploy game → Run workflow** 运行部署，或再次推送代码。
4. 等待部署任务成功后，以任务输出的 `page_url` 为准打开网页。

已配置工作流：每次主分支推送先验证判定逻辑，再仅上传游戏必需的静态文件。未启用 Pages 前，部署任务可能报错；源码与本地游戏不受影响。

## 扩充游戏

| 文件 | 用途 |
| --- | --- |
| `questions.js` | 区域、关卡、题库、提示与数学解析 |
| `engine.js` | 实验数值判定、评分与主线解锁的纯函数 |
| `app.js` | 地图、实验 SVG、对话框、进度、错题、成就 |
| `style.css` | 响应式界面与配色 |
| `tests/engine.test.cjs` | 可解性、边界、黎曼和、评分与防重复刷经验检查 |

每关由两道 `quiz` 与一道 `experiment` 组成。每个任务必须有独立 ID。扩大总关卡数量时，还需同步调整地图、进度上限与成就条件；当前 UI 以 4×3 关卡为设计。

星级：零失误且未用提示为 3 星；失误不超过 2 次为 2 星；其余为 1 星。每关完成获得 60 XP，加每颗星 20 XP；重玩仅在提高历史星数时补足差额。

## 设计参考与来源

- [TrueExponential](https://github.com/angarg12/TrueExponential)：已阅读其 README，借鉴“让玩家操作并观察数学增长规律”的教育设计思路。本项目未复制其代码、题库或美术。
- [PhET Calculus Grapher](https://phet.colorado.edu/en/simulations/calculus-grapher)：可作为后续图像交互设计的进一步参考。
- [Derivative Clicker](https://gzgreg.github.io/DerivativeClicker/)：可作为后续增量式数学成长系统的进一步参考。

本项目的中文题目、解析、界面、SVG 地图和程序独立编写；没有搬运商业游戏素材。数学表达使用原生字符与 SVG，无 CDN 依赖。
