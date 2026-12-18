/**
 * Подсветка синтаксиса в блоках <pre><code> на этапе сборки, без сторонних библиотек.
 * Язык угадывается по содержимому (JS/TS, HTML, CSS, shell). Токены оборачиваются
 * в <span class="t-…">, цвета задаются в tokens.css (--syn-*), стили в prose.css.
 */
import { decodeEntities } from './html';

type Rule = [cls: string | null, re: RegExp];

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const JS_KW =
  'abstract|as|async|await|break|case|catch|class|const|continue|debugger|declare|default|delete|do|else|enum|export|extends|finally|for|from|function|get|if|implements|import|in|infer|instanceof|interface|keyof|let|namespace|new|of|private|protected|public|readonly|return|satisfies|set|static|super|switch|throw|try|type|typeof|var|void|while|with|yield';
const JS_LIT = 'true|false|null|undefined|NaN|Infinity|this';
const JS_TYPES = 'string|number|boolean|any|unknown|never|object|symbol|bigint';

const JS: Rule[] = [
  ['com', /\/\/[^\n]*|\/\*[\s\S]*?\*\//y],
  ['str', /`(?:\\[\s\S]|[^\\`])*`|'(?:\\.|[^\\'\n])*'|"(?:\\.|[^\\"\n])*"/y],
  ['num', /\b(?:0[xXbBoO][\da-fA-F_]+|\d[\d_]*(?:\.\d+)?(?:e[+-]?\d+)?n?)\b/y],
  ['kw', new RegExp(`\\b(?:${JS_KW})\\b(?!\\s*:)`, 'y')],
  ['lit', new RegExp(`\\b(?:${JS_LIT})\\b`, 'y')],
  ['type', new RegExp(`\\b(?:${JS_TYPES})\\b|\\b[A-Z][\\w$]*\\b`, 'y')],
  ['fn', /[A-Za-z_$][\w$]*(?=\s*(?:<[^<>()]*>)?\s*\()/y],
  ['prop', /(?<=\.)[A-Za-z_$][\w$]*/y],
  [null, /[A-Za-z_$][\w$]*|\s+/y],
  ['op', /=>|[-+*/%=!<>&|^~?:]+/y],
  ['pun', /[{}()[\];,.]/y],
];

const CSS: Rule[] = [
  ['com', /\/\*[\s\S]*?\*\//y],
  ['str', /'[^'\n]*'|"[^"\n]*"/y],
  ['kw', /@[\w-]+/y],
  ['prop', /--?[\w-]+(?=\s*:(?!:|hover|focus|root|not|has|is|where|nth|first|last|before|after|active|visited))|[a-z-]+(?=\s*:\s*[^;{}\n]*;)/y],
  ['num', /#[\da-fA-F]{3,8}\b|-?\d*\.?\d+(?:px|r?em|%|vh|vw|ch|fr|s|ms|deg|dvh|svh)?\b/y],
  ['fn', /[\w-]+(?=\()/y],
  ['type', /[.#][\w-]+|::?[\w-]+/y],
  [null, /[\w-]+|\s+/y],
  ['pun', /[{}();:,>+~*]/y],
];

const SH: Rule[] = [
  ['com', /(?<=^|\s)#[^\n]*/y],
  ['str', /'[^'\n]*'|"(?:\\.|[^"\n])*"/y],
  ['fn', /(?<=^|[|;&]\s*|^\$\s|^\s+)(?:sudo\s+)?[\w.-]+/my],
  ['kw', /(?<=\s)--?[\w-]+/y],
  [null, /[^\s'"#]+|\s+/y],
];

function tokenize(src: string, rules: Rule[]): string {
  let out = '';
  let i = 0;
  while (i < src.length) {
    let hit = false;
    for (const [cls, re] of rules) {
      re.lastIndex = i;
      const m = re.exec(src);
      if (m && m[0].length) {
        out += cls ? `<span class="t-${cls}">${esc(m[0])}</span>` : esc(m[0]);
        i += m[0].length;
        hit = true;
        break;
      }
    }
    if (!hit) out += esc(src[i++]);
  }
  return out;
}

function html(src: string): string {
  let out = '';
  const re = /<!--[\s\S]*?-->|<\/?[A-Za-z][\w:-]*(?:\s+[^\s=>/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*\s*\/?>/g;
  let last = 0;
  for (const m of src.matchAll(re)) {
    out += esc(src.slice(last, m.index));
    last = m.index! + m[0].length;
    const t = m[0];
    if (t.startsWith('<!--')) { out += `<span class="t-com">${esc(t)}</span>`; continue; }
    const [, open, name, rest, close] = t.match(/^(<\/?)([\w:-]+)([\s\S]*?)(\/?>)$/)!;
    const attrs = rest.replace(/([^\s=]+)(\s*=\s*)?("[^"]*"|'[^']*'|[^\s]+)?/g, (_, a, eq, v) =>
      `\u0001prop\u0002${a}\u0003` + (eq ? esc(eq) : '') + (v ? `\u0001str\u0002${v}\u0003` : ''),
    );
    const attrHtml = esc(attrs).replace(/\u0001(\w+)\u0002([\s\S]*?)\u0003/g, '<span class="t-$1">$2</span>');
    out += `<span class="t-pun">${esc(open)}</span><span class="t-tag">${name}</span>${attrHtml}<span class="t-pun">${esc(close)}</span>`;
  }
  return out + esc(src.slice(last));
}

function detect(src: string): 'js' | 'css' | 'html' | 'sh' | null {
  const s = src.trim();
  if (/^(?:<!--|<!DOCTYPE|<[a-zA-Z])/.test(s) && !/^\s*(import|const|export|function)\b/m.test(s)) return 'html';
  if (/^(?:\$ |(?:sudo )?(?:npm|npx|pnpm|yarn|git|cd|mkdir|node|curl|ls|touch|echo|brew|docker|psql|export)\s)/m.test(s) &&
      !/[;{]\s*$|=>|\bconst\b|\bfunction\b/m.test(s)) return 'sh';
  if (/(?:^|\n)\s*[^{}\n;=()]+\{\s*\n?\s*(?:--)?[a-z-]+\s*:\s*[^;\n]+;/.test(s) && !/=>|\b(const|let|function|return|import)\b/.test(s)) return 'css';
  if (/=>|\b(?:const|let|var|function|return|import|export|class|interface|type|await|console)\b|[;{}]\s*$/m.test(s)) return 'js';
  return null;
}

/** Подсвечивает все <pre><code> без вложенной разметки в HTML раздела. */
export function highlightCode(sectionHtml: string): string {
  return sectionHtml.replace(/<pre><code>([\s\S]*?)<\/code><\/pre>/g, (whole, body: string) => {
    if (/<[a-z/]/i.test(body)) return whole; // уже размечен вручную
    const src = decodeEntities(body);
    const lang = detect(src);
    if (!lang) return whole;
    const out = lang === 'html' ? html(src) : tokenize(src, lang === 'css' ? CSS : lang === 'sh' ? SH : JS);
    return `<pre><code data-lang="${lang}">${out}</code></pre>`;
  });
}
