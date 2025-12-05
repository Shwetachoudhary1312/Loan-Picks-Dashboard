"use client";

import { useState } from "react";
import { Send } from "lucide-react"; // Import icon
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
} from "@/components/ui/sheet";

// Define the shape of our Product data
interface Product {
  id: string;
  name: string;
  bank: string;
  rate: number;
}

// Define the shape of a chat message
interface Message {
  role: "user" | "assistant";
  content: string;
}

export function ProductChatSheet({ product }: { product: Product }) {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: `Hello! I can help you with the ${product.name} from ${product.bank}. What would you like to know?` }
  ]);
  const [inputValue, setInputValue] = useState("");

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    // 1. Add User Message
    const newMessages: Message[] = [
      ...messages,
      { role: "user", content: inputValue }
    ];
    setMessages(newMessages);
    setInputValue("");

    // 2. Simulate AI Response (Fake for now)
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "That is a great question! This is a simulated response demonstrating the UI." }
      ]);
    }, 1000);
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button className="w-full mt-4 bg-slate-900 text-white hover:bg-slate-800">
          Ask About Product
        </Button>
      </SheetTrigger>
      
      <SheetContent className="w-[400px] sm:w-[540px] flex flex-col h-full">
        <SheetHeader className="mb-4">
          <SheetTitle>{product.bank} - {product.name}</SheetTitle>
          <SheetDescription>
             Interest Rate: <span className="font-bold text-blue-600">{product.rate}%</span>
          </SheetDescription>
        </SheetHeader>

        {/* Chat History Area */}
        <ScrollArea className="flex-1 pr-4 border rounded-md p-4 bg-slate-50">
          <div className="space-y-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`rounded-lg px-4 py-2 max-w-[80%] text-sm ${
                    msg.role === "user"
                      ? "bg-blue-600 text-white"
                      : "bg-white border text-slate-800"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="mt-4 flex gap-2">
          <Input 
            placeholder="Type your question..." 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
          />
          <Button onClick={handleSendMessage} size="icon">
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}