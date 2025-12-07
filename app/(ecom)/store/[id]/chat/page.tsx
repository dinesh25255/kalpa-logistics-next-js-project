"use client";
import { useState, useRef, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  Send,
  Paperclip,
  Image as ImageIcon,
  MoreVertical,
  Phone,
  Video,
  Info,
  Smile,
  Check,
  CheckCheck,
  ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { mockVendor } from "../../data/mockdata";

interface Message {
  id: string;
  content: string;
  sender: "user" | "vendor";
  timestamp: Date;
  status: "sent" | "delivered" | "read";
  type: "text" | "image" | "product";
  productData?: {
    name: string;
    image: string;
    price: number;
  };
}

const initialMessages: Message[] = [
  {
    id: "1",
    content: "Hello! Welcome to Himalayan Crafts. How can I help you today?",
    sender: "vendor",
    timestamp: new Date(Date.now() - 3600000),
    status: "read",
    type: "text",
  },
  {
    id: "2",
    content:
      "Hi! I'm interested in the Singing Bowl Set. Is it still available?",
    sender: "user",
    timestamp: new Date(Date.now() - 3500000),
    status: "read",
    type: "text",
  },
  {
    id: "3",
    content:
      "Yes, it's available! The Singing Bowl Set is one of our best sellers. It comes with a wooden striker and a cushion.",
    sender: "vendor",
    timestamp: new Date(Date.now() - 3400000),
    status: "read",
    type: "text",
  },
  {
    id: "4",
    content: "Here's the product you're interested in:",
    sender: "vendor",
    timestamp: new Date(Date.now() - 3300000),
    status: "read",
    type: "product",
    productData: {
      name: "Singing Bowl Set",
      image:
        "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=200&h=200&fit=crop",
      price: 3500,
    },
  },
];

const ChatMessage = () => {
  const { id } = useParams();
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [newMessage, setNewMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!newMessage.trim()) return;

    const message: Message = {
      id: Date.now().toString(),
      content: newMessage,
      sender: "user",
      timestamp: new Date(),
      status: "sent",
      type: "text",
    };

    setMessages((prev) => [...prev, message]);
    setNewMessage("");

    // Simulate vendor typing and response
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const response: Message = {
        id: (Date.now() + 1).toString(),
        content: "Thank you for your message! I'll get back to you shortly.",
        sender: "vendor",
        timestamp: new Date(),
        status: "delivered",
        type: "text",
      };
      setMessages((prev) => [...prev, response]);
    }, 2000);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const formatDate = (date: Date) => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) return "Today";
    if (date.toDateString() === yesterday.toDateString()) return "Yesterday";
    return date.toLocaleDateString();
  };

  return (
    <div className="fixed inset-0 z-100 flex flex-col bg-background">
      {/* Header - Sticky */}
      <header className="sticky top-0 z-50 border-b bg-card/95 backdrop-blur-md shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center justify-between gap-2">
            {/* Left: Back + Vendor Info */}
            <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
              <Link href={`/store/${id || mockVendor.id}`}>
                <Button
                  variant="ghost"
                  size="icon"
                  className="shrink-0 h-9 w-9"
                >
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </Link>

              <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                <div className="relative shrink-0">
                  <img
                    src={mockVendor.logo}
                    alt={mockVendor.name}
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover ring-2 ring-background"
                  />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 sm:w-3 sm:h-3 bg-green-500 rounded-full border-2 border-card" />
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <h1 className="font-semibold text-sm sm:text-base truncate">
                      {mockVendor.name}
                    </h1>
                    {mockVendor.isVerified && (
                      <Badge
                        variant="secondary"
                        className="text-[10px] py-0 h-4 shrink-0 bg-orange-50 dark:bg-orange-500/10 text-orange-600 dark:text-orange-500 border-orange-200 dark:border-orange-500/20"
                      >
                        Verified
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-green-600 dark:text-green-500">
                    Online
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Action Buttons */}
            <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
              <Button
                variant="ghost"
                size="icon"
                className="hidden md:flex h-9 w-9"
              >
                <Phone className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="hidden sm:flex h-9 w-9"
              >
                <Video className="h-4 w-4" />
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-9 w-9">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem>
                    <Info className="h-4 w-4 mr-2" />
                    View Store
                  </DropdownMenuItem>
                  <DropdownMenuItem>Block Vendor</DropdownMenuItem>
                  <DropdownMenuItem className="text-destructive">
                    Report
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      {/* Messages - Scrollable Area */}
      <div className="flex-1 overflow-y-auto ">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
          <div className="space-y-3 sm:space-y-4">
            {/* Date Separator */}
            <div className="flex items-center justify-center sticky top-0 z-10 py-2">
              <span className="px-3 py-1 text-xs text-muted-foreground bg-muted/90 backdrop-blur-sm rounded-full shadow-sm">
                {formatDate(messages[0]?.timestamp || new Date())}
              </span>
            </div>

            <AnimatePresence>
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`flex px-10 ${
                    message.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] sm:max-w-[75%] md:max-w-[65%] ${
                      message.sender === "user" ? "order-2" : ""
                    }`}
                  >
                    {message.sender === "vendor" && (
                      <img
                        src={mockVendor.logo}
                        alt=""
                        className="w-6 h-6 rounded-full mb-1.5"
                      />
                    )}

                    {message.type === "product" && message.productData ? (
                      <Link href={`/product/prod-002`}>
                        <div className="p-3 rounded-2xl bg-card border hover:border-orange-500 transition-all duration-200 hover:shadow-md">
                          <div className="flex gap-3">
                            <img
                              src={message.productData.image}
                              alt={message.productData.name}
                              className="w-14 h-14 sm:w-16 sm:h-16 rounded-lg object-cover"
                            />
                            <div className="min-w-0">
                              <p className="font-medium text-sm line-clamp-2">
                                {message.productData.name}
                              </p>
                              <p className="text-orange-600 dark:text-orange-500 font-semibold text-sm sm:text-base mt-1">
                                Rs. {message.productData.price.toLocaleString()}
                              </p>
                            </div>
                          </div>
                        </div>
                      </Link>
                    ) : (
                      <div
                        className={`px-3 sm:px-4 py-2 sm:py-2.5 rounded-2xl wrap-break-word ${
                          message.sender === "user"
                            ? "bg-orange-500 text-white rounded-br-sm"
                            : "bg-muted rounded-bl-sm"
                        }`}
                      >
                        <p className="text-sm leading-relaxed">
                          {message.content}
                        </p>
                      </div>
                    )}

                    <div
                      className={`flex items-center gap-1 mt-1 px-1 ${
                        message.sender === "user" ? "justify-end" : ""
                      }`}
                    >
                      <span className="text-[10px] text-muted-foreground">
                        {formatTime(message.timestamp)}
                      </span>
                      {message.sender === "user" &&
                        (message.status === "read" ? (
                          <CheckCheck className="h-3 w-3 text-orange-500" />
                        ) : (
                          <Check className="h-3 w-3 text-muted-foreground" />
                        ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing Indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-2 px-10"
              >
                <img
                  src={mockVendor.logo}
                  alt=""
                  className="w-6 h-6 rounded-full"
                />
                <div className="px-4 py-2.5 rounded-2xl bg-muted rounded-bl-sm">
                  <div className="flex gap-1">
                    <span
                      className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce"
                      style={{ animationDelay: "0ms" }}
                    />
                    <span
                      className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce"
                      style={{ animationDelay: "150ms" }}
                    />
                    <span
                      className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce"
                      style={{ animationDelay: "300ms" }}
                    />
                  </div>
                </div>
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>
      </div>

      {/* Input Area - Fixed Bottom */}
      <div className="border-t bg-card/95 backdrop-blur-md shadow-lg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
          <div className="flex items-end gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="shrink-0 h-9 w-9 sm:h-10 sm:w-10 mb-0.5"
            >
              <Paperclip className="h-4 w-4 sm:h-5 sm:w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="shrink-0 h-9 w-9 sm:h-10 sm:w-10 mb-0.5 hidden sm:flex"
            >
              <ImageIcon className="h-4 w-4 sm:h-5 sm:w-5" />
            </Button>

            <div className="flex-1 relative">
              <Input
                ref={inputRef}
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) =>
                  e.key === "Enter" && !e.shiftKey && handleSend()
                }
                placeholder="Type a message..."
                className="pr-10 sm:pr-12 rounded-full min-h-[40px] sm:min-h-[44px] resize-none"
              />
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
              >
                <Smile className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground" />
              </Button>
            </div>

            <Button
              onClick={handleSend}
              size="icon"
              className="shrink-0 rounded-full h-9 w-9 sm:h-10 sm:w-10 mb-0.5 bg-orange-500 hover:bg-orange-600 text-white"
              disabled={!newMessage.trim()}
            >
              <Send className="h-4 w-4 sm:h-5 sm:w-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
