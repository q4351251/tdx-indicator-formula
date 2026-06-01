import { WebviewView, WebviewViewResolveContext, CancellationToken, Webview, WebviewViewProvider } from 'vscode';
import * as path from "path";
import { keywords, KeywordItem } from './keywordData';

export class TdxHelpWebview implements WebviewViewProvider {
  public static readonly viewId = "tdx-help-view";

  resolveWebviewView(
    webviewView: WebviewView,
    context: WebviewViewResolveContext,
    token: CancellationToken
  ): Thenable<void> | void {
    webviewView.webview.options = {
      enableScripts: true,
      localResourceRoots: [],
    };

    webviewView.webview.html = this.getHtml(webviewView.webview);
  }

  private getHtml(webview: Webview): string {
    // 将关键字数据注入到页面中
    const keywordsJson = JSON.stringify(keywords);

    return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>通达信指标助手</title>
  <style>
    :root {
      --bg: var(--vscode-sideBar-background, #1e1e1e);
      --fg: var(--vscode-foreground, #cccccc);
      --input-bg: var(--vscode-input-background, #3c3c3c);
      --input-fg: var(--vscode-input-foreground, #cccccc);
      --input-border: var(--vscode-input-border, #3c3c3c);
      --btn-bg: var(--vscode-button-background, #0e639c);
      --btn-fg: var(--vscode-button-foreground, #ffffff);
      --hover-bg: var(--vscode-list-hoverBackground, #2a2d2e);
      --active-bg: var(--vscode-list-activeSelectionBackground, #37373d);
      --border: var(--vscode-panel-border, #424242);
      --badge-bg: var(--vscode-badge-background, #4d4d4d);
      --badge-fg: var(--vscode-badge-foreground, #ffffff);
      --link: var(--vscode-textLink-foreground, #3794ff);
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: "Segoe UI", sans-serif;
      font-size: 13px;
      background: var(--bg);
      color: var(--fg);
      height: 100vh;
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }

    /* 搜索区域 */
    .search-box {
      padding: 8px;
      border-bottom: 1px solid var(--border);
      flex-shrink: 0;
    }

    .search-input-wrap {
      display: flex;
      align-items: center;
      background: var(--input-bg);
      border: 1px solid var(--input-border);
      border-radius: 4px;
      padding: 4px 8px;
    }

    .search-icon {
      flex-shrink: 0;
      width: 16px;
      height: 16px;
      margin-right: 6px;
      opacity: 0.6;
    }

    .search-input-wrap input {
      flex: 1;
      background: transparent;
      border: none;
      outline: none;
      color: var(--vscode-input-foreground, #cccccc);
      font-size: 13px;
    }

    .search-input-wrap input::placeholder {
      color: var(--vscode-input-placeholderForeground, #6b6b6b);
    }

    .clear-btn {
      display: none;
      cursor: pointer;
      background: none;
      border: none;
      color: var(--fg);
      font-size: 16px;
      line-height: 1;
      padding: 0 2px;
      opacity: 0.6;
    }

    .clear-btn.show { display: block; }
    .clear-btn:hover { opacity: 1; }

    /* 分类标签栏 */
    .category-bar {
      display: flex;
      flex-wrap: nowrap;
      overflow-x: auto;
      padding: 6px 8px;
      border-bottom: 1px solid var(--border);
      flex-shrink: 0;
      gap: 4px;
    }

    .category-bar::-webkit-scrollbar { height: 0; }

    .cat-btn {
      flex-shrink: 0;
      padding: 2px 10px;
      border: 1px solid var(--border);
      border-radius: 12px;
      background: transparent;
      color: var(--fg);
      font-size: 12px;
      cursor: pointer;
      white-space: nowrap;
      transition: all 0.15s;
    }

    .cat-btn:hover {
      background: var(--hover-bg);
    }

    .cat-btn.active {
      background: var(--btn-bg);
      color: var(--btn-fg);
      border-color: var(--btn-bg);
    }

    /* 关键字列表 */
    .list-area {
      flex: 1;
      overflow-y: auto;
      overflow-x: hidden;
    }

    .list-area::-webkit-scrollbar { width: 6px; }
    .list-area::-webkit-scrollbar-thumb {
      background: var(--vscode-scrollbarSlider-background, #424242);
      border-radius: 3px;
    }

    .kw-item {
      padding: 6px 12px;
      cursor: pointer;
      border-bottom: 1px solid var(--vscode-tree-indentGuidesStroke, rgba(128,128,128,0.2));
      transition: background 0.1s;
    }

    .kw-item:hover {
      background: var(--hover-bg);
    }

    .kw-item.expanded {
      background: var(--active-bg);
    }

    .kw-header {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .kw-label {
      font-weight: 600;
      font-size: 13px;
      color: var(--vscode-symbolIcon-functionForeground, var(--link));
    }

    .kw-detail {
      font-size: 12px;
      color: var(--vscode-descriptionForeground, #999);
    }

    .kw-category {
      margin-left: auto;
      font-size: 11px;
      padding: 1px 6px;
      border-radius: 8px;
      background: var(--badge-bg);
      color: var(--badge-fg);
      flex-shrink: 0;
    }

    /* 详情区域 */
    .kw-doc {
      display: none;
      margin-top: 6px;
      padding: 8px 10px;
      background: var(--vscode-textBlockQuote-background, rgba(100,100,100,0.1));
      border-left: 3px solid var(--link);
      border-radius: 0 4px 4px 0;
      font-size: 12px;
      line-height: 1.6;
      white-space: pre-wrap;
      color: var(--fg);
    }

    .kw-item.expanded .kw-doc {
      display: block;
    }

    .kw-doc .usage-title {
      font-weight: 600;
      margin-top: 6px;
      color: var(--vscode-symbolIcon-variableForeground, var(--link));
    }

    .kw-doc .example {
      color: var(--vscode-textPreformat-foreground, #ce9178);
      margin-top: 4px;
    }

    /* 空状态 */
    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100%;
      color: var(--vscode-descriptionForeground, #999);
      font-size: 13px;
      padding: 20px;
      text-align: center;
    }

    .empty-state .icon { font-size: 32px; margin-bottom: 8px; opacity: 0.5; }

    /* 结果计数 */
    .result-count {
      padding: 4px 12px;
      font-size: 11px;
      color: var(--vscode-descriptionForeground, #999);
      border-bottom: 1px solid var(--border);
      flex-shrink: 0;
    }

    .highlight {
      background: var(--vscode-editor-findMatchHighlightBackground, rgba(255,200,0,0.3));
      border-radius: 2px;
      padding: 0 1px;
    }
  </style>
</head>
<body>
  <div class="search-box">
    <div class="search-input-wrap">
      <svg class="search-icon" viewBox="0 0 16 16" fill="currentColor">
        <path d="M11.742 10.616l-2.77-2.771c.966-1.492.776-3.514-.42-4.71-1.196-1.197-3.218-.986-4.71.42C2.634 4.594.556 6.615 1.99 7.81L.218 10.58a1.001 1.001 0 001.414 1.414l2.77 2.77c-1.165 1.794-.955 3.816.42 4.711 1.196 1.197 3.218.986 4.71-.42.965-.965 2.196-2.606 2.606-4.5l2.77 2.77a1.001 1.001 0 001.414-1.414l-2.77-2.77c1.492-.966 3.514-.776 4.71.42zM5.5 9.5a4 4 0 110-8 4 4 0 010 8z"/>
      </svg>
      <input type="text" id="searchInput" placeholder="搜索关键字..." />
      <button class="clear-btn" id="clearBtn" title="清除">&times;</button>
    </div>
  </div>

  <div class="category-bar" id="categoryBar"></div>
  <div class="result-count" id="resultCount"></div>

  <div class="list-area" id="listArea">
    <div class="empty-state" id="emptyState">
      <div class="icon">&#128270;</div>
      <div>输入关键字名称或说明来搜索</div>
    </div>
  </div>

  <script>
    const KEYWORDS = ${keywordsJson};

    // 获取所有分类
    const categories = ["全部", ...new Set(KEYWORDS.map(k => k.category))];

    let activeCategory = "全部";
    let searchTerm = "";

    const categoryBar = document.getElementById("categoryBar");
    const listArea = document.getElementById("listArea");
    const emptyState = document.getElementById("emptyState");
    const searchInput = document.getElementById("searchInput");
    const clearBtn = document.getElementById("clearBtn");
    const resultCount = document.getElementById("resultCount");

    // 渲染分类标签
    function renderCategories() {
      categoryBar.innerHTML = "";
      categories.forEach(cat => {
        const btn = document.createElement("button");
        btn.className = "cat-btn" + (cat === activeCategory ? " active" : "");
        btn.textContent = cat;
        btn.addEventListener("click", () => {
          activeCategory = cat;
          renderCategories();
          renderList();
        });
        categoryBar.appendChild(btn);
      });
    }

    // 高亮搜索词
    function highlightText(text, term) {
      if (!term) return text;
      const escaped = term.replace(/[.*+?^\${}()|[\\]\\\\]/g, '\\\\\\\\$&');
      const regex = new RegExp(\`(\${escaped})\`, "gi");
      return text.replace(regex, '<span class="highlight">$1</span>');
    }

    // 过滤关键字
    function getFiltered() {
      return KEYWORDS.filter(k => {
        const matchCategory = activeCategory === "全部" || k.category === activeCategory;
        if (!searchTerm) return matchCategory;
        const term = searchTerm.toLowerCase();
        const matchSearch =
          k.label.toLowerCase().includes(term) ||
          k.detail.toLowerCase().includes(term) ||
          k.documentation.toLowerCase().includes(term);
        return matchCategory && matchSearch;
      });
    }

    // 渲染列表
    function renderList() {
      const filtered = getFiltered();
      const term = searchTerm;

      // 更新结果计数
      if (term || activeCategory !== "全部") {
        resultCount.textContent = \`找到 \${filtered.length} 个关键字\`;
        resultCount.style.display = "block";
      } else {
        resultCount.textContent = "";
        resultCount.style.display = "none";
      }

      // 清空列表（保留空状态）
      listArea.innerHTML = "";

      if (filtered.length === 0) {
        const empty = document.createElement("div");
        empty.className = "empty-state";
        empty.innerHTML = term
          ? '<div class="icon">&#128270;</div><div>未找到匹配 "<strong>' + escapeHtml(term) + '</strong>" 的关键字</div>'
          : '<div class="icon">&#128270;</div><div>该分类下暂无关键字</div>';
        listArea.appendChild(empty);
        return;
      }

      filtered.forEach(kw => {
        const item = document.createElement("div");
        item.className = "kw-item";
        item.innerHTML = \`
          <div class="kw-header">
            <span class="kw-label">\${highlightText(kw.label, term)}</span>
            <span class="kw-detail">\${highlightText(kw.detail, term)}</span>
            <span class="kw-category">\${kw.category}</span>
          </div>
          <div class="kw-doc">\${formatDoc(kw.documentation)}</div>
        \`;

        item.addEventListener("click", () => {
          const isExpanded = item.classList.contains("expanded");
          // 先关闭所有
          listArea.querySelectorAll(".kw-item.expanded").forEach(el => el.classList.remove("expanded"));
          if (!isExpanded) {
            item.classList.add("expanded");
          }
        });

        listArea.appendChild(item);
      });
    }

    // 格式化文档内容
    function formatDoc(doc) {
      if (!doc) return "";
      const lines = doc.split("\\n");
      let html = "";
      let inExample = false;
      lines.forEach(line => {
        const trimmed = line.trim();
        if (!trimmed) return;
        if (trimmed.startsWith("用法:")) {
          html += '<div class="usage-title">' + escapeHtml(trimmed) + '</div>';
        } else if (trimmed.startsWith("例如:")) {
          html += '<div class="usage-title">' + escapeHtml(trimmed) + '</div>';
          inExample = true;
        } else if (inExample) {
          html += '<div class="example">' + escapeHtml(trimmed) + '</div>';
        } else {
          html += '<div>' + escapeHtml(trimmed) + '</div>';
        }
      });
      return html;
    }

    function escapeHtml(str) {
      const div = document.createElement("div");
      div.textContent = str;
      return div.innerHTML;
    }

    // 搜索输入
    let debounceTimer;
    searchInput.addEventListener("input", () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        searchTerm = searchInput.value.trim();
        clearBtn.classList.toggle("show", searchTerm.length > 0);
        renderList();
      }, 200);
    });

    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        searchInput.value = "";
        searchTerm = "";
        clearBtn.classList.remove("show");
        renderList();
      }
    });

    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      searchTerm = "";
      clearBtn.classList.remove("show");
      searchInput.focus();
      renderList();
    });

    // 初始化
    renderCategories();
    renderList();
  </script>
</body>
</html>`;
  }
}
