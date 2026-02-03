"use client";

import { useFormState } from "react-dom";
import { chatAction } from "@/app/dashboard/actions";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Bot, User, Send, Loader } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { user as currentUser } from "@/lib/placeholder-data";
import { cn } from "@/lib/utils";

type Message = {
  role: "user" | "model";
  content: { text: string }[];
};

export default function AiChatPage() {
  const [state, formAction] = useFormState(chatAction, { result: undefined, error: undefined, fieldErrors: undefined });
  const { toast } = useToast();
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      content: [{ text: "Привет! Я Артемида, ваш ИИ-помощник. Чем могу помочь сегодня?" }],
    },
  ]);
  const form = useForm<{ message: string }>();
  const { register, handleSubmit, reset, formState, watch } = form;
  const messagesEndRef = useRef<null | HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const message = watch("message");
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);
  
  useEffect(() => {
    if (state?.result?.message) {
      setMessages((prev) => [
        ...prev,
        { role: "model", content: [{ text: state.result.message }] },
      ]);
    }
     if (state?.error) {
      toast({
        variant: "destructive",
        title: "Ошибка!",
        description: state.error,
      });
      // remove last user message on error
       setMessages((prev) => {
         if (prev.length > 0 && prev[prev.length - 1].role === 'user') {
           return prev.slice(0, prev.length - 1);
         }
         return prev;
       });
    }
  }, [state, toast]);

  useEffect(() => {
    if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
        textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [message]);


  const onSubmit = (data: { message: string }) => {
    if (!data.message.trim()) return;

    const historyForApi = messages.map(m => ({ role: m.role, content: m.content }));

    setMessages((prev) => [
      ...prev,
      { role: "user", content: [{ text: data.message }] },
    ]);
    
    const formData = new FormData();
    formData.append("message", data.message);
    formData.append("history", JSON.stringify(historyForApi));

    formAction(formData);
    reset({ message: "" });
  };
  
  const { ref: formRef, ...rest } = register("message");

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
          {messages.map((msg, index) => (
            <div
              key={index}
              className={cn(
                "flex items-start gap-3",
                msg.role === "user" ? "justify-end" : "justify-start"
              )}
            >
              {msg.role === "model" && (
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
                <p className="text-sm whitespace-pre-wrap">{msg.content[0].text}</p>
              </div>
               {msg.role === "user" && (
                <Avatar>
                  <AvatarImage src={currentUser.avatar} />
                  <AvatarFallback><User /></AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          {formState.isSubmitting && (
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
          <form onSubmit={handleSubmit(onSubmit)} className="flex items-center gap-2">
            <Textarea
              {...rest}
              ref={(e) => {
                formRef(e)
                // @ts-ignore
                textareaRef.current = e
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  handleSubmit(onSubmit)()
                }
              }}
              placeholder="Спросите что-нибудь... (Shift + Enter для новой строки)"
              autoComplete="off"
              disabled={formState.isSubmitting}
              rows={1}
              className="resize-none min-h-[40px] max-h-40"
            />
            <Button type="submit" size="icon" disabled={formState.isSubmitting}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}
