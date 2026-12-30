# NTU AI-CoRE ML Top Conference Symposium

Website for the symposium: https://ntu-aicore-symposium.github.io

Static site built with Astro, TypeScript and Tailwind CSS, and hosted on GitHub Pages. All event content lives in YAML files, so a new edition needs no code changes.

- [更新網站內容（給主辦同學）](#更新網站內容給主辦同學)
- [Development](#development)
- [Deployment](#deployment)

## 更新網站內容（給主辦同學）

所有內容都在 `src/content/`，不需要會寫程式：

```
src/content/
  site.yaml                首頁顯示哪一屆、「關於」頁面內文
  events/
    2026/                  每屆一個資料夾，資料夾名稱就是網址（/2026/）
    2027-spring/
      event.yaml           日期、地點、報名、介紹、聯絡方式
      schedule.yaml        議程與論文
      speakers.yaml        講者資料（顯示在議程裡）
      organizers.yaml      主辦團隊與主辦單位
      images/              這一屆的照片
    _template/             新屆別範本，不會公開
```

**沒填的欄位和區塊不會出現在網站上**，所以資訊確認一項、填一項就好，不要填「TBD」。

> [!IMPORTANT]
> 這個 repository 是公開的，刪掉的內容仍會留在歷史紀錄裡。
> **絕對不要放入**報名名單、參加者的電話或 email、尚未公布的個人資料。
> 講者與主辦同學的照片、聯絡方式，請先取得本人同意。

### 怎麼修改

1. 在 GitHub 打開要改的檔案，按右上角的鉛筆圖示。
2. 改完後按 **Commit changes**，選 **Create a new branch** 並建立 pull request。
3. 等自動檢查出現綠色勾勾，再請另一位同學看過並合併到 `main`。
4. 合併後，網站會自動更新。

出現紅色叉叉代表內容有誤，網站不會更新。點 **Details** 可以看到是哪個檔案、哪個欄位有問題。

### YAML 格式重點

- 用空格縮排，不要用 Tab。同一層的欄位要對齊。
- 時間要加引號：`"13:00"`。
- 文字裡有冒號時要加引號：`"CooT: Learning to Coordinate"`。
- 前面有 `#` 的行是註解，不會生效。

中英文分開寫：

```yaml
summary:
  zh: 中文內容
  en: English text
```

兩種語言相同時（例如英文論文標題）寫一次即可。沒有 `en` 時，英文版會顯示中文。英文姓名請由本人提供，不要自行拼音。

### 公布日期與地點

在該屆的 `event.yaml`：

```yaml
date: 2027-01-01
start: "13:00"
end: "18:00"
venue:
  name: { zh: 場地名稱, en: Venue name }
  room: "103"
  mapUrl: https://maps.app.goo.gl/...
```

### 新增講者與論文

先在 `speakers.yaml` 加人。`s01` 是自訂代號，不會顯示：

```yaml
speakers:
  s01:
    name: 王小明
    position: { zh: 電信所 博士生, en: "PhD student, GICE" }
    lab: Robot Learning Lab
    website: https://example.com   # 可省略，填了姓名會變成連結
```

再到 `schedule.yaml` 用代號引用：

```yaml
sessions:
  - start: "13:00"
    end: "14:00"
    type: papers
    title: { zh: 論文分享 Session 1, en: "Paper Talks, Session 1" }
    presentations:
      - title: "Paper Title: With a Subtitle"
        speakers: [s01]
        conference: NeurIPS 2026   # 可省略，確認後再填
        paper: https://arxiv.org/abs/...
```

`type` 可用 `registration`、`opening`、`papers`、`break`、`panel`、`closing`、`party`、`custom`。論壇用 `panel`，並以 `moderators: [s01]`、`panelists: [s02, s03]` 指定主持人與與談人。

### 開放與截止報名

```yaml
status: registration-open
registration:
  url: https://forms.gle/...
  deadline: 2027-01-01
```

報名按鈕只有在 `status` 是 `registration-open` 且有 `url` 時才會出現。截止後改成 `registration-closed`。

### 照片與標誌

照片放進該屆的 `images/`，再用 `./images/檔名.jpg` 引用。建議用正方形、邊長 600 px 以上的 JPG；網站會自動縮圖。上傳前請移除照片中的位置資訊。標誌只使用對方授權的檔案。

### 活動結束後

1. 把 `status` 改成 `completed`，該屆就會出現在歷屆活動頁面。
2. 在 `schedule.yaml` 補上投影片（`slides`）與影片（`video`）連結。

### 新增一屆

1. 複製 `_template/`，改名為例如 `2028-spring`（只用英文小寫、數字和連字號）。
2. 填好 `event.yaml`。`order` 用年份加月份，數字越大越新。
3. 上方選單的「歷屆活動」會自動列出新的一屆，`upcoming` 的會標示「即將公布」。選單名稱可用 `menuLabel` 設定。
4. 準備好在首頁公布時，把 `site.yaml` 的 `currentEdition` 改成新的資料夾名稱。

### 交接清單

- [ ] 在 GitHub 組織 `ntu-aicore-symposium` 把新團隊至少兩人設為 Owner
- [ ] 新團隊實際改一次內容並看到網站更新
- [ ] 上一屆的 `status` 是 `completed`，連結都補齊
- [ ] 更新聯絡方式，確認離開的同學是否同意保留個人資料
- [ ] 新團隊接手後，再移除不再參與者的權限

## Development

Requires Node.js 22.23.4 or newer (`.nvmrc` pins the version used in CI).

```sh
npm ci           # install exactly what the lockfile lists
npm run dev      # http://localhost:4321, updates as you edit
npm test         # type check, build, then check internal links
npm run preview  # serve the built site from dist/
```

| Path | Purpose |
|---|---|
| `src/content.config.ts` | Content schema. Unknown or malformed fields fail the build |
| `src/lib/editions.ts` | Loads editions, resolves speaker IDs, decides which menu items exist |
| `src/lib/i18n.ts` | Interface text in both languages |
| `src/components/`, `src/layouts/` | Page parts; `Header.astro` holds the banner effects |
| `src/pages/[...lang]/` | Each page once; Chinese at `/`, English at `/en/` |
| `src/styles/global.css` | Colours, typography, page and column widths |

To change wording such as menu labels, edit both `zh` and `en` in `src/lib/i18n.ts`.

## Deployment

`.github/workflows/deploy.yml` checks and builds every pull request, and deploys pushes to `main`.

One-time setup: in the repository's **Settings → Pages**, set **Source** to **GitHub Actions**.

### Custom domain

1. Set the domain under **Settings → Pages** and add the DNS records GitHub shows.
2. Replace `https://ntu-aicore-symposium.github.io` in `astro.config.mjs`, `public/robots.txt` and `scripts/check-links.mjs`.

## 2026 archive

Migrated on 2026-12-30 from the [original page](https://sites.google.com/view/ml-top-conference-meet-up/home). The event was then called "Meetup"; this site uses "Symposium" throughout.

Not stated on the original page, so left out here: the conference for each paper, links for six papers, the panel moderator, and official English names. English versions of the 2026 text were written for this site.
