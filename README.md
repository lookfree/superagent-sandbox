# superagent-sandbox

A small repository for testing the AGH Superagent plugin end to end: open an issue, let the agent work on a branch, review its pull request.

Run the tests with `npm test` (Node 20 or later).

## 中文使用说明

`src/text.js` 提供两个文本工具函数，按 ES Module 引入即可使用：

```js
import { slugify, wordCount } from './src/text.js'
```

### `slugify(input)`：生成 slug

去掉首尾空白并统一转成小写，只保留 `a-z`、`0-9` 和汉字，其余字符替换为连字符，再去掉首尾多余的连字符。数字会保留，纯数字输入也原样返回。

```js
slugify('  Hello World! ')   // 'hello-world'
slugify('Release 2 Beta 10') // 'release-2-beta-10'
slugify('2024')              // '2024'
slugify('你好，世界')         // '你好-世界'
slugify('Hello 世界 2024')   // 'hello-世界-2024'
```

注意：非 ASCII 字符中只有汉字会被保留，例如 `slugify('你好')` 返回 `'你好'`，但日文假名等其他文字仍会被替换掉。

### `wordCount(input)`：统计词数

英文等用空格分词的文本按空格计数；中文没有空格，每个汉字算一个词，标点符号不计入。

```js
wordCount('one two  three')  // 3
wordCount('你好世界')         // 4
wordCount('你好，世界。')     // 4
wordCount('Hello 世界 2024') // 4
```

### 运行测试

```bash
npm test
```

需要 Node.js 20 或更高版本。

