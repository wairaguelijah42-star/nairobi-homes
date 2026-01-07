"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Send, User } from "lucide-react";
import { useUser } from "@clerk/nextjs";

interface Message {
    id: string;
    sender: "user" | "landlord";
    text: string;
    timestamp: Date;
}

export function Chat({ landlordName = "Landlord" }: { landlordName?: string }) {
    const { user } = useUser();
    const [messages, setMessages] = useState<Message[]>([
        {
            id: "1",
            sender: "landlord",
            text: `Hello! I'm ${landlordName}. How can I help you with this property?`,
            timestamp: new Date(),
        },
    ]);
    const [newMessage, setNewMessage] = useState("");
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [messages]);

    const handleSendMessage = () => {
        if (!newMessage.trim()) return;

        const userMsg: Message = {
            id: Date.now().toString(),
            sender: "user",
            text: newMessage,
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMsg]);
        setNewMessage("");

        // Mock auto-reply
        setTimeout(() => {
            const replyMsg: Message = {
                id: (Date.now() + 1).toString(),
                sender: "landlord",
                text: "Thanks for your inquiry! I'll get back to you shortly.",
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, replyMsg]);
        }, 1000);
    };

    return (
        <div className="flex flex-col h-[400px]">
            <ScrollArea className="flex-1 p-4 border rounded-md mb-4 bg-slate-50">
                <div className="flex flex-col gap-4">
                    {messages.map((msg) => (
                        <div
                            key={msg.id}
                            className={`flex gap-2 ${msg.sender === "user" ? "flex-row-reverse" : "flex-row"
                                }`}
                        >
                            <Avatar className="h-8 w-8">
                                <AvatarFallback>
                                    {msg.sender === "user" ? (user?.fullName?.[0] || user?.emailAddresses[0]?.emailAddress[0] || "U") : "L"}
                                </AvatarFallback>
                            </Avatar>
                            <div
                                className={`p-3 rounded-lg max-w-[80%] text-sm ${msg.sender === "user"
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-white border shadow-sm"
                                    }`}
                            >
                                {msg.text}
                            </div>
                        </div>
                    ))}
                    <div ref={scrollRef} />
                </div>
            </ScrollArea>
            <div className="flex gap-2">
                <Input
                    placeholder="Type a message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                />
                <Button size="icon" onClick={handleSendMessage}>
                    <Send className="h-4 w-4" />
                </Button>
            </div>
        </div>
    );
}
