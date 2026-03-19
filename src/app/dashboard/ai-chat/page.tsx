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
        <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1 mx-1 rounded-full bg-[#003135]/40 text-[#0ea5e9] text-[12px] font-bold border border-[#0ea5e9]/20 shadow-inner backdrop-blur-sm transition-all hover:bg-[#003135]/60 hover:border-[#0ea5e9]/40 cursor-default">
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
        <CardHeader className="flex flex-row items-center gap-5 px-0 pb-8 border-b border-white/5 mb-8">
            <div className="bg-primary/10 p-3 rounded-2xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] border border-primary/20 backdrop-blur-md">
                <Bot className="h-8 w-8 text-primary" />
            </div>
            <div className="space-y-1">
                <CardTitle className="text-3xl font-black tracking-tight bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent">Артемида</CardTitle>
                <CardDescription className="text-[13px] font-bold uppercase tracking-[0.15em] text-muted-foreground/40">Professional Business Intel</CardDescription>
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
                "flex items-start gap-6 max-w-[85%]",
                msg.role === "user" ? "flex-row-reverse text-right" : "flex-row text-left"
              )}>
                <Avatar className={cn(
                    "h-10 w-10 shrink-0 ring-1 ring-white/10 shadow-lg",
                    msg.role === "assistant" ? "bg-primary" : "bg-muted"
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
                        "rounded-2xl px-7 py-6 text-[15px] leading-relaxed transition-all duration-300 shadow-xl",
                        msg.role === "user"
                            ? "bg-[#1e293b] text-blue-50 border border-blue-500/10"
                            : "bg-card/40 border border-white/5 backdrop-blur-md text-foreground/90"
                        )}
                    >
                        <div className="whitespace-pre-wrap font-medium">
                            {formatContent(msg.content)}
                        </div>
                    </div>
                    
                    {msg.role === "assistant" && idx !== 0 && (
                        <div className="flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0 ml-1">
                            <button className="p-2 rounded-full hover:bg-white/10 text-muted-foreground/30 hover:text-primary transition-all active:scale-90">
                                <ThumbsUp className="h-4 w-4" />
                            </button>
                            <button className="p-2 rounded-full hover:bg-white/10 text-muted-foreground/30 hover:text-destructive transition-all active:scale-90">
                                <ThumbsDown className="h-4 w-4" />
                            </button>
                        </div>
                    )}
                </div>
              </div>
            </div>
          ))}
          {isLoading && messages[messages.length - 1]?.role === 'user' && (
             <div className="flex flex-col py-8 border-b border-white/[0.03]">
                <div className="flex items-start gap-6">
                    <Avatar className="h-10 w-10 shrink-0 bg-primary ring-1 ring-white/10 shadow-xl">
                        <AvatarFallback className="bg-primary text-primary-foreground"><Bot className="h-5 w-5" /></AvatarFallback>
                    </Avatar>
                    <div className="bg-card/40 border border-white/5 rounded-2xl px-7 py-6 flex items-center shadow-xl backdrop-blur-md">
                        <div className="flex gap-2.5">
                            <span className="w-2 h-2 bg-primary/60 rounded-full animate-pulse"></span>
                            <span className="w-2 h-2 bg-primary/60 rounded-full animate-pulse [animation-delay:200ms]"></span>
                            <span className="w-2 h-2 bg-primary/60 rounded-full animate-pulse [animation-delay:400ms]"></span>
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
                <div className="relative flex items-center w-full min-h-[72px] bg-[#0c0c0e] border border-white/[0.05] rounded-[36px] overflow-hidden transition-all duration-500 focus-within:ring-2 focus-within:ring-primary/40 shadow-[inset_0_2px_10px_rgba(0,0,0,0.5),0_20px_40px_-15px_rgba(0,0,0,0.7)] group pl-3 pr-3">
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
                        className="flex-1 resize-none bg-transparent border-0 shadow-none py-6 pl-6 pr-4 focus:outline-none focus:ring-0 text-[16px] font-bold text-foreground/80 placeholder:text-muted-foreground/20 leading-tight max-h-[160px] min-h-[72px]"
                    />
                    <Button 
                        type="submit" 
                        size="icon" 
                        disabled={isLoading || !input}
                        className="h-14 w-14 shrink-0 rounded-full bg-primary hover:bg-primary/90 text-white shadow-2xl transition-all active:scale-90 flex items-center justify-center mr-1"
                    >
                        {isLoading ? <Loader className="h-6 w-6 animate-spin" /> : <Send className="h-6 w-6 ml-1" />}
                    </Button>
                </div>
            </form>
            <div className="flex justify-center mt-8">
                <p className="text-[10px] font-black text-center text-muted-foreground/20 uppercase tracking-[0.25em] px-5 py-2 rounded-full border border-white/[0.03] bg-white/[0.01] backdrop-blur-sm">
                   Advanced AI Enterprise Assistant • V.2.0.5
                </p>
            </div>
        </div>
      </Card>
    </div>
  );
}
