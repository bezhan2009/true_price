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

const formatContent = (content: string) => {
  const filePattern = /([a-zA-Z0-9_/.-]+\.(?:tsx|ts|js|jsx|css|json|md))/g;
  const parts = content.split(filePattern);
  
  return parts.map((part, i) => {
    if (part.match(filePattern)) {
      return (
        <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1 mx-1 rounded-full bg-gradient-to-br from-[#003135] to-[#004B49] text-[#0ea5e9] text-[12px] font-bold border border-[#0ea5e9]/20 shadow-lg backdrop-blur-md transition-all hover:scale-105 cursor-default">
          <FileCode className="h-3.5 w-3.5" />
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
    <div className="h-full flex flex-col max-w-5xl mx-auto px-4 sm:px-0 font-body">
      <Card className="flex-1 flex flex-col border-none shadow-none bg-transparent overflow-hidden">
        <CardHeader className="flex flex-row items-center gap-5 px-0 pb-8 border-b border-white/[0.03] mb-8">
            <div className="bg-[#003135]/50 p-3 rounded-2xl shadow-xl border border-white/5 backdrop-blur-md">
                <Bot className="h-8 w-8 text-primary" />
            </div>
            <div className="space-y-1">
                <CardTitle className="text-3xl font-black tracking-tight text-foreground/90">Артемида</CardTitle>
                <CardDescription className="text-[11px] font-black uppercase tracking-[0.2em] text-muted-foreground/40">Professional Intelligence Agent</CardDescription>
            </div>
        </CardHeader>
        
        <CardContent className="flex-1 overflow-y-auto p-0 space-y-0 pb-8 scrollbar-hide">
          {messages.map((msg, idx) => (
            <div
              key={msg.id}
              className={cn(
                "group flex flex-col py-8 border-b border-white/[0.02] last:border-0",
                msg.role === "user" ? "items-end" : "items-start"
              )}
            >
              <div className={cn(
                "flex items-start gap-6 max-w-[90%]",
                msg.role === "user" ? "flex-row-reverse text-right" : "flex-row text-left"
              )}>
                <Avatar className={cn(
                    "h-10 w-10 shrink-0 ring-1 ring-white/5 shadow-2xl",
                    msg.role === "assistant" ? "bg-[#003135]" : "bg-muted"
                )}>
                  {msg.role === "assistant" ? (
                    <AvatarFallback className="bg-[#003135] text-primary-foreground"><Bot className="h-5 w-5" /></AvatarFallback>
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
                        "rounded-2xl px-7 py-6 text-[15px] leading-relaxed transition-all duration-500",
                        msg.role === "user"
                            ? "bg-[#1e293b] text-blue-50 border border-white/5 shadow-2xl"
                            : "bg-card/30 border border-white/5 backdrop-blur-sm text-foreground/80 shadow-sm"
                        )}
                    >
                        <div className="whitespace-pre-wrap font-medium tracking-tight">
                            {formatContent(msg.content)}
                        </div>
                    </div>
                    
                    {msg.role === "assistant" && idx !== 0 && (
                        <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-700 translate-y-2 group-hover:translate-y-0 ml-1">
                            <button className="p-2 rounded-full hover:bg-white/5 text-muted-foreground/20 hover:text-primary transition-all active:scale-90">
                                <ThumbsUp className="h-3.5 w-3.5" />
                            </button>
                            <button className="p-2 rounded-full hover:bg-white/5 text-muted-foreground/20 hover:text-destructive transition-all active:scale-90">
                                <ThumbsDown className="h-3.5 w-3.5" />
                            </button>
                        </div>
                    )}
                </div>
              </div>
            </div>
          ))}
          {isLoading && messages[messages.length - 1]?.role === 'user' && (
             <div className="flex flex-col py-8 border-b border-white/[0.02]">
                <div className="flex items-start gap-6">
                    <Avatar className="h-10 w-10 shrink-0 bg-[#003135] ring-1 ring-white/5 shadow-2xl">
                        <AvatarFallback className="bg-[#003135] text-primary-foreground"><Bot className="h-5 w-5" /></AvatarFallback>
                    </Avatar>
                    <div className="bg-card/30 border border-white/5 rounded-2xl px-7 py-6 flex items-center shadow-sm backdrop-blur-sm">
                        <div className="flex gap-2">
                            <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce"></span>
                            <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce [animation-delay:200ms]"></span>
                            <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce [animation-delay:400ms]"></span>
                        </div>
                    </div>
                </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </CardContent>

        <div className="pt-8 pb-6 mt-auto">
            <form 
              onSubmit={onFormSubmit} 
              className="relative"
            >
                <div className="relative flex items-center w-full min-h-[64px] bg-[#0c0c0e] border border-white/[0.05] rounded-[32px] overflow-hidden transition-all duration-700 focus-within:ring-2 focus-within:ring-[#003135]/60 shadow-[inset_0_2px_10px_rgba(0,0,0,0.8),0_25px_50px_-12px_rgba(0,0,0,0.9)] group pl-2 pr-2">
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
                        className="flex-1 resize-none bg-transparent border-0 shadow-none py-5 pl-6 pr-4 focus:outline-none focus:ring-0 text-[15px] font-bold text-foreground/70 placeholder:text-muted-foreground/10 leading-tight max-h-[160px] min-h-[64px]"
                    />
                    <Button 
                        type="submit" 
                        size="icon" 
                        disabled={isLoading || !input}
                        className="h-12 w-12 shrink-0 rounded-full bg-[#003135] hover:bg-[#004B49] text-white shadow-2xl transition-all active:scale-90 flex items-center justify-center mr-1 border border-white/5"
                    >
                        {isLoading ? <Loader className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
                    </Button>
                </div>
            </form>
            <div className="flex justify-center mt-8">
                <p className="text-[9px] font-black text-center text-muted-foreground/10 uppercase tracking-[0.3em] px-6 py-1.5 rounded-full border border-white/[0.02] bg-white/[0.01]">
                   Advanced Artemis Intelligence • Version 2.1.0
                </p>
            </div>
        </div>
      </Card>
    </div>
  );
}