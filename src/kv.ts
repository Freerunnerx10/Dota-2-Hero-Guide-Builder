// Minimal Valve KeyValues (KV1) parser: quoted keys/values, braces, // comments.
export type KV = { [key: string]: string | KV };

export function parseKV(text: string): KV {
  let i = 0;
  const n = text.length;

  const skip = () => {
    for (;;) {
      while (i < n && /\s/.test(text[i])) i++;
      if (text[i] === "/" && text[i + 1] === "/") while (i < n && text[i] !== "\n") i++;
      else return;
    }
  };
  const str = (): string => {
    if (text[i] === '"') {
      let s = "";
      i++;
      while (i < n && text[i] !== '"') s += text[i] === "\\" && i + 1 < n ? text[++i] : text[i], i++;
      i++;
      return s;
    }
    const start = i;
    while (i < n && !/[\s{}"]/.test(text[i])) i++;
    return text.slice(start, i);
  };
  const block = (): KV => {
    const out: KV = {};
    for (;;) {
      skip();
      if (i >= n || text[i] === "}") {
        i++;
        return out;
      }
      const key = str();
      skip();
      if (text[i] === "{") {
        i++;
        out[key] = block();
      } else out[key] = str();
    }
  };
  return block();
}
