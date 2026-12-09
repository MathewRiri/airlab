import type { ReactNode } from "react";

function inlineNodes(text: string, keyPrefix: string): ReactNode[] {
  const pattern = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
  const nodes: ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  let index = 0;
  while ((match = pattern.exec(text))) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const token = match[0];
    if (token.startsWith("**")) {
      nodes.push(
        <strong key={`${keyPrefix}-b-${index}`}>{token.slice(2, -2)}</strong>,
      );
    } else {
      const linked = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linked) {
        const href = linked[2];
        const safe = href.startsWith("/") || href.startsWith("https://") || href.startsWith("http://");
        nodes.push(
          safe ? (
            <a key={`${keyPrefix}-a-${index}`} href={href}>
              {linked[1]}
            </a>
          ) : (
            linked[1]
          ),
        );
      }
    }
    last = match.index + token.length;
    index += 1;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

export function Markdown({ source }: { source: string }) {
  const blocks = source.trim().split(/\n\n+/);
  return (
    <div className="article-body">
      {blocks.map((block, index) => {
        const key = `b-${index}`;
        if (block.startsWith("### ")) {
          return <h3 key={key}>{inlineNodes(block.slice(4), key)}</h3>;
        }
        if (block.startsWith("## ")) {
          return <h2 key={key}>{inlineNodes(block.slice(3), key)}</h2>;
        }
        if (block.startsWith("> ")) {
          return <blockquote key={key}>{inlineNodes(block.replace(/^> /gm, ""), key)}</blockquote>;
        }
        const lines = block.split("\n");
        if (lines.every((line) => line.startsWith("- "))) {
          return (
            <ul key={key}>
              {lines.map((line, lineIndex) => (
                <li key={`${key}-${lineIndex}`}>{inlineNodes(line.slice(2), `${key}-${lineIndex}`)}</li>
              ))}
            </ul>
          );
        }
        if (lines.every((line) => /^\d+\. /.test(line))) {
          return (
            <ol key={key}>
              {lines.map((line, lineIndex) => (
                <li key={`${key}-${lineIndex}`}>{inlineNodes(line.replace(/^\d+\. /, ""), `${key}-${lineIndex}`)}</li>
              ))}
            </ol>
          );
        }
        return <p key={key}>{inlineNodes(block.replace(/\n/g, " "), key)}</p>;
      })}
    </div>
  );
}
