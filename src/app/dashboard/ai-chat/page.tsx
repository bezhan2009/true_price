"use client";

import { useChat } from "ai/react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Bot, User, Send, Loader, ThumbsUp, ThumbsDown } from "lucide-react";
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
        { id: 'initial-1', role: 'assistant', content: 'Привет! Я ассистент CraftSync AI. Чем я могу помочь вам сегодня?' }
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
        textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 160)}px`;
    }
  }, [input]);

  const onFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input || isLoading) return;
    handleSubmit(e);
  };

  return (
    <div className="h-full flex flex-col max-w-4xl mx-auto px-4">
      <Card className="flex-1 flex flex-col overflow-hidden border-none shadow-none bg-transparent">
        <CardHeader className="px-0">
          <CardTitle>Чат с CraftSync AI</CardTitle>
          <CardDescription>Ваш интеллектуальный бизнес-помощник в стиле ChatGPT</CardDescription>
        </CardHeader>
        
        <CardContent className="flex-1 overflow-y-auto p-0 space-y-6 pb-4 scrollbar-hide">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "flex flex-col space-y-2",
                msg.role === "user" ? "items-end" : "items-start"
              )}
            >
              <div className={cn(
                "flex items-start gap-3 w-full",
                msg.role === "user" ? "flex-row-reverse" : "flex-row"
              )}>
                <Avatar className="h-8 w-8 shrink-0 border border-white/10">
                  {msg.role === "assistant" ? (
                    <AvatarFallback className="bg-primary/10 text-primary"><Bot className="h-4 w-4" /></AvatarFallback>
                  ) : (
                    <>
                        <AvatarImage src={currentUser.avatar} />
                        <AvatarFallback><User className="h-4 w-4" /></AvatarFallback>
                    </>
                  )}
                </Avatar>
                <div
                  className={cn(
                    "rounded-2xl px-4 py-2.5 text-sm max-w-[85%] shadow-sm",
                    msg.role === "user"
                      ? "bg-[#7e22ce] text-white"
                      : "bg-[#111] border border-white/5"
                  )}
                >
                  <div className="prose prose-sm dark:prose-invert">
                    {msg.content}
                  </div>
                  {msg.role === "assistant" && msg.id !== 'initial-1' && (
                    <div className="flex gap-2 mt-2 pt-2 border-t border-white/[0.05]">
                        <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-primary">
                            <ThumbsUp className="h-3 w-3" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-destructive">
                            <ThumbsDown className="h-3 w-3" />
                        </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </CardContent>

        <div className="pt-4 pb-8">
            <form onSubmit={onFormSubmit} className="relative flex items-end w-full">
                <div className="relative flex-1 flex items-end bg-[#111]/80 backdrop-blur-xl border border-white/10 rounded-[26px] shadow-2xl transition-all focus-within:border-white/20 px-4 py-2 gap-2">
                    <Textarea
                        ref={textareaRef}
                        value={input}
                        onChange={handleInputChange}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                textareaRef.current?.form?.requestSubmit();
                            }
                        }}
                        placeholder="Напишите сообщение..."
                        className="min-h-[44px] max-h-[160px] resize-none border-none focus-visible:ring-0 p-2 bg-transparent text-white placeholder:text-white/30"
                        rows={1}
                    />
                    <Button 
                        type="submit" 
                        size="icon" 
                        disabled={isLoading || !input.trim()} 
                        className={cn(
                            "shrink-0 rounded-full h-8 w-8 mb-1 transition-all duration-200",
                            input.trim() ? "bg-white text-black hover:bg-white/90" : "bg-white/10 text-white/20"
                        )}
                    >
                        {isLoading ? <Loader className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                    </Button>
                </div>
            </form>
            <p className="text-[10px] text-center mt-3 text-white/20">
                CraftSync AI может допускать ошибки. Проверяйте важную информацию.
            </p>
        </div>
      </Card>
    </div>
  );
}
