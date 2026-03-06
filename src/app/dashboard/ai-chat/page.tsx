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
    const { messages, input, handleInputChange, handleSubmit, isLoading, error } = useChat({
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
        const maxHeight = 200;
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
    <div className="h-full flex flex-col">
      <Card className="flex-1 flex flex-col border-none shadow-none bg-transparent">
        <CardHeader className="flex flex-row items-center gap-4 px-0">
            <div className="bg-primary/10 p-2 rounded-full">
                <Bot className="h-6 w-6 text-primary" />
            </div>
            <div>
                <CardTitle className="text-xl">Чат с Артемидой</CardTitle>
                <CardDescription>Ваш персональный бизнес-консультант</CardDescription>
            </div>
        </CardHeader>
        <CardContent className="flex-1 overflow-y-auto p-0 space-y-6 pb-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "flex items-start gap-3",
                msg.role === "user" ? "justify-end" : "justify-start"
              )}
            >
              {msg.role === "assistant" && (
                <Avatar className="h-8 w-8 mt-1 border">
                  <AvatarFallback className="bg-primary/10 text-primary"><Bot className="h-4 w-4" /></AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  "max-w-[85%] sm:max-w-lg rounded-2xl px-4 py-3 text-sm shadow-sm",
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground rounded-tr-none"
                    : "bg-card border rounded-tl-none"
                )}
              >
                <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
              </div>
               {msg.role === "user" && (
                <Avatar className="h-8 w-8 mt-1 border">
                  <AvatarImage src={currentUser.avatar} />
                  <AvatarFallback className="bg-muted text-muted-foreground"><User className="h-4 w-4" /></AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          {isLoading && messages[messages.length - 1]?.role === 'user' && (
             <div className="flex items-start gap-3 justify-start">
                <Avatar className="h-8 w-8 mt-1 border">
                  <AvatarFallback className="bg-primary/10 text-primary"><Bot className="h-4 w-4" /></AvatarFallback>
                </Avatar>
                <div className="bg-card border rounded-2xl rounded-tl-none px-4 py-3 flex items-center shadow-sm">
                    <Loader className="h-4 w-4 animate-spin text-primary" />
                </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </CardContent>
        <div className="pt-4 mt-auto">
            <form 
              onSubmit={onFormSubmit} 
              className="relative flex items-end w-full rounded-[28px] bg-card border border-input focus-within:ring-2 focus-within:ring-primary focus-within:border-transparent transition-all duration-300 shadow-sm pr-1.5 pb-1.5"
            >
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
                    className="resize-none min-h-[52px] w-full bg-transparent border-0 shadow-none py-[14px] pl-5 pr-14 focus:outline-none focus:ring-0 max-h-48 text-base leading-tight"
                />
                <Button 
                    type="submit" 
                    size="icon" 
                    disabled={isLoading || !input}
                    className="h-10 w-10 shrink-0 rounded-full mb-0.5 shadow-md"
                >
                    <Send className="h-4 w-4" />
                </Button>
            </form>
            <p className="text-[10px] text-center text-muted-foreground mt-2">
              Артемида может ошибаться. Проверяйте важную информацию.
            </p>
        </div>
      </Card>
    </div>
  );
}
