"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { Bot, Database, Loader2, Send, ShieldQuestion, UserRound } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import { AnimatedSection } from "@/components/animated-section";
import { PageHeading } from "@/components/page-heading";
import { StatusMessage } from "@/components/status-message";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  ApiError,
  askCybersecurityChatbot,
  type SourceDocument,
} from "@/lib/api";
import { cn } from "@/lib/utils";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  sources?: SourceDocument[];
};

const starterMessages: ChatMessage[] = [
  {
    id: "welcome",
    role: "assistant",
    text: "Ask me about phishing, ransomware, credential access, or network security. I will answer using the CyberShield AI knowledge base.",
    sources: [],
  },
];

const suggestedQuestions = [
  "How should I respond to credential theft?",
  "What are early signs of ransomware?",
  "How do I spot phishing?",
  "What network activity suggests exfiltration?",
];

export default function ChatbotPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(starterMessages);
  const [question, setQuestion] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const latestSources = useMemo(
    () => [...messages].reverse().find((message) => message.sources?.length)?.sources ?? [],
    [messages],
  );

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isLoading]);

  async function handleSubmit(event?: FormEvent<HTMLFormElement>, overrideQuestion?: string) {
    event?.preventDefault();
    const trimmedQuestion = (overrideQuestion ?? question).trim();

    if (trimmedQuestion.length < 3 || isLoading) {
      return;
    }

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      text: trimmedQuestion,
    };

    setMessages((current) => [...current, userMessage]);
    setQuestion("");
    setError(null);
    setIsLoading(true);

    try {
      const response = await askCybersecurityChatbot({ question: trimmedQuestion });
      setMessages((current) => [
        ...current,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          text: response.answer,
          sources: response.sources,
        },
      ]);
    } catch (caughtError) {
      const message =
        caughtError instanceof ApiError
          ? caughtError.message
          : "Could not connect to the CyberShield AI backend.";
      setError(message);
      setMessages((current) => [
        ...current,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          text: "I could not retrieve an answer from the knowledge base. Check that the backend is running and the OpenAI key is configured.",
          sources: [],
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AnimatedSection>
      <PageHeading
        eyebrow="Chatbot"
        title="Ask the cybersecurity knowledge base"
        description="Chat with CyberShield AI using retrieval from local security documents and the FastAPI `/chat` endpoint."
      />

      <section className="grid gap-6 xl:grid-cols-[1.45fr_0.55fr]">
        <Card className="overflow-hidden">
          <CardHeader className="border-b">
            <div className="flex items-center justify-between gap-4">
              <div>
                <CardTitle>CyberShield Assistant</CardTitle>
                <p className="mt-2 text-sm text-muted-foreground">
                  Retrieval-augmented guidance for defensive security workflows.
                </p>
              </div>
              <div className="hidden rounded-md border bg-background px-3 py-2 text-xs text-muted-foreground sm:block">
                Backend: `/chat`
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-0">
            <div className="h-[58vh] min-h-[460px] overflow-y-auto px-4 py-5 sm:px-6">
              <div className="mx-auto flex max-w-4xl flex-col gap-5">
                <AnimatePresence initial={false}>
                  {messages.map((message) => (
                    <ChatBubble key={message.id} message={message} />
                  ))}
                </AnimatePresence>

                {isLoading ? <TypingIndicator /> : null}
                <div ref={bottomRef} />
              </div>
            </div>

            <div className="border-t bg-card/80 p-4">
              <div className="mb-3 flex gap-2 overflow-x-auto pb-1">
                {suggestedQuestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => void handleSubmit(undefined, suggestion)}
                    disabled={isLoading}
                    className="shrink-0 rounded-md border bg-background px-3 py-2 text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="flex gap-3">
                <Input
                  aria-label="Cybersecurity chatbot question"
                  value={question}
                  onChange={(event) => setQuestion(event.target.value)}
                  placeholder="Ask about phishing, ransomware, credential access..."
                  disabled={isLoading}
                  className="h-11"
                />
                <Button
                  type="submit"
                  size="icon"
                  disabled={isLoading || question.trim().length < 3}
                  aria-label="Send message"
                  className="h-11 w-11"
                >
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Send className="h-4 w-4" aria-hidden="true" />
                  )}
                </Button>
              </form>

              <AnimatePresence>
                {error ? (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                  >
                    <StatusMessage tone="error" className="mt-3">
                      {error}
                    </StatusMessage>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Database className="h-4 w-4 text-primary" aria-hidden="true" />
              <CardTitle>Retrieved Sources</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {latestSources.length ? (
              latestSources.map((source, index) => (
                <motion.div
                  key={`${source.source}-${index}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="rounded-md border bg-background p-3"
                >
                  <p className="text-sm font-medium">{source.source}</p>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">{source.preview}</p>
                </motion.div>
              ))
            ) : (
              <div className="rounded-md border bg-background p-4 text-sm leading-6 text-muted-foreground">
                Sources will appear here after the assistant retrieves knowledge base context.
              </div>
            )}
          </CardContent>
        </Card>
      </section>
    </AnimatedSection>
  );
}

function ChatBubble({ message }: { message: ChatMessage }) {
  const assistant = message.role === "assistant";
  const Icon = assistant ? Bot : UserRound;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className={cn("flex gap-3", assistant ? "pr-4 sm:pr-12" : "flex-row-reverse pl-4 sm:pl-12")}
    >
      <div
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-md border",
          assistant ? "bg-secondary text-primary" : "bg-primary text-primary-foreground",
        )}
      >
        <Icon className="h-4 w-4" aria-hidden="true" />
      </div>

      <div
        className={cn(
          "max-w-[min(760px,100%)] rounded-lg border p-4 text-sm leading-6 shadow-sm",
          assistant ? "bg-background" : "bg-primary text-primary-foreground",
        )}
      >
        <p className="whitespace-pre-wrap">{message.text}</p>
        {assistant && message.sources?.length ? (
          <div className="mt-3 flex flex-wrap gap-2">
            {message.sources.slice(0, 3).map((source) => (
              <span
                key={source.source}
                className="inline-flex items-center gap-1 rounded-md border bg-card px-2 py-1 text-xs text-muted-foreground"
              >
                <ShieldQuestion className="h-3 w-3" aria-hidden="true" />
                {source.source}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </motion.div>
  );
}

function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex gap-3 pr-4 sm:pr-12"
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border bg-secondary text-primary">
        <Bot className="h-4 w-4" aria-hidden="true" />
      </div>
      <div className="rounded-lg border bg-background p-4">
        <div className="flex items-center gap-1.5">
          {[0, 1, 2].map((index) => (
            <motion.span
              key={index}
              className="h-2 w-2 rounded-full bg-primary"
              animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
              transition={{ duration: 0.8, repeat: Infinity, delay: index * 0.12 }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
