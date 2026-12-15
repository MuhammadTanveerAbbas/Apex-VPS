"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Bot, Send, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type ChatMessage = { role: "user" | "assistant"; content: string };

const WELCOME: ChatMessage = {
  role: "assistant",
  content:
    "Hi, I'm Apex, the ApexVPS assistant. Ask me about plans, locations, or setup and I'll point you the right way.",
};

const SUGGESTIONS = [
  "What plans do you offer?",
  "Where are your servers located?",
  "Do you have a money-back guarantee?",
];

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  // The contact section can open the chat from anywhere on the page.
  useEffect(() => {
    const open = () => setIsOpen(true);
    window.addEventListener("apex:open-chat", open);
    return () => window.removeEventListener("apex:open-chat", open);
  }, []);

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages, isStreaming]);

  const send = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || isStreaming) return;

      const nextMessages: ChatMessage[] = [
        ...messages,
        { role: "user", content: trimmed },
      ];

      setMessages([...nextMessages, { role: "assistant", content: "" }]);
      setInput("");
      setIsStreaming(true);

      const controller = new AbortController();

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: nextMessages
              .filter((message) => message.content)
              .slice(-12)
              .map(({ role, content }) => ({ role, content })),
          }),
          signal: controller.signal,
        });

        if (!response.ok || !response.body) {
          let detail = "The assistant is unavailable right now. Please try again.";
          try {
            const data = (await response.json()) as { error?: string };
            if (data.error) detail = data.error;
          } catch {
            // Keep the default message.
          }
          throw new Error(detail);
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let answer = "";

        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          answer += decoder.decode(value, { stream: true });
          setMessages((previous) => {
            const copy = [...previous];
            copy[copy.length - 1] = { role: "assistant", content: answer };
            return copy;
          });
        }

        if (!answer.trim()) {
          setMessages((previous) => {
            const copy = [...previous];
            copy[copy.length - 1] = {
              role: "assistant",
              content: "Sorry, I did not get an answer. Could you rephrase that?",
            };
            return copy;
          });
        }
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.";
        setMessages((previous) => {
          const copy = [...previous];
          copy[copy.length - 1] = { role: "assistant", content: message };
          return copy;
        });
      } finally {
        setIsStreaming(false);
      }
    },
    [isStreaming, messages]
  );

  return (
    <div className="fixed inset-x-4 bottom-4 z-50 flex flex-col items-end gap-3 sm:inset-x-auto sm:bottom-6 sm:right-6">
      {isOpen && (
        <div
          role="dialog"
          aria-label="ApexVPS chat assistant"
          className="flex h-[min(70vh,560px)] w-full flex-col overflow-hidden rounded-2xl border bg-background shadow-xl sm:w-96 lg:w-[420px]"
        >
          <div className="flex items-center gap-3 border-b px-4 py-3">
            <div className="relative flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Bot className="size-5" />
              <span className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full bg-emerald-500 ring-2 ring-background" />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="text-sm font-semibold text-foreground">
                Apex Assistant
              </h2>
              <p className="truncate text-xs text-muted-foreground">
                Plans, locations, setup. Replies in seconds.
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="size-8 shrink-0"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              <X className="size-4" />
            </Button>
          </div>

          <div
            ref={listRef}
            className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
            aria-busy={isStreaming}
          >
            {messages.map((message, index) => (
              <div
                key={index}
                className={cn(
                  "flex",
                  message.role === "user" ? "justify-end" : "justify-start"
                )}
              >
                <div
                  className={cn(
                    "max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                    message.role === "user"
                      ? "rounded-br-md bg-primary text-primary-foreground"
                      : "rounded-bl-md bg-muted text-foreground"
                  )}
                >
                  {message.content || <TypingDots />}
                </div>
              </div>
            ))}

            {messages.length === 1 && (
              <div className="space-y-2 pt-2">
                {SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => void send(suggestion)}
                    className="block w-full rounded-lg border px-3 py-2 text-left text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              void send(input);
            }}
            className="border-t p-3"
          >
            <div className="flex items-center gap-2">
              <Input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about plans, regions, setup..."
                autoComplete="off"
                autoFocus
                disabled={isStreaming}
                aria-label="Message"
              />
              <Button
                type="submit"
                size="icon"
                disabled={isStreaming || !input.trim()}
                aria-label="Send message"
              >
                <Send className="size-4" />
              </Button>
            </div>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close chat" : "Open chat"}
        className="flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-colors hover:bg-primary/90"
      >
        {isOpen ? <X className="size-6" /> : <Bot className="size-7" />}
      </button>
    </div>
  );
}

function TypingDots() {
  return (
    <span className="flex items-center gap-1 py-0.5" aria-label="Assistant is typing">
      {[0, 150, 300].map((delay) => (
        <span
          key={delay}
          style={{ animationDelay: `${delay}ms` }}
          className="size-1.5 animate-bounce rounded-full bg-muted-foreground/60"
        />
      ))}
    </span>
  );
}
