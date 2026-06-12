import type { ComponentProps } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type MdProps = { md: string };

const components: ComponentProps<typeof ReactMarkdown>["components"] = {
  h2: ({ children }) => (
    <h2 className="mt-10 mb-4 text-2xl font-bold tracking-tight text-zinc-950">{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-9 mb-3 text-xl font-bold tracking-tight text-zinc-950">{children}</h3>
  ),
  p: ({ children }) => (
    <p className="my-4 text-[15.5px] leading-[1.75] text-zinc-700 sm:text-base sm:leading-[1.8]">
      {children}
    </p>
  ),
  strong: ({ children }) => <strong className="font-semibold text-zinc-950">{children}</strong>,
  em: ({ children }) => <em className="italic">{children}</em>,
  a: ({ href, children }) => (
    <a
      href={href}
      className="font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-4 transition-colors hover:decoration-zinc-950"
    >
      {children}
    </a>
  ),
  ul: ({ children }) => (
    <ul className="my-4 space-y-2.5 pl-1 text-[15.5px] leading-[1.7] text-zinc-700 sm:text-base">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="my-4 list-decimal space-y-2.5 pl-6 text-[15.5px] leading-[1.7] text-zinc-700 marker:font-semibold marker:text-zinc-400 sm:text-base">
      {children}
    </ol>
  ),
  li: ({ children }) => (
    <li className="[ul_&]:relative [ul_&]:pl-5 [ul_&]:before:absolute [ul_&]:before:left-0 [ul_&]:before:top-[0.72em] [ul_&]:before:h-1.5 [ul_&]:before:w-1.5 [ul_&]:before:rounded-full [ul_&]:before:bg-zinc-300">
      {children}
    </li>
  ),
  blockquote: ({ children }) => (
    <blockquote className="my-5 border-l-2 border-zinc-200 pl-4 italic text-zinc-600">
      {children}
    </blockquote>
  ),
  code: ({ children }) => (
    <code className="rounded-md bg-zinc-100 px-1.5 py-0.5 font-mono text-[0.875em] text-zinc-800">
      {children}
    </code>
  ),
  hr: () => <hr className="my-8 border-zinc-100" />,
  table: ({ children }) => (
    <div className="my-6 -mx-1 overflow-x-auto rounded-2xl border border-zinc-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      <table className="w-full min-w-[560px] border-collapse text-left text-[14.5px]">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-zinc-50/80 text-[13px] uppercase tracking-wide text-zinc-500">
      {children}
    </thead>
  ),
  th: ({ children }) => (
    <th className="border-b border-zinc-200/80 px-4 py-3 font-semibold">{children}</th>
  ),
  td: ({ children }) => (
    <td className="border-b border-zinc-100 px-4 py-3 align-top leading-relaxed text-zinc-700 last:border-b-0 [tr:last-child_&]:border-b-0">
      {children}
    </td>
  ),
};

export function Markdown({ md }: MdProps) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
      {md}
    </ReactMarkdown>
  );
}
