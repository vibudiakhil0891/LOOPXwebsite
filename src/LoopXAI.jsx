

import { useEffect, useRef, useState } from "react";
import {
    Bot,
    X,
    Send,
    Sparkles,
    MessageCircle,
    RotateCcw,
} from "lucide-react";
import "./LoopXAI.css";

const welcomeMessage = {
    role: "assistant",
    content:
        "Hi! I'm LoopX AI, your digital assistant from LoopX Technologies. 👋\n\nI can help you explore our services, learn about internships, or discuss your next technology project.\n\nWhat would you like to know?",
};

const suggestions = [
    "What services does LoopX offer?",
    "How can I apply for an internship?",
    "Help me plan a website",
];

export default function LoopXAI() {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState([welcomeMessage]);
    const [isTyping, setIsTyping] = useState(false);
    const [error, setError] = useState("");
    const messagesEndRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "end",
        });
    }, [messages, isTyping]);

    function resetChat() {
        setMessages([welcomeMessage]);
        setInput("");
        setError("");
        setIsTyping(false);
    }

    async function sendMessage(text = input) {
        const message = text.trim();

        if (!message || isTyping) return;

        setMessages((previous) => [
            ...previous,
            { role: "user", content: message },
        ]);

        setInput("");
        setError("");
        setIsTyping(true);

        try {
            const apiBase =
                import.meta.env.VITE_API_BASE_URL ||
                "http://127.0.0.1:8000";

            const response = await fetch(`${apiBase}/api/ai/chat/`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    message,
                    history: messages
                        .filter(
                            (item) =>
                                item.role === "user" ||
                                item.role === "assistant"
                        )
                        .slice(-10),
                }),
            });

            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                throw new Error(
                    data.error || "LoopX AI could not respond right now."
                );
            }

            setMessages((previous) => [
                ...previous,
                {
                    role: "assistant",
                    content: data.reply || "I couldn't generate a response.",
                },
            ]);
        } catch {
            setError(
                "I couldn't connect to LoopX AI. Please check that the backend and AI service are running."
            );
        } finally {
            setIsTyping(false);
        }
    }

    return (
        <div className="loopx-ai-root">
            {isOpen && (
                <section
                    className="loopx-ai-panel"
                    role="dialog"
                    aria-label="LoopX AI assistant"
                    aria-modal="false"
                >
                    <header className="loopx-ai-header">
                        <div className="loopx-ai-brand">
                            <div className="loopx-ai-avatar">
                                <Bot size={23} />
                                <span className="loopx-ai-online" />
                            </div>

                            <div>
                                <h2>LoopX AI</h2>
                                <p>AI Assistant · LoopX Technologies</p>
                            </div>
                        </div>

                        <div className="loopx-ai-header-actions">
                            <button
                                type="button"
                                onClick={resetChat}
                                aria-label="Start a new chat"
                                title="New chat"
                            >
                                <RotateCcw size={17} />
                            </button>

                            <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                aria-label="Close LoopX AI"
                            >
                                <X size={21} />
                            </button>
                        </div>
                    </header>

                    <div className="loopx-ai-messages" aria-live="polite">
                        <div className="loopx-ai-intro">
                            <Sparkles size={15} />
                            Your ideas, one conversation away.
                        </div>

                        {messages.map((message, index) => (
                            <div
                                className={`loopx-ai-message ${message.role === "user" ? "user" : "assistant"
                                    }`}
                                key={`${index}-${message.role}`}
                            >
                                {message.role === "assistant" && (
                                    <span className="loopx-ai-message-icon">
                                        <Bot size={16} />
                                    </span>
                                )}

                                <div className="loopx-ai-bubble">
                                    {message.content}
                                </div>
                            </div>
                        ))}

                        {messages.length === 1 && (
                            <div className="loopx-ai-suggestions">
                                <p>Try asking</p>

                                {suggestions.map((suggestion) => (
                                    <button
                                        type="button"
                                        key={suggestion}
                                        disabled={isTyping}
                                        onClick={() => sendMessage(suggestion)}
                                    >
                                        {suggestion}
                                    </button>
                                ))}
                            </div>
                        )}

                        {isTyping && (
                            <div className="loopx-ai-typing">
                                <span />
                                <span />
                                <span />
                                <small>LoopX AI is thinking...</small>
                            </div>
                        )}

                        {error && (
                            <div className="loopx-ai-error" role="alert">
                                {error}
                            </div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>

                    <form
                        className="loopx-ai-composer"
                        onSubmit={(event) => {
                            event.preventDefault();
                            sendMessage();
                        }}
                    >
                        <input
                            value={input}
                            onChange={(event) => setInput(event.target.value)}
                            placeholder="Ask LoopX AI anything..."
                            aria-label="Message LoopX AI"
                            maxLength={2000}
                            disabled={isTyping}
                        />

                        <button
                            type="submit"
                            disabled={!input.trim() || isTyping}
                            aria-label="Send message"
                        >
                            <Send size={18} />
                        </button>
                    </form>

                    <footer className="loopx-ai-footer">
                        AI can make mistakes. Verify important information.
                    </footer>
                </section>
            )}

            <button
                type="button"
                className={`loopx-ai-launcher ${isOpen ? "active" : ""}`}
                onClick={() => setIsOpen((previous) => !previous)}
                aria-label={isOpen ? "Close LoopX AI chat" : "Open LoopX AI chat"}
                aria-expanded={isOpen}
            >
                {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
                {!isOpen && <span>Ask LoopX AI</span>}
            </button>
        </div>
    );
}
