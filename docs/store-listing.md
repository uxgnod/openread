# OpenRead Chrome Web Store Release Kit

This kit was prepared for OpenRead `0.2.0` on 2026-07-03. It is based on the current repository implementation, built package shape, and the Chrome Web Store documentation checked on that date.

Official references:

- Chrome Web Store listing fields: https://developer.chrome.com/docs/webstore/cws-dashboard-listing
- Image requirements: https://developer.chrome.com/docs/webstore/images
- Privacy fields: https://developer.chrome.com/docs/webstore/cws-dashboard-privacy
- Test instructions: https://developer.chrome.com/docs/webstore/cws-dashboard-test-instructions
- Publishing flow: https://developer.chrome.com/docs/webstore/publish
- User data FAQ: https://developer.chrome.com/docs/webstore/program-policies/user-data-faq
- Limited Use policy: https://developer.chrome.com/docs/webstore/program-policies/limited-use
- July 2026 policy update notice: https://developer.chrome.com/blog/cws-policy-updates-2026

## Current Product Facts

- Extension name: `OpenRead`
- Current version: `0.2.0`
- Manifest version: Chrome MV3
- Build command: `pnpm build`
- Store zip command: `pnpm zip`
- Store zip path after packaging: `.output/openread-0.2.0-chrome.zip`
- Release copy path, if using the existing release convention: `.output/release/openread-chrome-mv3-v0.2.0.zip`
- Repository homepage: `https://github.com/uxgnod/openread`
- Support URL: `https://github.com/uxgnod/openread/issues`
- Privacy policy URL after this file is pushed to `main`: `https://github.com/uxgnod/openread/blob/main/docs/privacy-policy.md`

OpenRead's single purpose is to translate user-requested web page fragments, selected text, and text input through a user-configured OpenAI-compatible provider for bilingual reading and writing.

## Pre-Submit Checklist

- Run `pnpm test`.
- Run `pnpm type-check`.
- Run `pnpm lint`.
- Run `pnpm build`.
- Run `pnpm zip`.
- Confirm `.output/chrome-mv3/manifest.json` has version `0.2.0`, `manifest_version: 3`, and `default_locale: "en"`.
- Confirm the zip root contains `manifest.json`, `background.js`, `popup.html`, `options.html`, `content-scripts/content.js`, `assets/`, `chunks/`, `icon/`, and `_locales/`.
- Upload `.output/openread-0.2.0-chrome.zip` to the Chrome Developer Dashboard.
- Upload store images from `docs/store-assets/`.
- Use `docs/privacy-policy.md` as the public privacy policy.
- Prepare a temporary review provider key if you want reviewers to test translation without using their own OpenAI-compatible provider.

## Dashboard: Product Details

Use these values in the Store Listing tab.

### Name

```text
OpenRead
```

### Summary

The summary must stay under 132 characters.

```text
Open-source BYOK web translation for careful bilingual reading.
```

### Category

```text
Productivity
```

Reason: OpenRead is a reading and translation workflow tool. Education is also defensible, but Productivity better matches the browser-extension use case.

### Language

Default language:

```text
English
```

Supported manifest locales in this repo:

```text
en, zh_CN, zh_TW, ru, ja, ko, es, fr, de, vi
```

Chrome Web Store localized listing support is tied to `_locales/LOCALE_CODE` directories inside the extension package. The manifest now includes those locale directories, so the dashboard should allow localized descriptions for those locales.

### Official URL

Use only after the publisher has verified a domain in Search Console. Until then, leave this blank or use the GitHub homepage field below.

### Homepage URL

```text
https://github.com/uxgnod/openread
```

### Support URL

```text
https://github.com/uxgnod/openread/issues
```

### Content Rating

```text
Not mature
```

OpenRead does not provide mature content. It translates user-requested pages; the content being translated comes from the user's chosen website.

## Dashboard: English Detailed Description

```text
OpenRead is an open-source browser extension for careful bilingual web reading.

It translates web pages in place, supports quick right-click selection translation, and lets you configure your own OpenAI-compatible provider instead of relying on a bundled subscription service. OpenRead is built for articles, documentation, research pages, technical posts, GitHub READMEs, Substack essays, and other long-form web content where preserving the original context matters.

Key features:

- Translate pages in place with original, translation-only, and bilingual display modes.
- Bring your own OpenAI-compatible /chat/completions provider.
- Choose your Base URL, API key, model, target language, and prompts.
- Translate lazily by visible page fragments instead of sending a whole page at once.
- Translate selected text from the browser right-click menu.
- Keep selection translations in a draggable, pinnable floating card.
- Optionally translate text input to English by pressing space three times in text inputs and textareas.
- Create JSON Site Rules by selecting the page regions you want translated.
- View saved Site Rules from the settings page.
- Save configuration, prompts, provider profiles, Site Rules, and translation cache locally in Chrome.
- Use OpenRead's interface in multiple languages.

Privacy and control:

OpenRead does not run an OpenRead translation server. Provider profiles and API keys are stored locally in chrome.storage.local. When you request a translation, the selected text, page fragment, or input text is sent directly to the OpenAI-compatible provider you configured. You should review the privacy policy and data handling terms of your chosen provider.

OpenRead is early software. Complex pages can still have layout edge cases, missed blocks, or site-specific DOM issues. The project is open source, inspectable, and designed for users who want a reader-owned translation layer for the open web.
```

## Dashboard: Localized Listing Copy

Keep localized metadata consistent with the English feature set. Chrome may warn if a locale claims significantly different capabilities.

### zh_CN

Summary:

```text
开源 BYOK 网页翻译扩展，让外语网页双语阅读更轻松。
```

Description:

```text
OpenRead 是一个开源浏览器扩展，面向需要认真阅读外语网页的人。

它可以在原网页内进行翻译，支持浏览器右键划词翻译，并允许你配置自己的 OpenAI-compatible provider，而不是绑定某个内置翻译服务或订阅套餐。它适合文章、文档、研究资料、技术博客、GitHub README、Substack 文章，以及其他需要保留原始上下文的长内容页面。

主要功能：

- 网页内翻译，支持原文、仅译文、双语三种显示模式。
- 自带 OpenAI-compatible /chat/completions provider。
- 自行配置 Base URL、API key、模型、目标语言和 prompt。
- 按可见页面片段懒翻译，而不是一次性发送整页内容。
- 通过浏览器右键菜单翻译选中文字。
- 划词翻译结果显示在可拖动、可固定的浮窗中。
- 可选输入框三击空格翻译，把 text input 和 textarea 中的内容翻译为英文。
- 通过选择页面区域创建 JSON Site Rules，只翻译真正需要阅读的部分。
- 在设置页查看已保存的 Site Rules。
- 配置、prompt、provider profiles、Site Rules 和翻译缓存保存在 Chrome 本地。
- OpenRead 界面支持多语言。

隐私和控制：

OpenRead 不运行自己的翻译服务器。Provider profiles 和 API key 保存在 chrome.storage.local。本插件只在你请求翻译时，把选中文字、页面片段或输入框内容直接发送到你配置的 OpenAI-compatible provider。你应自行确认所选 provider 的隐私政策和数据处理条款。

OpenRead 仍处于早期阶段。复杂网页可能出现布局边界、漏翻或站点特定 DOM 问题。项目保持开源、可检查、可修改，目标是成为由读者自己掌控的开放网页翻译层。
```

### zh_TW

Summary:

```text
開源 BYOK 網頁翻譯擴充功能，讓外語網頁雙語閱讀更輕鬆。
```

Description:

```text
OpenRead 是一個開源瀏覽器擴充功能，為需要認真閱讀外語網頁的人設計。

它可以在原網頁中翻譯內容，支援右鍵劃詞翻譯，並讓你設定自己的 OpenAI-compatible provider，而不是綁定內建翻譯服務或訂閱方案。OpenRead 適合文章、文件、研究資料、技術文章、GitHub README、Substack 文章，以及其他需要保留原始上下文的長內容頁面。

主要功能：

- 網頁內翻譯，支援原文、僅譯文、雙語三種顯示模式。
- 自帶 OpenAI-compatible /chat/completions provider。
- 自行設定 Base URL、API key、模型、目標語言和 prompt。
- 依可見頁面片段懶翻譯，而不是一次送出整頁內容。
- 使用瀏覽器右鍵選單翻譯選取文字。
- 劃詞翻譯結果顯示在可拖曳、可固定的浮動卡片中。
- 可選輸入框三擊空格翻譯，將 text input 和 textarea 內容翻譯為英文。
- 透過選取頁面區域建立 JSON Site Rules，只翻譯真正需要閱讀的部分。
- 在設定頁查看已儲存的 Site Rules。
- 設定、prompt、provider profiles、Site Rules 和翻譯快取都保存在 Chrome 本機。
- OpenRead 介面支援多種語言。

隱私和控制：

OpenRead 不運行自己的翻譯伺服器。Provider profiles 和 API key 保存在 chrome.storage.local。只有在你要求翻譯時，外掛才會把選取文字、頁面片段或輸入框內容直接送到你設定的 OpenAI-compatible provider。你應自行確認所選 provider 的隱私政策與資料處理條款。

OpenRead 仍是早期軟體。複雜網頁可能有版面邊界、漏翻或特定網站 DOM 問題。專案保持開源、可檢查、可修改，目標是提供由讀者自己掌控的開放網頁翻譯層。
```

### ja

Summary:

```text
オープンソースの BYOK ウェブ翻訳で、快適なバイリンガル読書を。
```

Description:

```text
OpenRead は、バイリンガルでウェブを読むためのオープンソースのブラウザ拡張機能です。

ページ上で直接翻訳し、右クリックによる選択テキスト翻訳に対応し、内蔵の翻訳サービスではなく自分の OpenAI-compatible provider を設定できます。記事、ドキュメント、研究ページ、技術記事、GitHub README、Substack のエッセイなど、元の文脈を保ったまま読みたい長文ページに向いています。

主な機能：

- 原文、翻訳のみ、バイリンガル表示のページ内翻訳。
- 自分の OpenAI-compatible /chat/completions provider を利用。
- Base URL、API key、モデル、翻訳先言語、prompt を設定可能。
- ページ全体を一度に送らず、表示される断片を遅延翻訳。
- 右クリックで選択テキストを翻訳。
- ドラッグと固定ができる浮動翻訳カード。
- 任意で、入力欄や textarea の内容を三回スペースで英語に翻訳。
- JSON Site Rules で翻訳したいページ領域を指定。
- 設定、prompt、Site Rules、翻訳キャッシュは Chrome ローカルに保存。
- OpenRead のインターフェースは複数言語に対応。

プライバシー：

OpenRead は独自の翻訳サーバーを運用しません。API key と provider 設定はローカルに保存されます。翻訳内容は、ユーザーが翻訳を要求したときだけ、設定した provider に直接送信されます。
```

### ko

Summary:

```text
오픈소스 BYOK 웹 번역으로 더 편한 이중 언어 읽기.
```

Description:

```text
OpenRead는 이중 언어 웹 읽기를 위한 오픈소스 브라우저 확장 프로그램입니다.

웹페이지 안에서 바로 번역하고, 오른쪽 클릭 선택 번역을 지원하며, 내장 번역 서비스 대신 사용자가 직접 OpenAI-compatible provider를 설정할 수 있습니다. 원문 맥락을 유지해야 하는 기사, 문서, 연구 페이지, 기술 글, GitHub README, Substack 에세이 같은 긴 웹 콘텐츠에 적합합니다.

주요 기능:

- 원문, 번역만, 이중 언어 표시 모드를 지원하는 페이지 내 번역.
- 사용자가 직접 OpenAI-compatible /chat/completions provider 설정.
- Base URL, API key, 모델, 대상 언어, prompt 설정.
- 전체 페이지를 한 번에 보내지 않고 보이는 조각을 지연 번역.
- 오른쪽 클릭으로 선택한 텍스트 번역.
- 드래그하고 고정할 수 있는 플로팅 번역 카드.
- 선택적으로 입력창과 textarea에서 스페이스를 세 번 눌러 영어로 번역.
- JSON Site Rules로 번역할 페이지 영역 선택.
- 설정, prompt, Site Rules, 번역 캐시는 Chrome 로컬에 저장.
- OpenRead 인터페이스는 여러 언어를 지원.

개인정보:

OpenRead는 자체 번역 서버를 운영하지 않습니다. Provider profiles와 API key는 로컬 Chrome 저장소에 보관됩니다. 번역 콘텐츠는 사용자가 번역을 요청할 때만 설정한 provider endpoint로 직접 전송됩니다.
```

### es

Summary:

```text
Traducción web BYOK de código abierto para una lectura bilingüe fluida.
```

Description:

```text
OpenRead es una extensión de navegador de código abierto para leer la web en dos idiomas.

Traduce páginas dentro del sitio original, permite traducir texto seleccionado desde el menú contextual y te deja configurar tu propio provider OpenAI-compatible en lugar de depender de un servicio de traducción integrado. Está pensada para artículos, documentación, páginas de investigación, publicaciones técnicas, README de GitHub, ensayos de Substack y otros textos largos donde conservar el contexto importa.

Funciones principales:

- Traducción en la página con modos original, solo traducción y bilingüe.
- Configuración BYOK para providers OpenAI-compatible /chat/completions.
- Base URL, API key, modelo, idioma de destino y prompts configurables.
- Traducción diferida por fragmentos visibles, no de toda la página de una vez.
- Traducción de texto seleccionado con clic derecho.
- Tarjeta flotante de traducción, arrastrable y fijable.
- Traducción opcional de inputs a inglés al pulsar espacio tres veces.
- JSON Site Rules para traducir solo regiones seleccionadas de una página.
- Configuración, prompts, Site Rules y caché guardados localmente en Chrome.
- Interfaz de OpenRead disponible en varios idiomas.

Privacidad:

OpenRead no opera un servidor propio de traducción. Los profiles de provider y las API keys se guardan localmente. El contenido se envía directamente al provider que configures solo cuando solicitas una traducción.
```

### fr

Summary:

```text
Traduction web BYOK open source pour une lecture bilingue plus fluide.
```

Description:

```text
OpenRead est une extension de navigateur open source pour lire le web en deux langues.

Elle traduit les pages directement dans leur mise en page d'origine, prend en charge la traduction d'une sélection via le clic droit et vous permet de configurer votre propre provider OpenAI-compatible au lieu de dépendre d'un service de traduction intégré. Elle est conçue pour les articles, la documentation, les pages de recherche, les billets techniques, les README GitHub, les essais Substack et les contenus longs où le contexte est important.

Fonctionnalités principales :

- Traduction dans la page avec modes original, traduction seule et bilingue.
- Configuration BYOK pour les providers OpenAI-compatible /chat/completions.
- Base URL, API key, modèle, langue cible et prompts configurables.
- Traduction paresseuse par fragments visibles, sans envoyer toute la page d'un coup.
- Traduction du texte sélectionné depuis le menu contextuel.
- Carte de traduction flottante, déplaçable et épinglable.
- Traduction optionnelle des champs de saisie vers l'anglais avec trois espaces.
- JSON Site Rules pour traduire seulement certaines régions de page.
- Paramètres, prompts, Site Rules et cache de traduction stockés localement dans Chrome.
- Interface OpenRead disponible en plusieurs langues.

Confidentialité :

OpenRead n'exploite pas de serveur de traduction propre. Les profiles de provider et les API keys restent stockés localement. Le contenu à traduire est envoyé directement au provider configuré uniquement lorsque vous demandez une traduction.
```

### de

Summary:

```text
Open-Source-BYOK-Webübersetzung für entspanntes zweisprachiges Lesen.
```

Description:

```text
OpenRead ist eine Open-Source-Browsererweiterung für zweisprachiges Lesen im Web.

Sie übersetzt Seiten direkt in der ursprünglichen Ansicht, unterstützt Übersetzung markierter Texte per Rechtsklick und lässt dich deinen eigenen OpenAI-compatible provider konfigurieren, statt einen eingebauten Übersetzungsdienst zu nutzen. OpenRead eignet sich für Artikel, Dokumentation, Forschungsseiten, technische Beiträge, GitHub READMEs, Substack-Essays und andere lange Inhalte, bei denen der Kontext wichtig ist.

Hauptfunktionen:

- Übersetzung direkt auf der Seite mit Original-, Übersetzungs- und zweisprachigem Modus.
- BYOK-Konfiguration für OpenAI-compatible /chat/completions provider.
- Konfigurierbare Base URL, API key, Modell, Zielsprache und prompts.
- Verzögerte Übersetzung sichtbarer Fragmente statt kompletter Seiten auf einmal.
- Übersetzung markierter Texte über das Kontextmenü.
- Verschiebbare und fixierbare schwebende Übersetzungskarte.
- Optionale Eingabeübersetzung ins Englische durch dreimaliges Drücken der Leertaste.
- JSON Site Rules, um nur ausgewählte Seitenbereiche zu übersetzen.
- Einstellungen, prompts, Site Rules und Übersetzungscache werden lokal in Chrome gespeichert.
- OpenRead-Oberfläche in mehreren Sprachen.

Datenschutz:

OpenRead betreibt keinen eigenen Übersetzungsserver. Provider profiles und API keys bleiben lokal gespeichert. Übersetzungsinhalte werden nur bei einer Nutzeraktion direkt an den von dir konfigurierten provider gesendet.
```

### ru

Summary:

```text
Open-source BYOK перевод веб-страниц для удобного двуязычного чтения.
```

Description:

```text
OpenRead — это браузерное расширение с открытым исходным кодом для двуязычного чтения в интернете.

Оно переводит страницы прямо в исходной разметке, поддерживает перевод выделенного текста через контекстное меню и позволяет настроить собственный OpenAI-compatible provider вместо встроенного сервиса перевода. OpenRead подходит для статей, документации, исследовательских страниц, технических материалов, GitHub README, эссе Substack и других длинных текстов, где важно сохранить контекст.

Основные возможности:

- Перевод внутри страницы с режимами оригинала, только перевода и двуязычного просмотра.
- BYOK-настройка для OpenAI-compatible /chat/completions provider.
- Настраиваемые Base URL, API key, модель, целевой язык и prompts.
- Ленивый перевод видимых фрагментов вместо отправки всей страницы сразу.
- Перевод выделенного текста через правый клик.
- Плавающая карточка перевода, которую можно перетаскивать и закреплять.
- Опциональный перевод текста в полях ввода на английский по трем нажатиям пробела.
- JSON Site Rules для перевода только выбранных областей страницы.
- Настройки, prompts, Site Rules и кэш переводов хранятся локально в Chrome.
- Интерфейс OpenRead доступен на нескольких языках.

Конфиденциальность:

OpenRead не управляет собственным сервером перевода. Provider profiles и API keys хранятся локально. Текст для перевода отправляется напрямую выбранному provider только тогда, когда пользователь запускает перевод.
```

### vi

Summary:

```text
Tiện ích dịch web BYOK mã nguồn mở cho trải nghiệm đọc song ngữ dễ dàng.
```

Description:

```text
OpenRead là tiện ích trình duyệt mã nguồn mở cho trải nghiệm đọc web song ngữ.

Tiện ích dịch nội dung ngay trong trang gốc, hỗ trợ dịch đoạn văn bản được chọn bằng menu chuột phải, và cho phép bạn cấu hình OpenAI-compatible provider của riêng mình thay vì phụ thuộc vào một dịch vụ dịch tích hợp sẵn. OpenRead phù hợp với bài viết, tài liệu, trang nghiên cứu, bài kỹ thuật, GitHub README, bài Substack và các nội dung dài cần giữ nguyên ngữ cảnh.

Tính năng chính:

- Dịch ngay trong trang với chế độ bản gốc, chỉ bản dịch và song ngữ.
- BYOK với OpenAI-compatible /chat/completions provider.
- Tùy chỉnh Base URL, API key, model, ngôn ngữ đích và prompt.
- Dịch lười theo các mảnh nội dung hiển thị, không gửi cả trang cùng lúc.
- Dịch văn bản được chọn bằng menu chuột phải.
- Thẻ dịch nổi có thể kéo và ghim.
- Tùy chọn dịch nội dung input sang tiếng Anh bằng ba lần nhấn phím cách.
- JSON Site Rules để chỉ dịch những vùng trang đã chọn.
- Cài đặt, prompt, Site Rules và bộ nhớ đệm bản dịch được lưu cục bộ trong Chrome.
- Giao diện OpenRead hỗ trợ nhiều ngôn ngữ.

Quyền riêng tư:

OpenRead không vận hành máy chủ dịch riêng. Provider profiles và API keys được lưu cục bộ. Nội dung cần dịch chỉ được gửi trực tiếp tới provider bạn cấu hình khi bạn yêu cầu dịch.
```

## Dashboard: Graphic Assets

Generate all prepared assets with:

```bash
node scripts/generate-store-assets.mjs
```

Prepared screenshots:

- `docs/store-assets/screenshots/01-page-translation.png`
- `docs/store-assets/screenshots/02-selection-translation.png`
- `docs/store-assets/screenshots/03-provider-settings.png`
- `docs/store-assets/screenshots/04-site-rules.png`
- `docs/store-assets/screenshots/05-input-translation.png`

Prepared promo images:

- `docs/store-assets/promo/small-promo-440x280.png`
- `docs/store-assets/promo/marquee-promo-1400x560.png`

Chrome currently expects screenshots at `1280x800` or `640x400`; this kit uses `1280x800`. The small promo tile is `440x280`; the marquee promo tile is `1400x560`.

Screenshot order:

1. Page translation in place: shows original and translation together, popup controls, provider and progress.
2. Right-click selection translation: shows selected text and the floating translation card.
3. Provider settings: shows BYOK provider setup, local prompts, and provider test feedback.
4. Site Rules: shows selecting page regions and saving deterministic translation rules.
5. Input translation: shows triple-space input translation, completion state, and undo.

Design principle: each screenshot presents one mature-app style feature story with a realistic browser frame, one clear headline, and actual OpenRead UI surfaces. The images are feature-composite screenshots for store presentation; before final submission, compare them with the current UI after any late UI changes.

## Dashboard: Privacy Practices

### Single Purpose

```text
OpenRead translates user-requested web page fragments, selected text, and text input through a user-configured OpenAI-compatible provider for bilingual reading and writing.
```

### Permission Justifications

`storage`

```text
Stores provider profiles, API keys, prompts, target language, interface language, display settings, Site Rules, and a local translation cache in chrome.storage.local.
```

`tabs`

```text
Finds the active tab so the popup and context menu can send user-triggered translation commands to the current page.
```

`activeTab`

```text
Allows OpenRead to act on the page the user is currently viewing after the user clicks the extension popup or context menu.
```

`contextMenus`

```text
Adds a right-click menu item so the user can translate selected text on the current page.
```

`scripting`

```text
Injects the content script on demand when the user requests selection translation and the current page has no active OpenRead receiver yet.
```

`<all_urls>` host permission

```text
Allows OpenRead to translate ordinary web pages, translate selected text, and inspect page regions for Site Rules across the websites where the user chooses to use the extension.
```

### Remote Code Declaration

```text
No. OpenRead does not execute remotely hosted code. It sends translation requests to the user-configured OpenAI-compatible provider endpoint, but executable extension code is bundled in the extension package.
```

### User Data Disclosure

Recommended checkboxes/categories, if the dashboard asks:

- Website content and resources: yes. OpenRead handles visible page fragments and selected text when the user requests translation.
- Form data / user-generated content: yes. If triple-space input translation is enabled and triggered, OpenRead handles the current text input or textarea content.
- Authentication information: yes, if the dashboard considers user-entered API keys authentication information. The API key is stored locally and used only to call the provider configured by the user.
- Web browsing activity: only to the extent necessary for user-facing page translation and Site Rules on the current page. OpenRead should not be described as collecting browsing history.

Data use certification text:

```text
OpenRead uses handled data only to provide the extension's single purpose: user-requested translation for bilingual reading and writing. OpenRead does not sell user data, does not use user data for advertising, does not run analytics in the extension, and does not operate an OpenRead server that receives translation content. Translation content is sent only to the OpenAI-compatible provider endpoint configured by the user.
```

### Privacy Policy URL

```text
https://github.com/uxgnod/openread/blob/main/docs/privacy-policy.md
```

## Dashboard: Test Instructions

Use this if you provide a temporary review provider credential. Replace bracketed values before submission.

```text
OpenRead is a BYOK translation extension. A provider profile is required before translation can be tested.

Temporary review provider:

- Base URL: [REVIEW_BASE_URL, for example https://api.openai.com/v1]
- API key: [REVIEW_API_KEY]
- Model: [REVIEW_MODEL, for example gpt-4o-mini]
- Target language: Simplified Chinese

Test steps:

1. Install the submitted extension.
2. Open the extension options page.
3. In Provider connection, enter the Base URL, API key, model, and target language above.
4. Click Test provider. A success message should appear if the provider responds.
5. Open a normal public web page, such as https://example.com or a public documentation article.
6. Click the OpenRead toolbar icon and choose Translate page. The page should show translated text in place and a progress chip.
7. Select a sentence on the page, right-click, and choose the OpenRead translation menu item. A floating translation card should appear. The card can be pinned and dragged.
8. Open any page with a text input or textarea. Confirm Triple-space input translation is enabled in settings. Type non-English text, then press space three times. The input content should translate to English and show a completion status with Undo.
9. Click Select translation regions from the popup on a normal web page, select one or more content blocks, click Preview, and then Save rule. The settings page can show saved Site Rules.

OpenRead stores provider settings locally in chrome.storage.local. Translation content is sent directly to the configured provider endpoint only when the reviewer triggers translation.
```

If no credential is provided, use this shorter note:

```text
OpenRead is a BYOK extension. Reviewers may use any OpenAI-compatible /chat/completions provider by opening the options page and entering a Base URL, API key, model, and target language. The core UI, settings, Site Rules, and local storage behavior can be inspected without a provider key, but live translation requires a provider.
```

## Dashboard: Distribution

Recommended first submission:

- Visibility: Public, or Trusted testers if you want a private review loop first.
- Pricing: Free.
- Regions: All regions supported by Chrome Web Store, unless the publisher has a specific regional reason to limit distribution.
- In-app purchases: No.
- Payments: No.

For a first public release, consider unchecking automatic publishing during submission so review can complete first and the final publish can be triggered manually.

## Package Contents

Expected zip root after `pnpm zip`:

```text
manifest.json
background.js
popup.html
options.html
assets/
chunks/
content-scripts/content.js
icon/
_locales/
```

Do not upload the repository root. Upload the WXT-generated Chrome zip from `.output/`.

## Release Flow

1. Confirm the version in `package.json` and generated manifest is correct.
2. Run validation:

```bash
pnpm test
pnpm type-check
pnpm lint
pnpm build
pnpm zip
node scripts/generate-store-assets.mjs
```

3. Inspect the package:

```bash
unzip -l .output/openread-0.2.0-chrome.zip
unzip -p .output/openread-0.2.0-chrome.zip manifest.json
```

4. Open the Chrome Developer Dashboard.
5. Add a new item or upload a new package for the existing item.
6. Upload `.output/openread-0.2.0-chrome.zip`.
7. Fill Store Listing with the default English copy and localized descriptions.
8. Upload screenshots and promo images.
9. Fill Privacy fields using the text above.
10. Add the privacy policy URL.
11. Fill Distribution.
12. Fill Test instructions if using a temporary provider credential.
13. Submit for review.
14. Watch review status in the Developer Dashboard.

## Post-Submission

- If the item is rejected for broad permissions, point to the user-facing translation features that require content access and consider whether content script matches can be narrowed in a later release.
- If the item is rejected for data disclosure, update `docs/privacy-policy.md`, the in-product settings text, and the Privacy tab so they all say the same thing.
- If screenshots are rejected, regenerate them without dense text and verify every image is full bleed at the required size.
- Revoke any temporary review provider key after review completes.
