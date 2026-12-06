import type { LessonVisual } from '@/lib/types/lessonVisual';

export const JS_TRACE_MARKER = '__PINIT_JS_TRACE__:';
export const JS_TRACE_CHUNK_MARKER = '__PINIT_JS_TRACE_CHUNK__:';
export const JS_TRACE_MAX_EVENTS = 150;
export const JS_TRACE_MAX_BYTES = 24 * 1024; // 24 KB cap (well below 100 KB sandbox limit)

const FALLBACK_MESSAGE =
  "Your code changed the names this picture uses, so it shows the lesson's values.";

export interface JsTraceEvent {
  line: number;
  hit: number;
  kind: 'vars' | 'branch' | 'log' | 'render' | 'error';
  vars?: Record<string, unknown>;
  taken?: boolean;
  expr?: string;
  out?: string;
  component?: string;
  html?: string;
  error?: string;
}

export interface JsTraceRenderCapture {
  line?: number;
  component?: string;
  html: string;
}

export interface JsTraceBranchCapture {
  line: number;
  expr: string;
  taken: boolean;
}

export interface JsTraceResult {
  events: JsTraceEvent[];
  outputs: string[];
  renders: JsTraceRenderCapture[];
  branches: JsTraceBranchCapture[];
  varsHistory: Record<string, unknown[]>;
  truncated: boolean;
  error?: string;
}

export interface JsTracerOptions {
  maxEvents?: number;
  maxBytes?: number;
}

export interface ParsedJsStdout {
  cleanStdout: string;
  trace: JsTraceResult | null;
}

export interface ApplyJsTraceResult {
  visual: LessonVisual;
  fallbackNote: string | null;
}

type TokenKind =
  | 'ws'
  | 'comment'
  | 'string'
  | 'template'
  | 'regex'
  | 'ident'
  | 'number'
  | 'punct';

interface JsToken {
  kind: TokenKind;
  text: string;
  start: number;
  end: number;
  line: number;
}

const REGEX_PREV_KEYWORDS = new Set([
  'return',
  'throw',
  'case',
  'delete',
  'void',
  'typeof',
  'await',
  'yield',
  'in',
  'instanceof',
  'of',
  'else',
  'do',
  'new',
]);

const CONTROL_HEAD_KEYWORDS = new Set(['if', 'while', 'for', 'with']);

function isIdentStart(ch: string): boolean {
  return (
    (ch >= 'a' && ch <= 'z') ||
    (ch >= 'A' && ch <= 'Z') ||
    ch === '_' ||
    ch === '$'
  );
}

function isIdentPart(ch: string): boolean {
  return (
    isIdentStart(ch) ||
    (ch >= '0' && ch <= '9')
  );
}

/**
 * Stateful JavaScript lexer handling comments, strings, nested template literals, and regex literals.
 */
function scanJsTokens(code: string): JsToken[] {
  const tokens: JsToken[] = [];
  const len = code.length;
  let i = 0;
  let line = 1;

  // Stack tracking brace context: 'block' vs 'tplExpr'
  const braceStack: Array<{ type: 'block' | 'tplExpr' }> = [];
  // Stack tracking whether each '(' belonged to if/while/for/with
  const parenIsControl: boolean[] = [];

  let prevSig: JsToken | null = null;
  let prevSigEndedControlParen = false;

  const canStartRegex = (): boolean => {
    if (!prevSig) return true;
    if (prevSigEndedControlParen) return true;
    if (prevSig.kind === 'ident') {
      return REGEX_PREV_KEYWORDS.has(prevSig.text);
    }
    if (prevSig.kind === 'punct') {
      const p = prevSig.text;
      return (
        p !== ')' &&
        p !== ']' &&
        p !== '++' &&
        p !== '--'
      );
    }
    return false;
  };

  const countLines = (s: string): number => {
    let n = 0;
    for (let k = 0; k < s.length; k++) {
      if (s.charCodeAt(k) === 10) n++;
    }
    return n;
  };

  const scanTemplateChunk = (startIdx: number, startLine: number, isHead: boolean): void => {
    let j = startIdx;
    let curLine = startLine;
    while (j < len) {
      const ch = code[j];
      if (ch === '\\') {
        if (j + 1 < len) {
          if (code[j + 1] === '\n') curLine++;
          j += 2;
        } else {
          j++;
        }
        continue;
      }
      if (ch === '`') {
        j++;
        const text = code.slice(isHead ? startIdx - 1 : startIdx - 1, j);
        const tok: JsToken = {
          kind: 'template',
          text,
          start: startIdx - 1,
          end: j,
          line: startLine,
        };
        tokens.push(tok);
        prevSig = tok;
        prevSigEndedControlParen = false;
        i = j;
        line = curLine;
        return;
      }
      if (ch === '$' && code[j + 1] === '{') {
        const text = code.slice(startIdx - 1, j + 2);
        const tok: JsToken = {
          kind: 'template',
          text,
          start: startIdx - 1,
          end: j + 2,
          line: startLine,
        };
        tokens.push(tok);
        braceStack.push({ type: 'tplExpr' });
        prevSig = {
          kind: 'punct',
          text: '${',
          start: j,
          end: j + 2,
          line: curLine,
        };
        prevSigEndedControlParen = false;
        i = j + 2;
        line = curLine;
        return;
      }
      if (ch === '\n') curLine++;
      j++;
    }
    // Unterminated template literal
    const text = code.slice(startIdx - 1);
    tokens.push({
      kind: 'template',
      text,
      start: startIdx - 1,
      end: len,
      line: startLine,
    });
    i = len;
    line = curLine;
  };

  while (i < len) {
    const ch = code[i];

    // Whitespace
    if (ch === ' ' || ch === '\t' || ch === '\r' || ch === '\n' || ch === '\f' || ch === '\v') {
      const start = i;
      const startLine = line;
      while (i < len) {
        const c = code[i];
        if (c !== ' ' && c !== '\t' && c !== '\r' && c !== '\n' && c !== '\f' && c !== '\v') break;
        if (c === '\n') line++;
        i++;
      }
      tokens.push({ kind: 'ws', text: code.slice(start, i), start, end: i, line: startLine });
      continue;
    }

    // Line comment
    if (ch === '/' && code[i + 1] === '/') {
      const start = i;
      const startLine = line;
      i += 2;
      while (i < len && code[i] !== '\n') i++;
      tokens.push({ kind: 'comment', text: code.slice(start, i), start, end: i, line: startLine });
      continue;
    }

    // Block comment
    if (ch === '/' && code[i + 1] === '*') {
      const start = i;
      const startLine = line;
      i += 2;
      while (i < len && !(code[i] === '*' && code[i + 1] === '/')) {
        if (code[i] === '\n') line++;
        i++;
      }
      if (i < len) i += 2;
      tokens.push({ kind: 'comment', text: code.slice(start, i), start, end: i, line: startLine });
      continue;
    }

    // String literal
    if (ch === "'" || ch === '"') {
      const quote = ch;
      const start = i;
      const startLine = line;
      i++;
      while (i < len) {
        const c = code[i];
        if (c === '\\') {
          if (i + 1 < len) {
            if (code[i + 1] === '\n') line++;
            i += 2;
          } else {
            i++;
          }
          continue;
        }
        if (c === quote) {
          i++;
          break;
        }
        if (c === '\n') {
          line++;
          break;
        }
        i++;
      }
      const tok: JsToken = {
        kind: 'string',
        text: code.slice(start, i),
        start,
        end: i,
        line: startLine,
      };
      tokens.push(tok);
      prevSig = tok;
      prevSigEndedControlParen = false;
      continue;
    }

    // Template literal start
    if (ch === '`') {
      scanTemplateChunk(i + 1, line, true);
      continue;
    }

    // Regex literal vs '/'
    if (ch === '/' && canStartRegex()) {
      const start = i;
      const startLine = line;
      let j = i + 1;
      let inClass = false;
      let closed = false;
      while (j < len) {
        const c = code[j];
        if (c === '\\') {
          j += 2;
          continue;
        }
        if (c === '[' && !inClass) {
          inClass = true;
        } else if (c === ']' && inClass) {
          inClass = false;
        } else if (c === '/' && !inClass) {
          j++;
          closed = true;
          break;
        } else if (c === '\n') {
          break;
        }
        j++;
      }
      if (closed) {
        while (j < len && isIdentPart(code[j])) j++;
        const tok: JsToken = {
          kind: 'regex',
          text: code.slice(start, j),
          start,
          end: j,
          line: startLine,
        };
        tokens.push(tok);
        prevSig = tok;
        prevSigEndedControlParen = false;
        i = j;
        continue;
      }
    }

    // Closing brace that may resume a template literal
    if (ch === '}') {
      const top = braceStack[braceStack.length - 1];
      if (top && top.type === 'tplExpr') {
        braceStack.pop();
        scanTemplateChunk(i + 1, line, false);
        continue;
      }
      braceStack.pop();
      const tok: JsToken = { kind: 'punct', text: '}', start: i, end: i + 1, line };
      tokens.push(tok);
      prevSig = tok;
      prevSigEndedControlParen = false;
      i++;
      continue;
    }

    if (ch === '{') {
      braceStack.push({ type: 'block' });
      const tok: JsToken = { kind: 'punct', text: '{', start: i, end: i + 1, line };
      tokens.push(tok);
      prevSig = tok;
      prevSigEndedControlParen = false;
      i++;
      continue;
    }

    if (ch === '(') {
      const isCtrl = Boolean(
        prevSig && prevSig.kind === 'ident' && CONTROL_HEAD_KEYWORDS.has(prevSig.text)
      );
      parenIsControl.push(isCtrl);
      const tok: JsToken = { kind: 'punct', text: '(', start: i, end: i + 1, line };
      tokens.push(tok);
      prevSig = tok;
      prevSigEndedControlParen = false;
      i++;
      continue;
    }

    if (ch === ')') {
      const wasCtrl = parenIsControl.pop() || false;
      const tok: JsToken = { kind: 'punct', text: ')', start: i, end: i + 1, line };
      tokens.push(tok);
      prevSig = tok;
      prevSigEndedControlParen = wasCtrl;
      i++;
      continue;
    }

    // Number literal
    if ((ch >= '0' && ch <= '9') || (ch === '.' && code[i + 1] >= '0' && code[i + 1] <= '9')) {
      const start = i;
      const startLine = line;
      while (i < len && (isIdentPart(code[i]) || code[i] === '.')) {
        if ((code[i] === 'e' || code[i] === 'E') && (code[i + 1] === '+' || code[i + 1] === '-')) {
          i += 2;
        } else {
          i++;
        }
      }
      const tok: JsToken = {
        kind: 'number',
        text: code.slice(start, i),
        start,
        end: i,
        line: startLine,
      };
      tokens.push(tok);
      prevSig = tok;
      prevSigEndedControlParen = false;
      continue;
    }

    // Identifier / keyword
    if (isIdentStart(ch)) {
      const start = i;
      const startLine = line;
      i++;
      while (i < len && isIdentPart(code[i])) i++;
      const tok: JsToken = {
        kind: 'ident',
        text: code.slice(start, i),
        start,
        end: i,
        line: startLine,
      };
      tokens.push(tok);
      prevSig = tok;
      prevSigEndedControlParen = false;
      continue;
    }

    // Multi-character operators
    const two = code.slice(i, i + 2);
    const three = code.slice(i, i + 3);
    const four = code.slice(i, i + 4);
    let op = ch;
    if (four === '>>>=') op = four;
    else if (three === '===' || three === '!==' || three === '>>>' || three === '**=' || three === '<<=' || three === '>>=' || three === '&&=' || three === '||=' || three === '??=' || three === '...') {
      op = three;
    } else if (
      two === '=>' ||
      two === '==' ||
      two === '!=' ||
      two === '<=' ||
      two === '>=' ||
      two === '&&' ||
      two === '||' ||
      two === '??' ||
      two === '++' ||
      two === '--' ||
      two === '+=' ||
      two === '-=' ||
      two === '*=' ||
      two === '/=' ||
      two === '%=' ||
      two === '**' ||
      two === '?.'
    ) {
      op = two;
    }
    const tok: JsToken = {
      kind: 'punct',
      text: op,
      start: i,
      end: i + op.length,
      line: line + countLines(op),
    };
    tokens.push(tok);
    prevSig = tok;
    prevSigEndedControlParen = false;
    i += op.length;
  }

  return tokens;
}

const ASSIGN_OPS = new Set([
  '=',
  '+=',
  '-=',
  '*=',
  '/=',
  '%=',
  '**=',
  '<<=',
  '>>=',
  '>>>=',
  '&&=',
  '||=',
  '??=',
]);

const CONTINUATION_START_OPS = new Set([
  '.',
  '?.',
  '[',
  '(',
  '+',
  '-',
  '*',
  '/',
  '%',
  '?',
  ':',
  '&&',
  '||',
  '??',
  '===',
  '!==',
  '==',
  '!=',
  '<',
  '>',
  '<=',
  '>=',
  ',',
]);

const CONTINUATION_END_OPS = new Set([
  '=',
  '+',
  '-',
  '*',
  '/',
  '%',
  '.',
  '?.',
  ',',
  '(',
  '[',
  '{',
  '?',
  ':',
  '&&',
  '||',
  '??',
  '=>',
  'return',
  'throw',
  'typeof',
  'await',
  'new',
]);

function extractBindingNamesFromPattern(
  sigTokens: JsToken[],
  startIdx: number,
  endIdx: number
): string[] {
  const names: string[] = [];
  let i = startIdx;
  while (i < endIdx) {
    const t = sigTokens[i];
    if (t.kind === 'ident') {
      const next = i + 1 < endIdx ? sigTokens[i + 1] : null;
      if (next && next.kind === 'punct' && next.text === ':') {
        // Object destructuring key: skip key name, take value pattern after ':'
        i += 2;
        continue;
      }
      if (!t.text.startsWith('__pin')) {
        names.push(t.text);
      }
      if (next && next.kind === 'punct' && next.text === '=') {
        // Skip default value expression at this nesting level
        let p = 0;
        let b = 0;
        let br = 0;
        i += 2;
        while (i < endIdx) {
          const cur = sigTokens[i];
          if (cur.text === '(') p++;
          else if (cur.text === ')') p--;
          else if (cur.text === '[') b++;
          else if (cur.text === ']') b--;
          else if (cur.text === '{') br++;
          else if (cur.text === '}') br--;
          if (p <= 0 && b <= 0 && br <= 0 && (cur.text === ',' || cur.text === ']' || cur.text === '}')) {
            break;
          }
          i++;
        }
        continue;
      }
    }
    i++;
  }
  return Array.from(new Set(names));
}

function buildCompactPrelude(maxEvents: number, maxBytes: number): string {
  // Single-line prelude (ZERO internal newlines) so original line numbers never shift!
  return (
    `var __pinMaxEv=${maxEvents},__pinMaxBy=${maxBytes},__pinState={events:[],hits:{},truncated:false,flushed:false,error:null},__pinOut=[],__pinRenders=[];` +
    `var __pinOrigLog=console.log,__pinOrigRender=(typeof globalThis!=="undefined"&&typeof globalThis.render==="function")?globalThis.render:(typeof render==="function"?render:null);` +
    `function __pinSer(v,d,seen){` +
    `if(v===undefined)return"__PIN_UNDEF__";` +
    `if(v===null||typeof v==="boolean")return v;` +
    `if(typeof v==="number"){if(Number.isNaN(v))return"__PIN_NaN__";if(v===Infinity)return"__PIN_INF__";if(v===-Infinity)return"__PIN_NINF__";return v;}` +
    `if(typeof v==="bigint")return String(v)+"n";` +
    `if(typeof v==="string")return v.length<=120?v:v.slice(0,120)+"…";` +
    `if(typeof v==="function")return"[Function: "+(v.name||"anonymous")+"]";` +
    `if(typeof v==="symbol")return String(v);` +
    `if(v instanceof Error)return(v.name||"Error")+": "+(v.message||"");` +
    `if(typeof v!=="object")return String(v);` +
    `seen=seen||[];if(seen.indexOf(v)!==-1)return"[Circular]";` +
    `if((d||0)>=3)return Array.isArray(v)?"[Array("+v.length+")]":"[Object]";` +
    `var ns=seen.concat([v]);` +
    `if(Array.isArray(v)){var out=[],lim=Math.min(v.length,20);for(var i=0;i<lim;i++)out.push(__pinSer(v[i],(d||0)+1,ns));return out;}` +
    `if(typeof Set!=="undefined"&&v instanceof Set){var sOut=[],si=0;v.forEach(function(item){if(si++<12)sOut.push(__pinSer(item,(d||0)+1,ns));});return{__set:sOut};}` +
    `if(typeof Map!=="undefined"&&v instanceof Map){var mOut=[],mi=0;v.forEach(function(val,key){if(mi++<12)mOut.push([__pinSer(key,(d||0)+1,ns),__pinSer(val,(d||0)+1,ns)]);});return{__map:mOut};}` +
    `var keys=Object.keys(v),obj={},kLim=Math.min(keys.length,15);` +
    `for(var k=0;k<kLim;k++){var key=keys[k];if(key.indexOf("__pin")===0)continue;try{obj[key]=__pinSer(v[key],(d||0)+1,ns);}catch(_e){obj[key]="[Unreadable]";}}` +
    `return obj;` +
    `}` +
    `function __pinFmt(a){` +
    `if(typeof a==="string")return a;` +
    `if(a===null||a===undefined)return String(a);` +
    `if(typeof a==="function")return"[Function: "+(a.name||"anonymous")+"]";` +
    `if(typeof a!=="object")return String(a);` +
    `try{return JSON.stringify(__pinSer(a,0,[]));}catch(_e){return String(a);}` +
    `}` +
    `console.log=function(){var args=Array.prototype.slice.call(arguments);try{if(__pinOut.length<150){var line=args.map(__pinFmt).join(" ");__pinOut.push(line.length<=400?line:line.slice(0,400)+"…");}}catch(_e){}return __pinOrigLog.apply(console,args);};` +
    `if(__pinOrigRender){var __pinWrapRender=function(c,p){var res=__pinOrigRender.apply(this,arguments);try{if(__pinRenders.length<20){var nm=typeof c==="function"?(c.name||"Component"):(c&&c.type?(typeof c.type==="function"?(c.type.name||"Component"):String(c.type)):"Element");__pinRenders.push({component:String(nm).slice(0,48),html:String(res||"").slice(0,600)});}}catch(_e){}return res;};try{if(typeof globalThis!=="undefined")globalThis.render=__pinWrapRender;}catch(_e){}}` +
    `function __pinTrace(line,varsObj){if(__pinState.truncated||__pinState.events.length>=__pinMaxEv){__pinState.truncated=true;return;}var h=(__pinState.hits[line]||0)+1;__pinState.hits[line]=h;var ser={};if(varsObj){var ks=Object.keys(varsObj);for(var i=0;i<ks.length;i++){ser[ks[i]]=__pinSer(varsObj[ks[i]],0,[]);}}__pinState.events.push({line:line,hit:h,kind:"vars",vars:ser});}` +
    `function __pinBranch(line,cond,expr){if(!__pinState.truncated&&__pinState.events.length<__pinMaxEv){var h=(__pinState.hits[line]||0)+1;__pinState.hits[line]=h;__pinState.events.push({line:line,hit:h,kind:"branch",taken:Boolean(cond),expr:expr});}else{__pinState.truncated=true;}return cond;}` +
    `function __pinFlush(){if(__pinState.flushed)return;__pinState.flushed=true;try{console.log=__pinOrigLog;if(__pinOrigRender&&typeof globalThis!=="undefined")globalThis.render=__pinOrigRender;}catch(_e){}` +
    `var payload={events:__pinState.events,outputs:__pinOut,renders:__pinRenders,truncated:__pinState.truncated};if(__pinState.error)payload.error=__pinState.error;` +
    `var json=JSON.stringify(payload);` +
    `while(json.length>__pinMaxBy&&payload.events.length>0){payload.events=payload.events.slice(0,Math.floor(payload.events.length*0.6));payload.truncated=true;json=JSON.stringify(payload);}` +
    `if(json.length>__pinMaxBy){payload.renders=payload.renders.slice(0,3).map(function(r){return{component:r.component,html:String(r.html||"").slice(0,160)};});payload.outputs=payload.outputs.slice(0,20);payload.truncated=true;json=JSON.stringify(payload);}` +
    `if(json.length>__pinMaxBy){json=JSON.stringify({events:[],outputs:payload.outputs.slice(0,5),renders:[],truncated:true});}` +
    `var inWorker=typeof WorkerGlobalScope!=="undefined";` +
    `if(!inWorker||json.length<=1800){__pinOrigLog("${JS_TRACE_MARKER}"+json);}else{var cs=1700,tot=Math.ceil(json.length/cs);for(var ci=0;ci<tot;ci++){__pinOrigLog("${JS_TRACE_CHUNK_MARKER}"+ci+"/"+tot+":"+json.slice(ci*cs,(ci+1)*cs));}}}` +
    `try{ `
  );
}

/**
 * Safely instruments compiled ES2022 JavaScript (or plain JS) to trace variables,
 * branch evaluations, console.log outputs, and React render(...) calls without altering semantics.
 */
export function instrumentJsForTrace(
  compiledJs: string,
  options?: JsTracerOptions
): string {
  const maxEvents = Math.min(options?.maxEvents ?? JS_TRACE_MAX_EVENTS, JS_TRACE_MAX_EVENTS);
  const maxBytes = Math.min(options?.maxBytes ?? JS_TRACE_MAX_BYTES, JS_TRACE_MAX_BYTES);

  if (!compiledJs || !compiledJs.trim()) {
    return `${buildCompactPrelude(maxEvents, maxBytes)}}catch(__pinE){__pinState.error=String(__pinE&&__pinE.message?__pinE.message:__pinE);throw __pinE;}finally{__pinFlush();}`;
  }

  // Preserve leading 'use strict'; directive if present
  let prefixDirective = '';
  let bodySource = compiledJs;
  const strictMatch = bodySource.match(/^(\s*['"]use strict['"];?\s*)/);
  if (strictMatch) {
    prefixDirective = strictMatch[1];
    bodySource = bodySource.slice(strictMatch[1].length);
  }

  const allTokens = scanJsTokens(bodySource);
  const sigTokens: JsToken[] = [];
  const allIdxToSigIdx = new Map<number, number>();
  for (let i = 0; i < allTokens.length; i++) {
    const t = allTokens[i];
    if (t.kind !== 'ws' && t.kind !== 'comment') {
      allIdxToSigIdx.set(i, sigTokens.length);
      sigTokens.push(t);
    }
  }

  interface Patch {
    pos: number;
    end?: number;
    insert: string;
  }
  const patches: Patch[] = [];

  // Track braces to distinguish statement blocks vs object/class/switch/destructuring
  const braceIsStmtBlock: boolean[] = [];
  let inSingleControlBody = false;

  const isStmtContext = (): boolean => {
    if (inSingleControlBody) return false;
    if (braceIsStmtBlock.length === 0) return true;
    return braceIsStmtBlock[braceIsStmtBlock.length - 1];
  };

  let parenDepth = 0;
  let bracketDepth = 0;
  let i = 0;

  while (i < sigTokens.length) {
    const tok = sigTokens[i];
    const prev = i > 0 ? sigTokens[i - 1] : null;
    const next = i + 1 < sigTokens.length ? sigTokens[i + 1] : null;

    // 1. Track '(' and ')'
    if (tok.kind === 'punct' && tok.text === '(') {
      parenDepth++;
      i++;
      continue;
    }
    if (tok.kind === 'punct' && tok.text === ')') {
      parenDepth = Math.max(0, parenDepth - 1);
      i++;
      continue;
    }
    if (tok.kind === 'punct' && tok.text === '[') {
      bracketDepth++;
      i++;
      continue;
    }
    if (tok.kind === 'punct' && tok.text === ']') {
      bracketDepth = Math.max(0, bracketDepth - 1);
      i++;
      continue;
    }

    // 2. Track '{' and '}'
    if (tok.kind === 'punct' && tok.text === '{') {
      let isBlock = false;
      if (!prev) {
        isBlock = true;
      } else if (prev.text === '=>') {
        isBlock = true;
      } else if (prev.text === 'else' || prev.text === 'do' || prev.text === 'try' || prev.text === 'finally') {
        isBlock = true;
      } else if (prev.text === ')') {
        // Walk backwards to find matching '('
        let d = 1;
        let pIdx = i - 2;
        while (pIdx >= 0 && d > 0) {
          if (sigTokens[pIdx].text === ')') d++;
          else if (sigTokens[pIdx].text === '(') d--;
          pIdx--;
        }
        const beforeParen = pIdx >= 0 ? sigTokens[pIdx] : null;
        if (
          beforeParen &&
          (beforeParen.text === 'if' ||
            beforeParen.text === 'for' ||
            beforeParen.text === 'while' ||
            beforeParen.text === 'catch' ||
            beforeParen.text === 'with')
        ) {
          isBlock = true;
        } else if (beforeParen && beforeParen.text !== 'switch') {
          // Could be function foo(...) { or method(...) { (exclude switch(...) { )
          const before2 = pIdx - 1 >= 0 ? sigTokens[pIdx - 1] : null;
          if (
            beforeParen.text === 'function' ||
            (before2 && before2.text === 'function') ||
            (before2 && before2.text === '*') ||
            (beforeParen.kind === 'ident' && isStmtContext()) ||
            (beforeParen.kind === 'ident' && braceIsStmtBlock[braceIsStmtBlock.length - 1] === false)
          ) {
            isBlock = true;
          }
        }
      }
      if (isBlock) {
        inSingleControlBody = false;
      }
      braceIsStmtBlock.push(isBlock);
      i++;
      continue;
    }

    if (tok.kind === 'punct' && tok.text === '}') {
      braceIsStmtBlock.pop();
      inSingleControlBody = false;
      i++;
      continue;
    }

    // 3. Detect `if (cond)` branch checks (not `.if`)
    if (
      parenDepth === 0 &&
      bracketDepth === 0 &&
      tok.kind === 'ident' &&
      tok.text === 'if' &&
      (!prev || (prev.text !== '.' && prev.text !== '?.')) &&
      next &&
      next.text === '('
    ) {
      // Find matching ')' for the condition
      let d = 1;
      let j = i + 2;
      while (j < sigTokens.length && d > 0) {
        if (sigTokens[j].text === '(') d++;
        else if (sigTokens[j].text === ')') d--;
        j++;
      }
      const closeParenIdx = j - 1;
      if (closeParenIdx > i + 1) {
        const openTok = sigTokens[i + 1];
        const closeTok = sigTokens[closeParenIdx];
        const rawExpr = bodySource.slice(openTok.end, closeTok.start).trim();
        if (rawExpr.length > 0) {
          const shortExpr = rawExpr.length > 42 ? rawExpr.slice(0, 42) + '…' : rawExpr;
          patches.push({
            pos: openTok.end,
            insert: `__pinBranch(${tok.line},(`,
          });
          patches.push({
            pos: closeTok.start,
            insert: `),${JSON.stringify(shortExpr)})`,
          });
        }
        // Check if body starts without '{'
        const afterParen = closeParenIdx + 1 < sigTokens.length ? sigTokens[closeParenIdx + 1] : null;
        if (afterParen && afterParen.text !== '{') {
          inSingleControlBody = true;
        }
      }
      i++;
      continue;
    }

    // Detect single-statement `else` / `for` / `while` without braces
    if (
      parenDepth === 0 &&
      bracketDepth === 0 &&
      tok.kind === 'ident' &&
      (tok.text === 'else' || tok.text === 'for' || tok.text === 'while') &&
      (!prev || (prev.text !== '.' && prev.text !== '?.'))
    ) {
      if (tok.text === 'else' && next && next.text !== '{' && next.text !== 'if') {
        inSingleControlBody = true;
      } else if ((tok.text === 'for' || tok.text === 'while') && next && next.text === '(') {
        let d = 1;
        let j = i + 2;
        while (j < sigTokens.length && d > 0) {
          if (sigTokens[j].text === '(') d++;
          else if (sigTokens[j].text === ')') d--;
          j++;
        }
        const afterParen = j < sigTokens.length ? sigTokens[j] : null;
        if (afterParen && afterParen.text !== '{') {
          inSingleControlBody = true;
        }
      }
    }

    // 4. Inside statement blocks at parenDepth === 0 && bracketDepth === 0, detect declarations & assignments
    const atStmtBoundary =
      !prev ||
      prev.text === ';' ||
      prev.text === '{' ||
      prev.text === '}' ||
      (prev.line < tok.line &&
        prev.text !== ',' &&
        prev.text !== 'const' &&
        prev.text !== 'let' &&
        prev.text !== 'var' &&
        prev.text !== 'export' &&
        !CONTINUATION_END_OPS.has(prev.text) &&
        !CONTINUATION_START_OPS.has(tok.text));

    if (
      isStmtContext() &&
      parenDepth === 0 &&
      bracketDepth === 0 &&
      atStmtBoundary
    ) {
      // A. const / let / var declaration (possibly preceded by export)
      const isDeclKeyword =
        tok.kind === 'ident' && (tok.text === 'const' || tok.text === 'let' || tok.text === 'var');
      const isExportDecl = prev && prev.kind === 'ident' && prev.text === 'export';

      if (isDeclKeyword && !isExportDecl) {
        const declaredVars: string[] = [];
        let j = i + 1;
        let dParen = 0;
        let dBracket = 0;
        let dBrace = 0;
        let lhsStart = j;
        let inInitializer = false;
        let stmtEndTok: JsToken | null = null;
        let endedWithSemi = false;

        while (j < sigTokens.length) {
          const cur = sigTokens[j];
          if (cur.text === '(') dParen++;
          else if (cur.text === ')') dParen = Math.max(0, dParen - 1);
          else if (cur.text === '[') dBracket++;
          else if (cur.text === ']') dBracket = Math.max(0, dBracket - 1);
          else if (cur.text === '{') dBrace++;
          else if (cur.text === '}') {
            if (dBrace === 0) break;
            dBrace--;
          }

          if (dParen === 0 && dBracket === 0 && dBrace === 0) {
            if (!inInitializer && cur.text === '=') {
              declaredVars.push(...extractBindingNamesFromPattern(sigTokens, lhsStart, j));
              inInitializer = true;
            } else if (cur.text === ',') {
              if (!inInitializer) {
                declaredVars.push(...extractBindingNamesFromPattern(sigTokens, lhsStart, j));
              }
              inInitializer = false;
              lhsStart = j + 1;
            } else if (cur.text === ';') {
              if (!inInitializer) {
                declaredVars.push(...extractBindingNamesFromPattern(sigTokens, lhsStart, j));
              }
              stmtEndTok = cur;
              endedWithSemi = true;
              break;
            } else {
              const nxt = j + 1 < sigTokens.length ? sigTokens[j + 1] : null;
              if (
                nxt &&
                nxt.line > cur.line &&
                !CONTINUATION_END_OPS.has(cur.text) &&
                !CONTINUATION_START_OPS.has(nxt.text)
              ) {
                if (!inInitializer) {
                  declaredVars.push(...extractBindingNamesFromPattern(sigTokens, lhsStart, j + 1));
                }
                stmtEndTok = cur;
                endedWithSemi = false;
                break;
              }
            }
          }
          j++;
        }

        if (!stmtEndTok && j >= sigTokens.length && sigTokens.length > i + 1) {
          if (!inInitializer) {
            declaredVars.push(...extractBindingNamesFromPattern(sigTokens, lhsStart, sigTokens.length));
          }
          stmtEndTok = sigTokens[sigTokens.length - 1];
          endedWithSemi = stmtEndTok.text === ';';
        }

        const uniqueVars = Array.from(new Set(declaredVars)).filter(
          (v) => v && !v.startsWith('__pin')
        );
        if (stmtEndTok && uniqueVars.length > 0) {
          const objExpr = `{${uniqueVars.map((v) => `${v}:${v}`).join(',')}}`;
          patches.push({
            pos: stmtEndTok.end,
            insert: `${endedWithSemi ? '' : ';'}__pinTrace(${tok.line},${objExpr});`,
          });
          i++;
          continue;
        }
      }

      // B. Simple or member assignment or increment/decrement: `ident = ...;`, `ident.prop = ...;`, `ident++;`, `++ident;`
      const isPrefixInc =
        tok.kind === 'punct' &&
        (tok.text === '++' || tok.text === '--') &&
        next &&
        next.kind === 'ident';
      let isMemberAssign = false;
      if (tok.kind === 'ident' && next && (next.text === '.' || next.text === '[')) {
        let mIdx = i + 1;
        let mb = 0;
        while (mIdx < sigTokens.length) {
          const mt = sigTokens[mIdx];
          if (mt.text === '[') mb++;
          else if (mt.text === ']') mb = Math.max(0, mb - 1);
          else if (mb === 0 && mt.text !== '.' && mt.kind !== 'ident') {
            if (ASSIGN_OPS.has(mt.text) || mt.text === '++' || mt.text === '--') {
              isMemberAssign = true;
            }
            break;
          }
          mIdx++;
        }
      }
      const isIdentAssign =
        tok.kind === 'ident' &&
        next &&
        next.kind === 'punct' &&
        (ASSIGN_OPS.has(next.text) || next.text === '++' || next.text === '--');

      if (isPrefixInc || isIdentAssign || isMemberAssign) {
        const varName = isPrefixInc ? next!.text : tok.text;
        if (
          !varName.startsWith('__pin') &&
          varName !== 'console' &&
          varName !== 'globalThis' &&
          varName !== 'this' &&
          varName !== 'super'
        ) {
          let j = i + 1;
          let dParen = 0;
          let dBracket = 0;
          let dBrace = 0;
          let stmtEndTok: JsToken | null = null;
          let endedWithSemi = false;

          while (j < sigTokens.length) {
            const cur = sigTokens[j];
            if (cur.text === '(') dParen++;
            else if (cur.text === ')') dParen = Math.max(0, dParen - 1);
            else if (cur.text === '[') dBracket++;
            else if (cur.text === ']') dBracket = Math.max(0, dBracket - 1);
            else if (cur.text === '{') dBrace++;
            else if (cur.text === '}') {
              if (dBrace === 0) break;
              dBrace--;
            }

            if (dParen === 0 && dBracket === 0 && dBrace === 0) {
              if (cur.text === ';') {
                stmtEndTok = cur;
                endedWithSemi = true;
                break;
              }
              const nxt = j + 1 < sigTokens.length ? sigTokens[j + 1] : null;
              if (
                nxt &&
                nxt.line > cur.line &&
                !CONTINUATION_END_OPS.has(cur.text) &&
                !CONTINUATION_START_OPS.has(nxt.text)
              ) {
                stmtEndTok = cur;
                endedWithSemi = false;
                break;
              }
            }
            j++;
          }
          if (!stmtEndTok && j >= sigTokens.length) {
            stmtEndTok = sigTokens[sigTokens.length - 1];
            endedWithSemi = stmtEndTok.text === ';';
          }
          if (stmtEndTok) {
            patches.push({
              pos: stmtEndTok.end,
              insert: `${endedWithSemi ? '' : ';'}__pinTrace(${tok.line},{${varName}:${varName}});`,
            });
            i++;
            continue;
          }
        }
      }
    }

    if (tok.text === ';') {
      inSingleControlBody = false;
    }

    i++;
  }

  // Apply patches in reverse position order (stable for identical positions by preserving order)
  patches.sort((a, b) => a.pos - b.pos);
  let instrumentedBody = '';
  let cursor = 0;
  for (const p of patches) {
    instrumentedBody += bodySource.slice(cursor, p.pos) + p.insert;
    cursor = p.end ?? p.pos;
  }
  instrumentedBody += bodySource.slice(cursor);

  const prelude = buildCompactPrelude(maxEvents, maxBytes);
  const epilogue = `\n}catch(__pinE){__pinState.error=String(__pinE&&__pinE.message?__pinE.message:__pinE);throw __pinE;}finally{__pinFlush();}`;

  return `${prefixDirective}${prelude}${instrumentedBody}${epilogue}`;
}

function buildVarsHistory(events: JsTraceEvent[]): Record<string, unknown[]> {
  const varsHistory: Record<string, unknown[]> = {};
  const prevVals: Record<string, string> = {};

  for (const ev of events) {
    if (!ev.vars || typeof ev.vars !== 'object') continue;
    for (const [k, val] of Object.entries(ev.vars)) {
      const sig = JSON.stringify(val);
      if (!varsHistory[k]) {
        varsHistory[k] = [val];
        prevVals[k] = sig;
      } else if (prevVals[k] !== sig) {
        varsHistory[k].push(val);
        prevVals[k] = sig;
      }
    }
  }

  return varsHistory;
}

/**
 * Extracts and removes __PINIT_JS_TRACE__ / chunked markers from sandbox stdout.
 */
export function parseJsTraceFromStdout(stdout: string): ParsedJsStdout {
  if (!stdout) {
    return { cleanStdout: '', trace: null };
  }

  const lines = stdout.split('\n');
  const cleanLines: string[] = [];
  let rawJson: string | null = null;
  const chunks = new Map<number, { total: number; data: string }>();

  for (const line of lines) {
    if (line.startsWith(JS_TRACE_MARKER)) {
      rawJson = line.slice(JS_TRACE_MARKER.length);
      continue;
    }
    if (line.startsWith(JS_TRACE_CHUNK_MARKER)) {
      const rest = line.slice(JS_TRACE_CHUNK_MARKER.length);
      const colonIdx = rest.indexOf(':');
      if (colonIdx > 0) {
        const header = rest.slice(0, colonIdx);
        const [idxStr, totalStr] = header.split('/');
        const idx = parseInt(idxStr, 10);
        const total = parseInt(totalStr, 10);
        if (!Number.isNaN(idx) && !Number.isNaN(total)) {
          chunks.set(idx, { total, data: rest.slice(colonIdx + 1) });
          continue;
        }
      }
    }
    cleanLines.push(line);
  }

  if (!rawJson && chunks.size > 0) {
    const first = chunks.values().next().value;
    if (first) {
      const assembled: string[] = [];
      let complete = true;
      for (let i = 0; i < first.total; i++) {
        const part = chunks.get(i);
        if (!part) {
          complete = false;
          break;
        }
        assembled.push(part.data);
      }
      if (complete) {
        rawJson = assembled.join('');
      }
    }
  }

  // Trim trailing empty line caused solely by marker newline if present
  while (cleanLines.length > 0 && cleanLines[cleanLines.length - 1] === '' && rawJson !== null) {
    cleanLines.pop();
    break;
  }

  const cleanStdout = cleanLines.join('\n');
  if (!rawJson) {
    return { cleanStdout, trace: null };
  }

  try {
    const parsed = JSON.parse(rawJson);
    const events: JsTraceEvent[] = Array.isArray(parsed?.events) ? parsed.events : [];
    const outputs: string[] = Array.isArray(parsed?.outputs) ? parsed.outputs : [];
    const renders: JsTraceRenderCapture[] = Array.isArray(parsed?.renders) ? parsed.renders : [];
    const branches: JsTraceBranchCapture[] = events
      .filter((e) => e.kind === 'branch')
      .map((e) => ({
        line: e.line,
        expr: e.expr || '',
        taken: Boolean(e.taken),
      }));

    return {
      cleanStdout,
      trace: {
        events,
        outputs,
        renders,
        branches,
        varsHistory: buildVarsHistory(events),
        truncated: Boolean(parsed?.truncated),
        ...(parsed?.error ? { error: String(parsed.error) } : {}),
      },
    };
  } catch {
    return { cleanStdout, trace: null };
  }
}

export function formatJsTraceValue(val: unknown, asType = false): string {
  if (val === '__PIN_UNDEF__' || val === undefined) return asType ? 'undefined' : 'undefined';
  if (val === null) return asType ? 'null' : 'null';
  if (val === '__PIN_NaN__') return asType ? 'number' : 'NaN';
  if (val === '__PIN_INF__') return asType ? 'number' : 'Infinity';
  if (val === '__PIN_NINF__') return asType ? 'number' : '-Infinity';

  if (asType) {
    if (Array.isArray(val)) return 'array';
    if (typeof val === 'object' && val !== null) {
      if ('__set' in val) return 'Set';
      if ('__map' in val) return 'Map';
      return 'object';
    }
    return typeof val;
  }

  if (typeof val === 'string') {
    return val.length <= 48 ? val : `${val.slice(0, 48)}…`;
  }
  if (typeof val === 'number' || typeof val === 'boolean') {
    return String(val);
  }
  if (Array.isArray(val)) {
    const s = JSON.stringify(val);
    return s.length <= 48 ? s : `[${val.length} items]`;
  }
  if (typeof val === 'object') {
    const s = JSON.stringify(val);
    return s.length <= 48 ? s : `${s.slice(0, 45)}…`;
  }
  return String(val);
}

function collectRequiredVarNames(spec: any): Set<string> {
  const required = new Set<string>();
  const scanObj = (obj: any) => {
    if (!obj || typeof obj !== 'object') return;
    if ('var' in obj && typeof obj.var === 'string') {
      required.add(obj.var);
      return;
    }
    for (const val of Object.values(obj)) {
      if (val && typeof val === 'object') scanObj(val);
    }
  };
  if (Array.isArray(spec?.steps)) {
    for (const s of spec.steps) scanObj(s);
  }
  return required;
}

function resolveBindingFromJsTrace(
  binding: any,
  trace: JsTraceResult,
  outputs: string[]
): { resolved: boolean; value: string } {
  if (!binding || typeof binding !== 'object') {
    return { resolved: false, value: '' };
  }

  if ('out' in binding && typeof binding.out === 'number') {
    const lineIdx = binding.out - 1;
    if (lineIdx >= 0 && lineIdx < outputs.length) {
      return { resolved: true, value: outputs[lineIdx] };
    }
    return { resolved: false, value: '' };
  }

  if ('error' in binding && binding.error === true) {
    if (trace.error) {
      return { resolved: true, value: trace.error };
    }
    return { resolved: false, value: '' };
  }

  if ('var' in binding && typeof binding.var === 'string') {
    const varName = binding.var;
    const asType = binding.as === 'type';
    // Try exact (line, hit) first
    if (typeof binding.line === 'number') {
      const lineEvents = trace.events.filter(
        (e) => e.kind === 'vars' && e.line === binding.line && e.vars && varName in e.vars
      );
      const hit = binding.hit ?? 1;
      const ev = lineEvents[hit - 1];
      if (ev && ev.vars && varName in ev.vars) {
        return { resolved: true, value: formatJsTraceValue(ev.vars[varName], asType) };
      }
    }
    // Fallback by variable history (resilient when student adds/removes blank lines above)
    const history = trace.varsHistory[varName];
    if (history && history.length > 0) {
      const idx = Math.min((binding.hit ?? history.length) - 1, history.length - 1);
      return { resolved: true, value: formatJsTraceValue(history[Math.max(0, idx)], asType) };
    }
    return { resolved: false, value: '' };
  }

  if ('text' in binding && typeof binding.text === 'string') {
    return { resolved: true, value: binding.text };
  }

  return { resolved: false, value: '' };
}

/**
 * Dynamically updates a LessonVisual from a live JS/TS/JSX execution trace.
 * Reused by VisualStage consumers and useLessonEngine on "Run".
 */
export function applyJsTraceToVisual(
  spec: any,
  defaultVisual: LessonVisual,
  traceResult: JsTraceResult | null | undefined,
  rawStdout?: string
): ApplyJsTraceResult {
  if (!spec || !defaultVisual) {
    return { visual: defaultVisual, fallbackNote: null };
  }

  let trace = traceResult ?? null;
  let cleanedStdout = rawStdout ?? '';
  if (!trace && rawStdout) {
    const parsed = parseJsTraceFromStdout(rawStdout);
    trace = parsed.trace;
    cleanedStdout = parsed.cleanStdout;
  }

  const requiredVars = collectRequiredVarNames(spec);
  const outputs =
    trace?.outputs && trace.outputs.length > 0
      ? trace.outputs
      : cleanedStdout
      ? cleanedStdout.split('\n').filter((l) => l.trim().length > 0)
      : [];

  const hasAnyTraceData =
    Boolean(trace && (trace.events.length > 0 || outputs.length > 0 || trace.renders.length > 0));

  if (!hasAnyTraceData) {
    if (requiredVars.size > 0) {
      return {
        visual: { ...(defaultVisual as any), fallbackNote: FALLBACK_MESSAGE },
        fallbackNote: FALLBACK_MESSAGE,
      };
    }
    return { visual: defaultVisual, fallbackNote: null };
  }

  const effectiveTrace: JsTraceResult = trace ?? {
    events: [],
    outputs,
    renders: [],
    branches: [],
    varsHistory: {},
    truncated: false,
  };

  // Verify every required { var } binding symbol still exists in trace
  for (const reqVar of requiredVars) {
    if (!(reqVar in effectiveTrace.varsHistory)) {
      return {
        visual: { ...(defaultVisual as any), fallbackNote: FALLBACK_MESSAGE },
        fallbackNote: FALLBACK_MESSAGE,
      };
    }
  }

  const updated: any = JSON.parse(JSON.stringify(defaultVisual));
  const steps: any[] = Array.isArray(updated.steps) ? updated.steps : [];
  const specSteps: any[] = Array.isArray(spec.steps) ? spec.steps : [];

  for (let sIdx = 0; sIdx < steps.length; sIdx++) {
    const targetStep = steps[sIdx];
    const stepSpec = specSteps[sIdx];
    if (!targetStep || !stepSpec) continue;

    // 1. Update `values` map (boxes, flow, decision-flow, architecture-map, analogy-scene)
    if (targetStep.values && typeof targetStep.values === 'object' && stepSpec.values) {
      const nextValues: Record<string, string> = { ...targetStep.values };
      for (const [k, binding] of Object.entries<any>(stepSpec.values)) {
        if (
          binding &&
          typeof binding === 'object' &&
          ('var' in binding || 'out' in binding || 'error' in binding || 'text' in binding)
        ) {
          const res = resolveBindingFromJsTrace(binding, effectiveTrace, outputs);
          if (res.resolved) nextValues[k] = res.value;
        }
      }
      targetStep.values = nextValues;
    }

    // 1b. Update `types` map (boxes)
    if (targetStep.types && typeof targetStep.types === 'object' && stepSpec.types) {
      const nextTypes: Record<string, string> = { ...targetStep.types };
      for (const [k, binding] of Object.entries<any>(stepSpec.types)) {
        if (
          binding &&
          typeof binding === 'object' &&
          ('var' in binding || 'out' in binding || 'error' in binding || 'text' in binding)
        ) {
          const res = resolveBindingFromJsTrace(binding, effectiveTrace, outputs);
          if (res.resolved) nextTypes[k] = res.value;
        }
      }
      targetStep.types = nextTypes;
    }

    // 2. Update template-specific bound strings
    if (stepSpec.branchLabel && typeof stepSpec.branchLabel === 'object') {
      const res = resolveBindingFromJsTrace(stepSpec.branchLabel, effectiveTrace, outputs);
      if (res.resolved) targetStep.branchLabel = res.value;
    }
    if (stepSpec.packetLabel && typeof stepSpec.packetLabel === 'object') {
      const res = resolveBindingFromJsTrace(stepSpec.packetLabel, effectiveTrace, outputs);
      if (res.resolved) targetStep.packetLabel = res.value;
    }
    if (stepSpec.badges && typeof stepSpec.badges === 'object') {
      const nextBadges = { ...(targetStep.badges || {}) };
      for (const [k, b] of Object.entries<any>(stepSpec.badges)) {
        if (b && typeof b === 'object') {
          const res = resolveBindingFromJsTrace(b, effectiveTrace, outputs);
          if (res.resolved) nextBadges[k] = res.value;
        }
      }
      targetStep.badges = nextBadges;
    }
    if (stepSpec.callout && typeof stepSpec.callout === 'object') {
      const res = resolveBindingFromJsTrace(stepSpec.callout, effectiveTrace, outputs);
      if (res.resolved) targetStep.callout = res.value;
    }
    if (stepSpec.statusBadge && typeof stepSpec.statusBadge === 'object') {
      const res = resolveBindingFromJsTrace(stepSpec.statusBadge, effectiveTrace, outputs);
      if (res.resolved) targetStep.statusBadge = res.value;
    }
    if (stepSpec.throughput && typeof stepSpec.throughput === 'object') {
      const res = resolveBindingFromJsTrace(stepSpec.throughput, effectiveTrace, outputs);
      if (res.resolved) targetStep.throughput = res.value;
    }
    if (stepSpec.transition?.label && typeof stepSpec.transition.label === 'object' && targetStep.transition) {
      const res = resolveBindingFromJsTrace(stepSpec.transition.label, effectiveTrace, outputs);
      if (res.resolved) targetStep.transition.label = res.value;
    }
    if (stepSpec.propsPassed?.value && typeof stepSpec.propsPassed.value === 'object' && targetStep.propsPassed) {
      const res = resolveBindingFromJsTrace(stepSpec.propsPassed.value, effectiveTrace, outputs);
      if (res.resolved) targetStep.propsPassed.value = res.value;
    }
    if (Array.isArray(stepSpec.messages) && Array.isArray(targetStep.messages)) {
      for (let m = 0; m < stepSpec.messages.length; m++) {
        const b = stepSpec.messages[m]?.label;
        if (b && typeof b === 'object' && targetStep.messages[m]) {
          const res = resolveBindingFromJsTrace(b, effectiveTrace, outputs);
          if (res.resolved) targetStep.messages[m].label = res.value;
        }
      }
    }
    if (stepSpec.left?.result && typeof stepSpec.left.result === 'object' && targetStep.left) {
      const res = resolveBindingFromJsTrace(stepSpec.left.result, effectiveTrace, outputs);
      if (res.resolved) targetStep.left.result = res.value;
    }
    if (stepSpec.right?.result && typeof stepSpec.right.result === 'object' && targetStep.right) {
      const res = resolveBindingFromJsTrace(stepSpec.right.result, effectiveTrace, outputs);
      if (res.resolved) targetStep.right.result = res.value;
    }
  }

  // 3. Template-specific live structural reactivity (decision branches, states, React render tree)
  if (updated.template === 'decision-flow' && effectiveTrace.branches.length > 0 && Array.isArray(updated.edges)) {
    const decisionNodes = new Set<string>(
      (updated.nodes || []).filter((n: any) => n.shape === 'decision').map((n: any) => String(n.id))
    );
    const lastBranch = effectiveTrace.branches[effectiveTrace.branches.length - 1];
    // Match edges leaving a decision node whose label corresponds to Yes/True vs No/False
    for (const decId of decisionNodes) {
      const outEdges = (updated.edges as any[]).filter((e) => e.from === decId);
      const matchEdge = outEdges.find((e) => {
        const lbl = String(e.label || '').toLowerCase();
        if (lastBranch.taken) {
          return /^(yes|true|pass|valid|ok|allow)/.test(lbl);
        }
        return /^(no|false|fail|error|reject|deny|retry)/.test(lbl);
      });
      if (matchEdge && steps.length > 0) {
        const targetStep = steps[steps.length - 1];
        targetStep.activeEdge = [matchEdge.from, matchEdge.to];
        targetStep.activeNodeId = matchEdge.to;
        targetStep.branchLabel = matchEdge.label || (lastBranch.taken ? 'True' : 'False');
        targetStep.tones = {
          ...(targetStep.tones || {}),
          [decId]: 'data',
          [matchEdge.to]: lastBranch.taken ? 'ok' : 'error',
        };
      }
    }
  }

  if (updated.template === 'states' && Array.isArray(updated.states) && steps.length > 0) {
    // Check if trace variables/outputs match a state id or label
    const stateIds = new Map<string, string>();
    for (const st of updated.states) {
      if (st?.id) stateIds.set(String(st.id).toLowerCase(), st.id);
      if (st?.label) stateIds.set(String(st.label).toLowerCase(), st.id);
    }
    const candidateValues: string[] = [];
    for (const [k, hist] of Object.entries(effectiveTrace.varsHistory)) {
      if (/(state|status|phase|mode|stage)/i.test(k) && hist.length > 0) {
        candidateValues.push(String(hist[hist.length - 1]).toLowerCase());
      }
    }
    for (const cand of candidateValues) {
      const matchedStateId = stateIds.get(cand);
      if (matchedStateId) {
        const lastStep = steps[steps.length - 1];
        if (lastStep.currentState !== matchedStateId) {
          lastStep.transition = {
            from: lastStep.currentState,
            to: matchedStateId,
            label: lastStep.transition?.label || cand,
          };
          lastStep.currentState = matchedStateId;
        }
        break;
      }
    }
  }

  if (updated.template === 'component-tree' && effectiveTrace.renders.length > 0 && steps.length > 0) {
    const latestRender = effectiveTrace.renders[effectiveTrace.renders.length - 1];
    const lastStep = steps[steps.length - 1];
    const nodes: any[] = lastStep.nodes || updated.nodes || [];
    const matchingNode = nodes.find(
      (n) =>
        latestRender.component &&
        (n.id.toLowerCase() === latestRender.component.toLowerCase() ||
          n.name.toLowerCase().includes(latestRender.component.toLowerCase()))
    );
    if (matchingNode) {
      lastStep.activeId = matchingNode.id;
      lastStep.reRenderingIds = Array.from(
        new Set([...(lastStep.reRenderingIds || []), matchingNode.id])
      );
      if (lastStep.propsPassed && !lastStep.propsPassed.value && latestRender.html) {
        lastStep.propsPassed.value = latestRender.html.slice(0, 40);
      }
    }
  }

  return {
    visual: { ...(updated as any), fallbackNote: null },
    fallbackNote: null,
  };
}
