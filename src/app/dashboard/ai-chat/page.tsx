"use client";

import { useChat } from "ai/react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Bot, User, Send, Loader } from "lucide-react";
import { useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { user as currentUser } from "@/lib/placeholder-data";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

export default function AiChatPage() {
    const { toast } = useToast();
    const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
      api: "/api/flow/chat",
      initialMessages: [
        { id: 'initial-1', role: 'assistant', content: 'Привет! Я Артемида, ваш ИИ-помощник. Чем могу помочь сегодня?' }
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
    <div className="h-full flex flex-col max-w-5xl mx-auto">
      <Card className="flex-1 flex flex-col border-none shadow-none bg-transparent overflow-hidden">
        <CardHeader className="flex flex-row items-center gap-4 px-0 pb-6 border-b mb-6">
            <div className="bg-primary/10 p-2.5 rounded-xl">
                <Bot className="h-7 w-7 text-primary" />
            </div>
            <div>
                <CardTitle className="text-2xl font-headline font-bold">Артемида</CardTitle>
                <CardDescription className="text-sm">Персональный бизнес-консультант</CardDescription>
            </div>
        </CardHeader>
        <CardContent className="flex-1 overflow-y-auto p-0 space-y-6 pb-4 scrollbar-hide">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "flex items-start gap-4",
                msg.role === "user" ? "justify-end" : "justify-start"
              )}
            >
              {msg.role === "assistant" && (
                <Avatar className="h-10 w-10 mt-1 ring-2 ring-primary/10">
                  <AvatarFallback className="bg-primary text-primary-foreground"><Bot className="h-5 w-5" /></AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  "max-w-[80%] rounded-2xl px-5 py-4 text-sm leading-relaxed shadow-sm transition-all",
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground rounded-tr-none"
                    : "bg-card border rounded-tl-none text-foreground/90"
                )}
              >
                <p className="whitespace-pre-wrap">{msg.content}</p>
              </div>
               {msg.role === "user" && (
                <Avatar className="h-10 w-10 mt-1 ring-2 ring-muted">
                  <AvatarImage src={currentUser.avatar} />
                  <AvatarFallback className="bg-muted text-muted-foreground"><User className="h-5 w-5" /></AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          {isLoading && messages[messages.length - 1]?.role === 'user' && (
             <div className="flex items-start gap-4 justify-start">
                <Avatar className="h-10 w-10 mt-1 ring-2 ring-primary/10">
                  <AvatarFallback className="bg-primary text-primary-foreground"><Bot className="h-5 w-5" /></AvatarFallback>
                </Avatar>
                <div className="bg-card border rounded-2xl rounded-tl-none px-6 py-4 flex items-center shadow-sm">
                    <div className="flex gap-1.5">
                        <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                        <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                        <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce"></span>
                    </div>
                </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </CardContent>
        <div className="pt-6 mt-auto">
            <form 
              onSubmit={onFormSubmit} 
              className="relative group"
            >
                <div className="relative flex items-center w-full min-h-[56px] bg-card border border-input rounded-[32px] overflow-hidden transition-all duration-300 focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary shadow-sm hover:shadow-md pr-1.5">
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
                        placeholder="Напишите Артемиде..."
                        autoComplete="off"
                        disabled={isLoading}
                        rows={1}
                        className="flex-1 resize-none bg-transparent border-0 shadow-none py-[18px] pl-6 pr-4 focus:outline-none focus:ring-0 text-[15px] leading-tight max-h-[160px] min-h-[56px]"
                    />
                    <Button 
                        type="submit" 
                        size="icon" 
                        disabled={isLoading || !input}
                        className="h-11 w-11 shrink-0 rounded-full shadow-lg transition-all active:scale-90"
                    >
                        {isLoading ? <Loader className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
                    </Button>
                </div>
            </form>
            <p className="text-[11px] text-center text-muted-foreground mt-3 tracking-wide uppercase opacity-60">
              Артемида работает на базе передового ИИ. Проверяйте важные факты.
            </p>
        </div>
      </Card>
    </div>
  );
}
