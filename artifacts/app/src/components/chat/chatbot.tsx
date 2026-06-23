import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle, X, Send, Loader2, Trash2, Bot, User, Plus } from "lucide-react";
import { useListOpenaiConversations, useCreateOpenaiConversation, useGetOpenaiConversation, useDeleteOpenaiConversation, getListOpenaiConversationsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { formatDistanceToNow } from "date-fns";
import { cn } from "@/lib/utils";

interface Message {
  role: "user" | "assistant";
  content: string;
  pending?: boolean;
}

function MarkdownText({ text }: { text: string }) {
  // Simple inline markdown: bold, code
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return <strong key={i}>{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith("`") && part.endsWith("`")) {
          return <code key={i} className="bg-muted px-1 py-0.5 rounded text-xs font-mono">{part.slice(1, -1)}</code>;
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

function ChatMessage({ role, content, pending }: Message) {
  const isAssistant = role === "assistant";
  return (
    <div className={cn("flex gap-2.5", isAssistant ? "items-start" : "items-start flex-row-reverse")}>
      <div className={cn(
        "w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5",
        isAssistant ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
      )}>
        {isAssistant ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
      </div>
      <div className={cn(
        "max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
        isAssistant
          ? "bg-muted text-foreground rounded-tl-sm"
          : "bg-primary text-primary-foreground rounded-tr-sm"
      )}>
        {pending ? (
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-current animate-bounce" style={{ animationDelay: "0ms" }} />
            <div className="w-1.5 h-1.5 rounded-full bg-current animate-bounce" style={{ animationDelay: "150ms" }} />
            <div className="w-1.5 h-1.5 rounded-full bg-current animate-bounce" style={{ animationDelay: "300ms" }} />
          </div>
        ) : (
          <div className="whitespace-pre-wrap">
            {content.split("\n").map((line, i) => (
              <div key={i}><MarkdownText text={line} /></div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [activeConvId, setActiveConvId] = useState<number | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [view, setView] = useState<"list" | "chat">("list");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const queryClient = useQueryClient();

  const { data: conversations } = useListOpenaiConversations();
  const { data: convData } = useGetOpenaiConversation(activeConvId ?? 0, {
    query: { enabled: !!activeConvId },
  });
  const createConv = useCreateOpenaiConversation();
  const deleteConv = useDeleteOpenaiConversation();

  useEffect(() => {
    if (convData && activeConvId) {
      setMessages(convData.messages.map(m => ({ role: m.role as "user" | "assistant", content: m.content })));
    }
  }, [convData, activeConvId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (open && view === "chat") {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open, view]);

  const startNewConversation = () => {
    const title = `Chat ${new Date().toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}`;
    createConv.mutate({ data: { title } }, {
      onSuccess: (conv) => {
        setActiveConvId(conv.id);
        setMessages([{
          role: "assistant",
          content: "Hi! I'm Runway AI. I can answer questions about your projects, tasks, and team. What would you like to know?",
        }]);
        setView("chat");
        queryClient.invalidateQueries({ queryKey: getListOpenaiConversationsQueryKey() });
      },
    });
  };

  const openConversation = (id: number) => {
    setActiveConvId(id);
    setView("chat");
  };

  const handleDeleteConv = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    deleteConv.mutate({ id }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListOpenaiConversationsQueryKey() });
        if (activeConvId === id) {
          setActiveConvId(null);
          setMessages([]);
          setView("list");
        }
      },
    });
  };

  const sendMessage = async () => {
    if (!input.trim() || streaming || !activeConvId) return;
    const userContent = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userContent }]);
    setMessages(prev => [...prev, { role: "assistant", content: "", pending: true }]);
    setStreaming(true);

    try {
      const resp = await fetch(`/api/openai/conversations/${activeConvId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: userContent }),
      });

      if (!resp.ok) {
        let errMsg = "Request failed. Please try again.";
        if (resp.status === 429) errMsg = "⚠️ OpenAI quota exceeded. Please add billing credits at platform.openai.com, then try again.";
        else if (resp.status === 401) errMsg = "⚠️ Invalid OpenAI API key. Please check your OPENAI_API_KEY secret.";
        setMessages(prev => {
          const updated = [...prev];
          updated[updated.length - 1] = { role: "assistant", content: errMsg };
          return updated;
        });
        setStreaming(false);
        return;
      }

      const reader = resp.body?.getReader();
      const decoder = new TextDecoder();
      let assistantText = "";
      let gotContent = false;

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value);
          const lines = chunk.split("\n");
          for (const line of lines) {
            if (line.startsWith("data: ")) {
              try {
                const data = JSON.parse(line.slice(6));
                if (data.content) {
                  assistantText += data.content;
                  gotContent = true;
                  setMessages(prev => {
                    const updated = [...prev];
                    updated[updated.length - 1] = { role: "assistant", content: assistantText };
                    return updated;
                  });
                }
                if (data.error) {
                  const serverErr = data.error as string;
                  let friendly = serverErr;
                  if (serverErr.includes("quota") || serverErr.includes("429")) {
                    friendly = "⚠️ OpenAI quota exceeded. Please add billing credits at platform.openai.com, then try again.";
                  }
                  setMessages(prev => {
                    const updated = [...prev];
                    updated[updated.length - 1] = { role: "assistant", content: friendly };
                    return updated;
                  });
                }
                if (data.done) {
                  queryClient.invalidateQueries({ queryKey: getListOpenaiConversationsQueryKey() });
                }
              } catch {}
            }
          }
        }
      }

      if (!gotContent && assistantText === "") {
        setMessages(prev => {
          const updated = [...prev];
          if (updated[updated.length - 1]?.pending) {
            updated[updated.length - 1] = { role: "assistant", content: "⚠️ No response received. Please check your OpenAI API key has available credits." };
          }
          return updated;
        });
      }
    } catch {
      setMessages(prev => {
        const updated = [...prev];
        updated[updated.length - 1] = { role: "assistant", content: "⚠️ Connection error. Please try again." };
        return updated;
      });
    } finally {
      setStreaming(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen(o => !o)}
        className="fixed bottom-5 right-5 z-50 w-13 h-13 rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center"
        aria-label="Open AI assistant"
        style={{ width: 52, height: 52 }}
      >
        {open ? <X className="w-5 h-5" /> : <MessageCircle className="w-5 h-5" />}
      </button>

      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-20 right-5 z-50 w-[360px] max-w-[calc(100vw-24px)] h-[520px] max-h-[calc(100vh-120px)] bg-background border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden">

          {/* Header */}
          <div className="flex items-center gap-2.5 px-4 py-3 border-b border-border bg-primary text-primary-foreground">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm">Runway AI</p>
              <p className="text-xs text-primary-foreground/70">Ask about projects, tasks &amp; team</p>
            </div>
            {view === "chat" && (
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 text-primary-foreground hover:bg-white/20"
                onClick={() => { setView("list"); setActiveConvId(null); setMessages([]); }}
                title="All conversations"
              >
                <MessageCircle className="w-4 h-4" />
              </Button>
            )}
          </div>

          {view === "list" ? (
            /* Conversation list */
            <div className="flex-1 flex flex-col overflow-hidden">
              <div className="flex-1 overflow-y-auto">
                {!conversations || conversations.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full gap-3 p-6 text-center">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Bot className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">Runway AI Assistant</p>
                      <p className="text-xs text-muted-foreground mt-1">Ask questions about your projects, tasks, deadlines, and team members.</p>
                    </div>
                  </div>
                ) : (
                  <div className="divide-y divide-border">
                    {conversations.map(conv => (
                      <button
                        key={conv.id}
                        onClick={() => openConversation(conv.id)}
                        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-muted/50 transition-colors text-left group"
                      >
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                          <MessageCircle className="w-4 h-4 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{conv.title}</p>
                          <p className="text-xs text-muted-foreground">{formatDistanceToNow(new Date(conv.createdAt), { addSuffix: true })}</p>
                        </div>
                        <button
                          onClick={(e) => handleDeleteConv(conv.id, e)}
                          className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-destructive/10 text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div className="p-3 border-t border-border">
                <Button className="w-full" size="sm" onClick={startNewConversation} disabled={createConv.isPending}>
                  <Plus className="w-4 h-4 mr-2" />
                  {createConv.isPending ? "Starting…" : "New Conversation"}
                </Button>
              </div>
            </div>
          ) : (
            /* Chat view */
            <>
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg, i) => (
                  <ChatMessage key={i} {...msg} />
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="border-t border-border p-3 flex gap-2 items-end">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask anything… (Enter to send)"
                  rows={1}
                  disabled={streaming}
                  className="flex-1 resize-none bg-muted rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/30 placeholder:text-muted-foreground/60 min-h-[38px] max-h-[120px] disabled:opacity-50"
                  style={{ height: "auto" }}
                  onInput={(e) => {
                    const el = e.currentTarget;
                    el.style.height = "auto";
                    el.style.height = Math.min(el.scrollHeight, 120) + "px";
                  }}
                />
                <Button
                  size="icon"
                  onClick={sendMessage}
                  disabled={!input.trim() || streaming}
                  className="h-9 w-9 shrink-0 rounded-xl"
                >
                  {streaming ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                </Button>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}
