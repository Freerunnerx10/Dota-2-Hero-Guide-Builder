// Order-preserving KeyValues reader for guide files (they repeat the "item" key, which an object would collapse).
/** Order-preserving KeyValues reader (guide files repeat the "item" key, which an object would collapse). */
export type Node = { key: string; value: string | Node[] };
export function parseOrdered(text: string): Node[] {
  const tokens: string[] = [];
  const re = /"((?:[^"\\]|\\.)*)"|([{}])|\/\/[^\n]*/g;
  for (let m; (m = re.exec(text)); ) {
    if (m[1] !== undefined) tokens.push(`"${m[1].replace(/\\"/g, '"').replace(/\\\\/g, "\\").replace(/\\n/g, "\n")}`);
    else if (m[2]) tokens.push(m[2]);
  }
  let i = 0;
  const block = (): Node[] => {
    const out: Node[] = [];
    while (i < tokens.length && tokens[i] !== "}") {
      const key = tokens[i++].slice(1);
      if (tokens[i] === "{") {
        i++;
        out.push({ key, value: block() });
        i++;
      } else out.push({ key, value: (tokens[i++] ?? '"').slice(1) });
    }
    return out;
  };
  return block();
}
export const child = (n: Node[] | undefined, key: string) => n?.find((x) => x.key === key)?.value;
export const str = (v: unknown) => (typeof v === "string" ? v : "");
export const nodes = (v: unknown) => (Array.isArray(v) ? (v as Node[]) : []);

