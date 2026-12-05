import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

import { cn } from '@/lib/utils'

interface MarkdownContentProps {
  className?: string
  content: string
}

export function MarkdownContent({ className, content }: MarkdownContentProps) {
  return (
    <article
      className={cn(
        'prose-notes max-w-none text-navy',
        className,
      )}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({ children, href }) => (
            <a
              className="text-teal underline underline-offset-2 hover:text-teal/80"
              href={href}
              rel="noreferrer"
              target="_blank"
            >
              {children}
            </a>
          ),
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-teal/40 pl-4 text-navy/90 italic">
              {children}
            </blockquote>
          ),
          code: ({ children, className: codeClass }) => {
            const isBlock = codeClass?.includes('language-')
            if (isBlock) {
              return (
                <code className="block overflow-x-auto rounded-md bg-aqua/30 p-4 font-mono text-sm">
                  {children}
                </code>
              )
            }
            return (
              <code className="rounded bg-aqua/40 px-1.5 py-0.5 font-mono text-sm text-navy">
                {children}
              </code>
            )
          },
          h1: ({ children }) => (
            <h1 className="mb-4 text-2xl font-semibold text-navy">{children}</h1>
          ),
          h2: ({ children }) => (
            <h2 className="mb-3 mt-8 text-xl font-semibold text-navy">{children}</h2>
          ),
          h3: ({ children }) => (
            <h3 className="mb-2 mt-6 text-lg font-semibold text-navy">{children}</h3>
          ),
          h4: ({ children }) => (
            <h4 className="mb-2 mt-4 text-base font-semibold text-navy">{children}</h4>
          ),
          li: ({ children }) => (
            <li className="mb-1 leading-relaxed">{children}</li>
          ),
          ol: ({ children }) => (
            <ol className="mb-4 list-decimal space-y-1 pl-6">{children}</ol>
          ),
          p: ({ children }) => (
            <p className="mb-4 leading-relaxed">{children}</p>
          ),
          pre: ({ children }) => (
            <pre className="mb-4 overflow-x-auto rounded-md bg-aqua/30 p-4">
              {children}
            </pre>
          ),
          table: ({ children }) => (
            <div className="mb-6 overflow-x-auto rounded-lg border border-teal/20">
              <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
                {children}
              </table>
            </div>
          ),
          td: ({ children }) => (
            <td className="border-t border-teal/15 px-3 py-2 align-top">{children}</td>
          ),
          th: ({ children }) => (
            <th className="bg-aqua/30 px-3 py-2 text-left font-semibold">{children}</th>
          ),
          ul: ({ children }) => (
            <ul className="mb-4 list-disc space-y-1 pl-6">{children}</ul>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </article>
  )
}