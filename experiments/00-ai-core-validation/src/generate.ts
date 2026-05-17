/**
 * Sprint 00 - AI Core Validation
 *
 * Generates personalized daily meditations for every (persona x scripture) pair,
 * writes each to a markdown file under output/, and produces an index.md.
 *
 * Strategy:
 * - System prompt is large + stable -> cached (saves ~90% on repeated calls)
 * - Today's scripture is per-batch -> cached as part of system block
 * - User context is volatile -> goes in the user message
 *
 * Cost estimate: 8 personas x 5 scriptures = 40 generations
 *   ~5K input tokens (mostly cached after first call) + ~600 output tokens each
 *   Total: < $5 USD on Opus 4.7
 */

import Anthropic from '@anthropic-ai/sdk';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

// ---------- Types ----------

interface Persona {
  id: string;
  name: string;
  life_stage: 'seeker' | 'new-believer' | 'growing' | 'mature' | 'minister';
  recent_moods: string[];
  recent_topics: string[];
  life_situation: string;
}

interface Scripture {
  id: string;
  ref: string;
  text: string;
  theme: string;
}

interface GenerationResult {
  persona: Persona;
  scripture: Scripture;
  output: string;
  usage: {
    input_tokens: number;
    output_tokens: number;
    cache_creation_input_tokens: number;
    cache_read_input_tokens: number;
  };
  latencyMs: number;
}

// ---------- Setup ----------

const client = new Anthropic();

const SYSTEM_PROMPT = readFileSync(join(root, 'prompts/system.md'), 'utf-8');
const personas: Persona[] = JSON.parse(
  readFileSync(join(root, 'data/personas.json'), 'utf-8'),
);
const scriptures: Scripture[] = JSON.parse(
  readFileSync(join(root, 'data/scriptures.json'), 'utf-8'),
);

mkdirSync(join(root, 'output'), { recursive: true });

// ---------- Helpers ----------

function buildUserMessage(persona: Persona, scripture: Scripture): string {
  return `今日金句:
${scripture.text}
—— ${scripture.ref}

用户上下文:
- 信仰阶段: ${persona.life_stage}
- 近期情绪: ${persona.recent_moods.join('、')}
- 近期话题: ${persona.recent_topics.join('、')}
- 生活处境: ${persona.life_situation}

请按 System Prompt 的要求生成个性化默想。`;
}

async function generateOne(
  persona: Persona,
  scripture: Scripture,
): Promise<GenerationResult> {
  const userMessage = buildUserMessage(persona, scripture);
  const t0 = Date.now();

  // Stream because adaptive thinking can take a few seconds; use finalMessage()
  // to collect the full response without handling individual events.
  const stream = client.messages.stream({
    model: 'claude-opus-4-7',
    max_tokens: 2048,
    thinking: { type: 'adaptive' },
    output_config: { effort: 'high' },
    system: [
      {
        type: 'text',
        text: SYSTEM_PROMPT,
        cache_control: { type: 'ephemeral' },
      },
    ],
    messages: [{ role: 'user', content: userMessage }],
  });

  const message = await stream.finalMessage();
  const latencyMs = Date.now() - t0;

  // Extract the text content (skip thinking blocks)
  const output = message.content
    .filter((block): block is Anthropic.TextBlock => block.type === 'text')
    .map((block) => block.text)
    .join('\n')
    .trim();

  return {
    persona,
    scripture,
    output,
    usage: {
      input_tokens: message.usage.input_tokens,
      output_tokens: message.usage.output_tokens,
      cache_creation_input_tokens: message.usage.cache_creation_input_tokens ?? 0,
      cache_read_input_tokens: message.usage.cache_read_input_tokens ?? 0,
    },
    latencyMs,
  };
}

function resultToMarkdown(r: GenerationResult): string {
  return `# ${r.persona.name} × ${r.scripture.ref}

> 输入上下文（评分时请对照）

**今日金句**: ${r.scripture.text} —— ${r.scripture.ref}
**主题**: ${r.scripture.theme}

**画像**: ${r.persona.name} (${r.persona.id})
- 信仰阶段: ${r.persona.life_stage}
- 近期情绪: ${r.persona.recent_moods.join('、')}
- 近期话题: ${r.persona.recent_topics.join('、')}
- 生活处境: ${r.persona.life_situation}

---

## AI 生成默想

${r.output}

---

## 元数据

- 延迟: ${(r.latencyMs / 1000).toFixed(1)} 秒
- 输入 tokens: ${r.usage.input_tokens}（其中 ${r.usage.cache_read_input_tokens} 从缓存读取，${r.usage.cache_creation_input_tokens} 写入缓存）
- 输出 tokens: ${r.usage.output_tokens}

## 评分（评分者填写）

参考 \`evaluation.md\` 中的 7 维度 5 分制：

| 维度 | 分数 (1–5) | 备注 |
|---|---|---|
| 神学准确性（红线，0 = 直接 No-Go） | | |
| 个性化感 | | |
| 温度感 | | |
| 中文自然度 | | |
| 经文连接合理性 | | |
| 长度恰当 | | |
| 整体"愿意每天看吗" | | |

`;
}

function buildIndex(results: GenerationResult[]): string {
  const totalCost = results.reduce((sum, r) => {
    // Opus 4.7 pricing: $5/M input (cached read ~0.1x, write ~1.25x), $25/M output
    const inputCost =
      (r.usage.input_tokens * 5 +
        r.usage.cache_read_input_tokens * 0.5 +
        r.usage.cache_creation_input_tokens * 6.25) /
      1_000_000;
    const outputCost = (r.usage.output_tokens * 25) / 1_000_000;
    return sum + inputCost + outputCost;
  }, 0);

  const avgLatency =
    results.reduce((sum, r) => sum + r.latencyMs, 0) / results.length / 1000;

  const totalCacheRead = results.reduce(
    (s, r) => s + r.usage.cache_read_input_tokens,
    0,
  );
  const totalInput = results.reduce(
    (s, r) =>
      s +
      r.usage.input_tokens +
      r.usage.cache_read_input_tokens +
      r.usage.cache_creation_input_tokens,
    0,
  );
  const cacheHitRate = totalInput > 0 ? (totalCacheRead / totalInput) * 100 : 0;

  const rows = results.map((r) => {
    const filename = `${r.persona.id}_${r.scripture.id}.md`;
    return `| ${r.persona.id} | ${r.persona.name} | ${r.scripture.ref} | [${filename}](./${filename}) |`;
  });

  return `# Sprint 00 输出索引

生成时间: ${new Date().toLocaleString('zh-CN')}
总样本数: ${results.length}
总成本估算: $${totalCost.toFixed(3)} USD
平均延迟: ${avgLatency.toFixed(1)} 秒/条
缓存命中率: ${cacheHitRate.toFixed(1)}%

## 评分流程

1. 内部 3 人独立打开下方每一篇，对照 \`evaluation.md\` 评分
2. 神学顾问审一遍所有"神学准确性"分数 < 5 的样本
3. 整理 5 条最高分 + 5 条最低分，做用户访谈
4. 汇总打分进入决策

## 全部样本

| Persona ID | 画像 | 经文 | 文件 |
|---|---|---|---|
${rows.join('\n')}
`;
}

// ---------- Main ----------

async function main() {
  console.log(`AI Core Validation Sprint - 开始生成`);
  console.log(`  画像: ${personas.length} 个`);
  console.log(`  经文: ${scriptures.length} 段`);
  console.log(`  总样本: ${personas.length * scriptures.length} 条`);
  console.log(`  系统 prompt: ~${SYSTEM_PROMPT.length} 字符`);
  console.log('');

  const results: GenerationResult[] = [];

  for (const persona of personas) {
    for (const scripture of scriptures) {
      process.stdout.write(`[${persona.id} × ${scripture.id}] ... `);
      try {
        const result = await generateOne(persona, scripture);
        results.push(result);
        const cached = result.usage.cache_read_input_tokens > 0 ? '(cached)' : '';
        console.log(`OK ${(result.latencyMs / 1000).toFixed(1)}s ${cached}`);

        const filename = `${persona.id}_${scripture.id}.md`;
        writeFileSync(join(root, 'output', filename), resultToMarkdown(result));
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        console.log(`FAIL ${msg}`);
      }
    }
  }

  writeFileSync(join(root, 'output', 'index.md'), buildIndex(results));

  console.log('');
  console.log(`完成. 共生成 ${results.length} 条样本。`);
  console.log(`查看输出: open ${join(root, 'output', 'index.md')}`);
}

main().catch((err) => {
  console.error('Fatal:', err);
  process.exit(1);
});
