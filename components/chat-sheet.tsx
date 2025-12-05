import { useState } from "react"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Product, ChatMessage } from "@/types"

interface ChatSheetProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
}

export function ChatSheet({ isOpen, onClose, product }: ChatSheetProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)

  if (!product) return null;

  const handleSend = async () => {
    if (!input.trim()) return;

    const newHistory = [...messages, { role: 'user', content: input } as ChatMessage];
    setMessages(newHistory);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch('/api/ai/ask', {
        method: 'POST',
        body: JSON.stringify({
          productId: product.id,
          message: input,
          history: messages 
        })
      });
      
      const data = await res.json();
      // Fail-safe if API errors out
      const aiResponse = data.answer || "Sorry, I couldn't connect to the server.";
      setMessages([...newHistory, { role: 'assistant', content: aiResponse }]);
    } catch (err) {
      console.error(err);
      setMessages([...newHistory, { role: 'assistant', content: "Error connecting to AI." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-[400px] sm:w-[540px] flex flex-col h-full">
        <SheetHeader>
          <SheetTitle>Chat about {product.name}</SheetTitle>
          <SheetDescription>Ask questions regarding fees and eligibility.</SheetDescription>
        </SheetHeader>
        
        <ScrollArea className="flex-1 my-4 p-4 border rounded-md bg-gray-50">
           {messages.map((m, i) => (
             <div key={i} className={`mb-4 flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
               <div className={`max-w-[80%] p-3 rounded-lg text-sm ${m.role === 'user' ? 'bg-blue-600 text-white' : 'bg-white border'}`}>
                 {m.content}
               </div>
             </div>
           ))}
           {loading && <div className="text-sm text-gray-500 animate-pulse">AI is typing...</div>}
        </ScrollArea>

        <div className="flex gap-2">
          <Input 
            value={input} 
            onChange={(e) => setInput(e.target.value)} 
            placeholder="Type your question..." 
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          <Button onClick={handleSend} disabled={loading}>Send</Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}