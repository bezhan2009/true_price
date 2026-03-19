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
        <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1 mx-1 rounded-full bg-primary/20 text-primary text-[12px] font-bold border border-primary/20 shadow-sm transition-all hover:scale-105 cursor-default">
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
        { id: 'initial-1', role: 'assistant', content: 'Привет! Я ассистент TruePrice. Чем я могу помочь вам сегодня в управлении вашим бизнесом?' }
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
    <div className="h-full flex flex-col max-w-5xl mx-auto px-4 sm:px-0 font-body bg-transparent">
      <Card className="flex-1 flex flex-col border-none shadow-none bg-transparent overflow-hidden">
        <CardHeader className="flex flex-row items-center gap-5 px-0 pb-6 border-b border-border mb-4">
            <div className="bg-primary/10 p-2.5 rounded-xl border border-primary/20">
                <Bot className="h-7 w-7 text-primary" />
            </div>
            <div className="space-y-0.5">
                <CardTitle className="text-2xl font-black tracking-tight text-foreground/90">TruePrice AI</CardTitle>
                <CardDescription className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Professional Assistant</CardDescription>
            </div>
        </CardHeader>
        
        <CardContent className="flex-1 overflow-y-auto p-0 space-y-0 pb-8 scrollbar-hide">
          {messages.map((msg, idx) => (
            <div
              key={msg.id}
              className={cn(
                "group flex flex-col py-6 border-b border-border/40 last:border-0",
                msg.role === "user" ? "items-end" : "items-start"
              )}
            >
              <div className={cn(
                "flex items-start gap-5 max-w-[90%]",
                msg.role === "user" ? "flex-row-reverse text-right" : "flex-row text-left"
              )}>
                <Avatar className={cn(
                    "h-9 w-9 shrink-0 ring-1 ring-border shadow-sm",
                    msg.role === "assistant" ? "bg-primary/10" : "bg-muted"
                )}>
                  {msg.role === "assistant" ? (
                    <AvatarFallback className="bg-primary/10 text-primary"><Bot className="h-5 w-5" /></AvatarFallback>
                  ) : (
                    <>
                        <AvatarImage src={currentUser.avatar} />
                        <AvatarFallback className="bg-muted text-muted-foreground"><User className="h-5 w-5" /></AvatarFallback>
                    </>
                  )}
                </Avatar>
                
                <div className="space-y-3">
                    <div
                        className={cn(
                        "rounded-xl px-5 py-4 text-[14px] leading-relaxed transition-all",
                        msg.role === "user"
                            ? "bg-primary text-primary-foreground border border-primary/20 shadow-md"
                            : "bg-card border border-border text-foreground/80 shadow-sm"
                        )}
                    >
                        <div className="whitespace-pre-wrap font-medium tracking-tight">
                            {formatContent(msg.content)}
                        </div>
                    </div>
                    
                    {msg.role === "assistant" && idx !== 0 && (
                        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ml-1">
                            <button className="p-1.5 rounded-md hover:bg-muted text-muted-foreground/40 hover:text-primary transition-colors">
                                <ThumbsUp className="h-3.5 w-3.5" />
                            </button>
                            <button className="p-1.5 rounded-md hover:bg-muted text-muted-foreground/40 hover:text-destructive transition-colors">
                                <ThumbsDown className="h-3.5 w-3.5" />
                            </button>
                        </div>
                    )}
                </div>
              </div>
            </div>
          ))}
          {isLoading && messages[messages.length - 1]?.role === 'user' && (
             <div className="flex flex-col py-6 border-b border-border/40">
                <div className="flex items-start gap-5">
                    <Avatar className="h-9 w-9 shrink-0 bg-primary/10 ring-1 ring-border shadow-sm">
                        <AvatarFallback className="bg-primary/10 text-primary"><Bot className="h-5 w-5" /></AvatarFallback>
                    </Avatar>
                    <div className="bg-card border border-border rounded-xl px-5 py-4 flex items-center shadow-sm">
                        <div className="flex gap-1.5">
                            <span className="w-1.5 h-1.5 bg-primary/30 rounded-full animate-bounce"></span>
                            <span className="w-1.5 h-1.5 bg-primary/30 rounded-full animate-bounce [animation-delay:200ms]"></span>
                            <span className="w-1.5 h-1.5 bg-primary/30 rounded-full animate-bounce [animation-delay:400ms]"></span>
                        </div>
                    </div>
                </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </CardContent>

        <div className="pt-6 pb-4 mt-auto">
            <form 
              onSubmit={onFormSubmit} 
              className="relative"
            >
                <div className="relative flex items-center w-full min-h-[56px] bg-card border border-border rounded-full overflow-hidden transition-all focus-within:ring-2 focus-within:ring-primary/20 shadow-sm pl-2 pr-2">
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
                        placeholder="Задайте вопрос TruePrice..."
                        autoComplete="off"
                        disabled={isLoading}
                        rows={1}
                        className="flex-1 resize-none bg-transparent border-0 shadow-none py-4 pl-4 pr-2 focus:outline-none focus:ring-0 text-[14px] font-medium text-foreground/80 placeholder:text-muted-foreground/40 leading-tight max-h-[160px] min-h-[56px]"
                    />
                    <Button 
                        type="submit" 
                        size="icon" 
                        disabled={isLoading || !input}
                        className="h-10 w-10 shrink-0 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-md transition-all active:scale-95 flex items-center justify-center mr-1"
                    >
                        {isLoading ? <Loader className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                    </Button>
                </div>
            </form>
            <div className="flex justify-center mt-6">
                <p className="text-[9px] font-bold text-center text-muted-foreground/30 uppercase tracking-[0.2em] px-4 py-1.5 rounded-full border border-border bg-muted/20">
                   TruePrice Intelligence • Version 3.0.1
                </p>
            </div>
        </div>
      </Card>
    </div>
  );
}