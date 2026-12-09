# superagent-sandbox

A small repository for testing the AGH Superagent plugin end to end: open an issue, let the agent work on a branch, review its pull request.

Run the tests with `npm test` (Node 20 or later).

## 中文使用说明

`src/text.js` 提供两个文本工具函数，按 ES Module 引入即可使用：

```js
import { slugify, wordCount } from './src/text.js'
```

### `slugify(input, separator = '-')`：生成 slug

去掉首尾空白并统一转成小写，只保留 `a-z` 和 `0-9`，其余字符替换为分隔符（默认连字符 `-`，可通过第二个参数指定），再去掉首尾多余的分隔符。数字会保留，纯数字输入也原样返回。

```js
slugify('  Hello World! ')   // 'hello-world'
slugify('Release 2 Beta 10') // 'release-2-beta-10'
slugify('2024')              // '2024'
slugify('Hello World!', '_') // 'hello_world'
```

`separator` 是可选参数，类型为字符串，默认 `'-'`；传入其他值（例如 `'_'` 或 `'.'`）即可改变词与词之间的分隔符，首尾多余的分隔符会被去掉。

注意：目前只保留 ASCII 字母和数字，中文等非 ASCII 字符会被替换掉，例如 `slugify('你好')` 返回空字符串。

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

