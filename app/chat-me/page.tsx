"use client";

import { Button } from "@/components/components/ui/button";
import { Input } from "@/components/components/ui/input";
import { Badge } from "@/components/components/ui/badge";
import Image from "next/image";
import { useState, useEffect, FormEvent, useRef } from "react";
import { motion } from "framer-motion";
import { Bot, Send, Sparkles, Info, Loader2 } from "lucide-react";

type Message = {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
};

function formatNow() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([
      {
        id: "welcome",
        sender: "bot",
        text: "Hi there! Feel free to ask me anything about DevOps, cloud infrastructure, Kubernetes, Terraform, or ProDevOpsGuy projects.",
        timestamp: formatNow(),
      },
    ]);
  }, []);

  useEffect(() => {
    if (messages.length <= 1 && !isLoading) return;
    const container = scrollContainerRef.current;
    if (container) {
      container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
    }
  }, [messages, isLoading]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: trimmed,
      timestamp: formatNow(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessages((prev) => [
          ...prev,
          {
            id: `bot-${Date.now()}`,
            sender: "bot",
            text: data.response,
            timestamp: formatNow(),
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            sender: "bot",
            text: data.error || "Unable to process your question right now.",
            timestamp: formatNow(),
          },
        ]);
      }
    } catch (error) {
      console.error("Error fetching chat:", error);
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: "bot",
          text: "An unexpected network error occurred. Please try again.",
          timestamp: formatNow(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-4 sm:py-6">
      {/* Header */}
      <div className="border-t border-ash pt-8 pb-4 space-y-3">
        <Badge variant="accent" className="rounded-pill px-4 py-1 text-xs uppercase tracking-tight inline-flex items-center gap-1.5">
          <Sparkles size={12} />
          AI Assistant
        </Badge>
        <h1 className="text-3xl sm:text-4xl font-serif font-normal tracking-tight text-off-black">
          Ask <span className="text-lake-blue">Anything</span>
        </h1>
        <div className="flex flex-wrap items-center gap-2 text-sm text-graphite">
          <span>
            Ask about cloud architecture, DevOps projects, Kubernetes workflows, or technical guides.
          </span>
          <div className="relative group inline-flex items-center">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-pill p-1 text-smoke hover:text-lake-blue transition-colors"
              aria-label="Model information"
            >
              <Info className="size-4" />
              <span className="sr-only">Show assistant details</span>
            </button>
            <div
              role="tooltip"
              className="pointer-events-none absolute left-0 top-full mt-2 z-20 hidden group-hover:block group-focus-within:block w-72 rounded-2xl border border-ash bg-parchment p-3.5 shadow-md text-xs text-graphite space-y-1.5"
            >
              <div className="font-medium text-off-black flex items-center gap-1.5">
                <Bot size={14} className="text-lake-blue" />
                <span>ProDevOpsGuy AI Assistant</span>
              </div>
              <p className="leading-relaxed">
                Powered by Groq AI with knowledge of ProDevOpsGuy DevOps projects, architecture guides, and tooling.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Messages Container */}
      <div
        ref={scrollContainerRef}
        className="rounded-3xl border border-ash bg-parchment p-4 sm:p-6 min-h-[340px] max-h-[520px] overflow-y-auto overscroll-contain space-y-4"
      >
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
          >
            {msg.sender === "bot" ? (
              <div className="flex items-start gap-3 max-w-[90%] sm:max-w-lg">
                <div className="size-8 rounded-xl bg-off-black dark:bg-[#201f1e] p-1 border border-ash shrink-0 flex items-center justify-center">
                  <Image
                    src="/avatar-us.png"
                    alt="ProDevOpsGuy AI"
                    width={24}
                    height={24}
                    className="h-full w-auto object-contain"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-medium text-off-black">ProDevOpsGuy AI</span>
                    <span className="text-smoke">{msg.timestamp}</span>
                  </div>
                  <div className="rounded-2xl rounded-tl-sm border border-ash bg-periwinkle-mist/25 px-4 py-3 text-sm text-off-black leading-relaxed whitespace-pre-wrap">
                    {msg.text}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-end gap-1 max-w-[90%] sm:max-w-lg">
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-smoke">{msg.timestamp}</span>
                  <span className="font-medium text-off-black">You</span>
                </div>
                <div className="rounded-2xl rounded-tr-sm bg-lake-blue px-4 py-3 text-sm text-white leading-relaxed whitespace-pre-wrap">
                  {msg.text}
                </div>
              </div>
            )}
          </motion.div>
        ))}

        {isLoading && (
          <div className="flex items-center gap-2 text-xs text-smoke pl-11">
            <Loader2 className="size-3.5 animate-spin text-lake-blue" />
            <span>Thinking...</span>
          </div>
        )}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <Input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={isLoading}
          className="h-12 flex-1 rounded-pill border-ash bg-parchment px-5 text-base sm:text-sm text-off-black placeholder:text-smoke"
          placeholder="Ask about AWS, Terraform, Kubernetes, CI/CD..."
          aria-label="Chat message"
        />
        <Button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="h-12 rounded-pill px-6 flex items-center gap-2"
        >
          {isLoading ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <Send className="size-4" />
              <span>Send</span>
            </>
          )}
        </Button>
      </form>
    </div>
  );
}
