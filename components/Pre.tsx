'use client'

import React, { useState, useRef } from 'react'
import { Copy, Check, Terminal } from 'lucide-react'

interface PreProps extends React.HTMLAttributes<HTMLPreElement> {
  children?: React.ReactNode
}

export default function Pre({ children, className = '', ...props }: PreProps) {
  const preRef = useRef<HTMLPreElement>(null)
  const [copied, setCopied] = useState(false)

  // Try to detect programming language from className or children props
  let language = 'CODE'
  const classToSearch =
    className ||
    (React.isValidElement(children) && (children.props as { className?: string })?.className) ||
    ''

  const match = classToSearch.match(/language-([a-zA-Z0-9_-]+)/)
  if (match && match[1]) {
    language = match[1].toUpperCase()
  }

  const handleCopy = async () => {
    if (!preRef.current) return

    // Extract text content cleanly from code element or pre element
    const codeEl = preRef.current.querySelector('code')
    const rawText = (codeEl ? codeEl.innerText : preRef.current.innerText) || preRef.current.textContent || ''

    try {
      await navigator.clipboard.writeText(rawText.replace(/\r\n/g, '\n').trimEnd())
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy code to clipboard: ', err)
    }
  }

  return (
    <div className="not-prose group relative my-6 overflow-hidden rounded-2xl border border-[#2d2d38] bg-[#141418] shadow-xl transition-all">
      {/* Code Header Bar */}
      <div className="flex items-center justify-between border-b border-[#262630] bg-[#1a1a22] px-4 py-2.5 text-xs font-mono select-none">
        <div className="flex items-center gap-3">
          {/* Terminal Dots */}
          <div className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-[#ff5f56]/80" />
            <span className="size-2.5 rounded-full bg-[#ffbd2e]/80" />
            <span className="size-2.5 rounded-full bg-[#27c93f]/80" />
          </div>

          {/* Language Pill */}
          <div className="flex items-center gap-1.5 rounded-md bg-[#252530] px-2 py-0.5 text-[11px] font-medium tracking-wider text-gray-300 border border-[#353545]">
            <Terminal size={12} className="text-lake-blue" />
            <span>{language}</span>
          </div>
        </div>

        {/* Copy Button */}
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code to clipboard"
          className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-mono font-medium transition-all duration-200 cursor-pointer ${
            copied
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 shadow-sm'
              : 'bg-[#252530] text-gray-300 hover:text-white hover:bg-[#323242] border border-[#383848] active:scale-95'
          }`}
        >
          {copied ? (
            <>
              <Check size={13} className="text-emerald-400" />
              <span className="text-emerald-400 font-mono">Copied!</span>
            </>
          ) : (
            <>
              <Copy size={13} className="text-gray-400 group-hover:text-gray-200" />
              <span className="font-mono">Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Code Content Container */}
      <pre
        ref={preRef}
        {...props}
        className={`!m-0 !p-4 !bg-[#141418] overflow-x-auto text-[13px] leading-relaxed font-mono !text-[#d6deeb] ${className}`}
      >
        {children}
      </pre>
    </div>
  )
}
