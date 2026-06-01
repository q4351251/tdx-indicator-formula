---
name: hover-display-format
overview: 修改 hover 提示的显示格式，让内容根据主次进行换行显示，而不是一整块显示。主要修改 server/src/server.ts 中的 onHover 处理函数。
todos:
  - id: modify-hover-logic
    content: 修改 server/src/server.ts 的 hover 内容构造逻辑，根据主次进行换行显示
    status: completed
  - id: compile-test
    content: 编译项目，测试 hover 显示效果是否符合预期
    status: completed
    dependencies:
      - modify-hover-logic
---

## 用户需求

修改 hover 提示的显示格式，使其根据内容的主次进行换行显示，而不是将 `documentation` 中的多行内容压缩成一整块显示。

## 当前问题

当前 `server/src/server.ts` 第 255-261 行将 `keyword.documentation` 作为单个字符串整体添加到 hover 的 `contents` 数组，导致包含多行内容（如"返回该周期最高价.\n用法:\nHIGH"）时一整块显示，没有根据主次进行换行。

## 修改目标

1. 将 `keyword.detail`（主要信息）突出显示
2. 将 `keyword.documentation`（次要信息）按行分割，逐行显示
3. 确保 hover 提示显示格式清晰、层次分明

## 技术方案

### 修改文件

- `server/src/server.ts`（第 250-261 行）

### 修改内容

1. **保留 `detail` 的代码块显示**：继续将 `keyword.detail` 作为 `{ language: "plaintext", value: keyword.detail }` 添加到 `contents` 数组，保持主要信息以代码块形式突出显示。

2. **修改 `documentation` 的处理逻辑**：

- 将 `keyword.documentation` 按换行符分割（`split(/\r?\n/)`）
- 过滤空行和仅包含空白字符的行
- 去掉每行首尾空白字符（`trim()`）
- 将每一行作为独立的字符串添加到 `contents` 数组

3. **代码修改示例**：

```typescript
// 构造 hover 内容：detail + documentation
const contents: (string | { language: string; value: string })[] = [];
if (keyword.detail) {
contents.push({ language: "plaintext", value: keyword.detail });
}
if (keyword.documentation) {
// 按换行符分割 documentation，过滤空行，逐行添加
const docLines = keyword.documentation.split(/\r?\n/)
.map(line => line.trim())
.filter(line => line.length > 0);
for (const line of docLines) {
contents.push(line);
}
}
```

### 技术细节

- VS Code 的 hover 机制会对 `contents` 数组的每个元素进行独立渲染，元素之间会自动添加换行，实现根据主次换行的效果。
- `detail` 以代码块形式显示（通过 `{ language: "plaintext", value: ... }`），突出主要信息。
- `documentation` 的每一行作为独立的 Markdown 文本显示，实现逐行展示。

### 修改后效果

- hover 提示中，`detail` 以代码块形式突出显示（主要信息）
- `documentation` 的每一行独立显示，层次分明（次要信息）
- 整体显示更加清晰、易读，符合用户"根据主次进行换行"的需求