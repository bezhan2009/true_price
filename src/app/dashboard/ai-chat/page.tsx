
"use client";

import { useChat } from "ai/react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Bot, User, Send, Loader, ThumbsUp, ThumbsDown, FileCode } from "lucide-react";
import { useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { user as currentUser } from "@/lib/placeholder-data";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

// Helper to style file paths as elegant blue capsules
const formatContent = (content: string) => {
  const filePattern = /([a-zA-Z0-9_/.-]+\.(?:tsx|ts|js|jsx|css|json|md))/g;
  const parts = content.split(filePattern);
  
  return parts.map((part, i) => {
    if (part.match(filePattern)) {
      return (
        <span key={i} className="inline-flex items-center gap-1.5 px-2.5 py-0.5 mx-1 rounded-full bg-[#1e293b] text-[#38bdf8] text-[12px] font-medium border border-[#334155] shadow-sm tracking-tight">
          <FileCode className="h-3 w-3" />
          {part}
        </span>
      );
    }
    return part;
  });
};

export default function AiChatPage() {
    const { toast } = useToast();
    const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
      api: "/api/flow/chat",
      initialMessages: [
        { id: 'initial-1', role: 'assistant', content: 'Привет! Я Артемида. Как продвигается работа над вашим проектом в src/app/page.tsx? Я готова помочь с кодом или бизнес-стратегией.' }
      ],
      onError: (err) => {
         toast({
            variant: "destructive",
            title: "Ошибка!",
            description: err.message,
         });
      }
    });
  
  const messagesEndRef = useRef<null | HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);
  
  useEffect(() => {
    if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
        const scrollHeight = textareaRef.current.scrollHeight;
        const maxHeight = 160;
        if (scrollHeight > maxHeight) {
            textareaRef.current.style.height = `${maxHeight}px`;
            textareaRef.current.style.overflowY = "auto";
        } else {
            textareaRef.current.style.height = `${scrollHeight}px`;
            textareaRef.current.style.overflowY = "hidden";
        }
    }
  }, [input]);

  const onFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input || isLoading) return;
    handleSubmit(e);
  };

  return (
    <div className="h-full flex flex-col max-w-5xl mx-auto px-4 sm:px-0">
      <Card className="flex-1 flex flex-col border-none shadow-none bg-transparent overflow-hidden">
        <CardHeader className="flex flex-row items-center gap-5 px-0 pb-8 border-b border-white/5 mb-8">
            <div className="bg-primary/10 p-3 rounded-2xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] border border-primary/20">
                <Bot className="h-8 w-8 text-primary" />
            </div>
            <div className="space-y-1">
                <CardTitle className="text-3xl font-headline font-black tracking-tight bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent">Артемида</CardTitle>
                <CardDescription className="text-[13px] font-medium uppercase tracking-[0.1em] text-muted-foreground/60">Professional Business Intel</CardDescription>
            </div>
        </CardHeader>
        
        <CardContent className="flex-1 overflow-y-auto p-0 space-y-0 pb-8 scrollbar-hide">
          {messages.map((msg, idx) => (
            <div
              key={msg.id}
              className={cn(
                "group flex flex-col py-8 border-b border-white/[0.03] last:border-0",
                msg.role === "user" ? "items-end" : "items-start"
              )}
            >
              <div className={cn(
                "flex items-start gap-5 max-w-[85%]",
                msg.role === "user" ? "flex-row-reverse" : "flex-row"
              )}>
                <Avatar className={cn(
                    "h-10 w-10 shrink-0 ring-1 ring-white/10",
                    msg.role === "assistant" ? "bg-primary shadow-[0_0_15px_rgba(103,58,183,0.3)]" : "bg-muted"
                )}>
                  {msg.role === "assistant" ? (
                    <AvatarFallback className="bg-primary text-primary-foreground"><Bot className="h-5 w-5" /></AvatarFallback>
                  ) : (
                    <>
                        <AvatarImage src={currentUser.avatar} />
                        <AvatarFallback className="bg-muted text-muted-foreground"><User className="h-5 w-5" /></AvatarFallback>
                    </>
                  )}
                </Avatar>
                
                <div className="space-y-4">
                    <div
                        className={cn(
                        "rounded-2xl px-6 py-5 text-[15px] leading-relaxed transition-all duration-300 shadow-sm",
                        msg.role === "user"
                            ? "bg-[#1e293b] text-blue-50 border border-blue-500/10"
                            : "bg-card/40 border border-white/5 backdrop-blur-sm text-foreground/90"
                        )}
                    >
                        <div className="whitespace-pre-wrap">
                            {formatContent(msg.content)}
                        </div>
                    </div>
                    
                    {msg.role === "assistant" && idx !== 0 && (
                        <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ml-1">
                            <button className="p-1.5 rounded-md hover:bg-white/5 text-muted-foreground/40 hover:text-primary transition-colors">
                                <ThumbsUp className="h-3.5 w-3.5" />
                            </button>
                            <button className="p-1.5 rounded-md hover:bg-white/5 text-muted-foreground/40 hover:text-destructive transition-colors">
                                <ThumbsDown className="h-3.5 w-3.5" />
                            </button>
                        </div>
                    )}
                </div>
              </div>
            </div>
          ))}
          {isLoading && messages[messages.length - 1]?.role === 'user' && (
             <div className="flex flex-col py-8 border-b border-white/[0.03]">
                <div className="flex items-start gap-5">
                    <Avatar className="h-10 w-10 shrink-0 bg-primary ring-1 ring-white/10 shadow-[0_0_15px_rgba(103,58,183,0.3)]">
                        <AvatarFallback className="bg-primary text-primary-foreground"><Bot className="h-5 w-5" /></AvatarFallback>
                    </Avatar>
                    <div className="bg-card/40 border border-white/5 rounded-2xl px-6 py-5 flex items-center shadow-sm backdrop-blur-sm">
                        <div className="flex gap-2">
                            <span className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-pulse"></span>
                            <span className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-pulse [animation-delay:200ms]"></span>
                            <span className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-pulse [animation-delay:400ms]"></span>
                        </div>
                    </div>
                </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </CardContent>

        <div className="pt-8 pb-4 mt-auto">
            <form 
              onSubmit={onFormSubmit} 
              className="relative"
            >
                {/* Modern Pill-Shaped Input with Bevel and Dark Matte Texture */}
                <div className="relative flex items-center w-full min-h-[64px] bg-[#121214] border-t border-white/[0.03] border-b border-black/40 rounded-[32px] overflow-hidden transition-all duration-500 focus-within:ring-1 focus-within:ring-primary/40 shadow-[inset_0_2px_4px_rgba(0,0,0,0.3),0_10px_30px_-10px_rgba(0,0,0,0.5)] group pl-2 pr-2">
                    <Textarea
                        ref={textareaRef}
                        value={input}
                        onChange={handleInputChange}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                if (textareaRef.current?.form) {
                                    const submitEvent = new Event('submit', { bubbles: true, cancelable: true });
                                    textareaRef.current.form.dispatchEvent(submitEvent);
                                }
                            }
                        }}
                        placeholder="Задайте вопрос Артемиде..."
                        autoComplete="off"
                        disabled={isLoading}
                        rows={1}
                        className="flex-1 resize-none bg-transparent border-0 shadow-none py-[22px] pl-6 pr-4 focus:outline-none focus:ring-0 text-[15px] font-medium text-foreground/80 placeholder:text-muted-foreground/30 leading-tight max-h-[160px] min-h-[64px]"
                    />
                    <Button 
                        type="submit" 
                        size="icon" 
                        disabled={isLoading || !input}
                        className="h-12 w-12 shrink-0 rounded-full bg-primary hover:bg-primary/90 text-white shadow-[0_4px_12px_rgba(103,58,183,0.4)] transition-all active:scale-90 flex items-center justify-center mr-1"
                    >
                        {isLoading ? <Loader className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5 ml-0.5" />}
                    </Button>
                </div>
            </form>
            <div className="flex justify-center mt-6">
                <p className="text-[10px] font-bold text-center text-muted-foreground/30 uppercase tracking-[0.2em] px-4 py-1.5 rounded-full border border-white/[0.02] bg-white/[0.01]">
                   Advanced AI Enterprise Assistant • V.2.0.4
                </p>
            </div>
        </div>
      </Card>
    </div>
  );
}
