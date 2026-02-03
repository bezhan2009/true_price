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
        textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [input]);

  return (
    <div className="h-full flex flex-col">
      <Card className="flex-1 flex flex-col">
        <CardHeader className="flex flex-row items-center gap-4">
            <Bot className="h-8 w-8 text-primary" />
            <div>
                <CardTitle>Чат с ИИ-помощником "Артемида"</CardTitle>
                <CardDescription>Задайте любой вопрос о вашем творческом бизнесе.</CardDescription>
            </div>
        </CardHeader>
        <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "flex items-start gap-3",
                msg.role === "user" ? "justify-end" : "justify-start"
              )}
            >
              {msg.role === "assistant" && (
                <Avatar>
                  <AvatarFallback><Bot /></AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  "max-w-lg rounded-lg px-4 py-2",
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted"
                )}
              >
                <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
              </div>
               {msg.role === "user" && (
                <Avatar>
                  <AvatarImage src={currentUser.avatar} />
                  <AvatarFallback><User /></AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          {isLoading && messages[messages.length - 1]?.role === 'user' && (
             <div className="flex items-start gap-3 justify-start">
                <Avatar>
                  <AvatarFallback><Bot /></AvatarFallback>
                </Avatar>
                <div className="bg-muted rounded-lg px-4 py-3 flex items-center">
                    <Loader className="h-5 w-5 animate-spin" />
                </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </CardContent>
        <div className="p-4 border-t">
            <form onSubmit={handleSubmit} className="relative w-full">
                <Textarea
                    ref={textareaRef}
                    value={input}
                    onChange={handleInputChange}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        if (textareaRef.current?.form) {
                            textareaRef.current.form.requestSubmit();
                        }
                        }
                    }}
                    placeholder="Спросите что-нибудь..."
                    autoComplete="off"
                    disabled={isLoading}
                    rows={1}
                    className="resize-none overflow-y-auto block w-full rounded-full bg-background border border-input py-3 pl-4 pr-16 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all duration-300 max-h-48"
                />
                <Button 
                    type="submit" 
                    size="icon" 
                    disabled={isLoading || !input}
                    className="absolute right-1.5 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full"
                >
                    <Send className="h-4 w-4" />
                </Button>
            </form>
        </div>
      </Card>
    </div>
  );
}
