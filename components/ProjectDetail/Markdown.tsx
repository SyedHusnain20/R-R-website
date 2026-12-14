import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

/**
 * Renders admin-written Markdown in the site's dark theme. Raw HTML is not
 * enabled, so whatever is typed in the admin can't inject scripts.
 * Headings are shifted down because the page already owns <h1> and <h2>.
 */
const components: Components = {
  h1: ({ children }) => <h3 className="font-headline text-xl font-bold text-on-surface mt-8 mb-3">{children}</h3>,
  h2: ({ children }) => <h3 className="font-headline text-xl font-bold text-on-surface mt-8 mb-3">{children}</h3>,
  h3: ({ children }) => <h4 className="font-headline text-lg font-semibold text-on-surface mt-6 mb-2">{children}</h4>,
  h4: ({ children }) => <h5 className="font-headline font-semibold text-on-surface mt-4 mb-2">{children}</h5>,
  p: ({ children }) => <p className="mb-4">{children}</p>,
  ul: ({ children }) => <ul className="list-disc pl-5 mb-4 space-y-2">{children}</ul>,
  ol: ({ children }) => <ol className="list-decimal pl-5 mb-4 space-y-2">{children}</ol>,
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">
      {children}
    </a>
  ),
  strong: ({ children }) => <strong className="font-semibold text-on-surface">{children}</strong>,
  blockquote: ({ children }) => <blockquote className="border-l-2 border-outline pl-4 italic mb-4">{children}</blockquote>,
  code: ({ children }) => (
    <code className="font-mono-custom text-[0.9em] bg-surface-container-high rounded-sm px-1.5 py-0.5">{children}</code>
  ),
  pre: ({ children }) => (
    <pre className="overflow-x-auto border border-outline-variant bg-surface-container-lowest rounded-sm p-4 mb-4 [&_code]:bg-transparent [&_code]:p-0">
      {children}
    </pre>
  ),
  table: ({ children }) => (
    <div className="overflow-x-auto mb-4">
      <table className="w-full text-left text-sm border-collapse">{children}</table>
    </div>
  ),
  th: ({ children }) => <th className="border border-outline-variant bg-surface-container-low px-3 py-2 text-on-surface">{children}</th>,
  td: ({ children }) => <td className="border border-outline-variant px-3 py-2">{children}</td>,
  img: ({ src, alt }) => (
    // Markdown images have unknown sizes and hosts, so next/image can't be used.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={typeof src === "string" ? src : undefined} alt={alt ?? ""} loading="lazy" className="max-w-full h-auto rounded-sm my-4" />
  ),
};

export default function Markdown({ children }: { children: string }) {
  return (
    <div className="font-body text-on-surface-variant leading-relaxed break-words [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {children}
      </ReactMarkdown>
    </div>
  );
}
