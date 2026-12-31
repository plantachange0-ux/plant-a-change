"use client";

import { FormEvent, useState } from "react";

type Message = { role: "user" | "assistant"; content: string };

const starterQuestions = [
  "What is Plant a Change?",
  "What projects can I explore?",
  "Give me one small environmental action.",
  "How can I contact the team?"
];

export default function PlantBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hi! I’m the Plant a Change AI guide. Ask me about our mission, projects, environmental learning, or ways to get involved."
    }
  ]);
  const [error, setError] = useState("");

  async function sendMessage(value: string) {
    const text = value.trim();
    if (!text || busy) return;

    const nextMessages: Message[] = [...messages, { role: "user", content: text }];
    setMessages(nextMessages);
    setInput("");
    setError("");
    setBusy(true);

    try {
      const response = await fetch("/api/plantbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages.slice(-12) })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "The guide is having trouble right now.");
      setMessages((current) => [...current, { role: "assistant", content: data.reply }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Please try again in a moment.");
    } finally {
      setBusy(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage(input);
  }

  return (
    <div className="plantbot-root">
      {open && (
        <section className="plantbot-panel" aria-label="Plant a Change AI guide">
          <header className="plantbot-heading">
            <div>
              <strong>Plant a Change AI Guide</strong>
              <small>Ask a question • powered by OpenAI</small>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close guide">×</button>
          </header>

          <div className="plantbot-messages" aria-live="polite">
            {messages.map((message, index) => (
              <p key={index} className={message.role === "assistant" ? "plantbot-message bot" : "plantbot-message visitor"}>
                {message.content}
              </p>
            ))}
            {busy && <p className="plantbot-message bot">Thinking…</p>}
          </div>

          {messages.length <= 1 && (
            <div className="plantbot-choices">
              {starterQuestions.map((question) => (
                <button key={question} type="button" disabled={busy} onClick={() => void sendMessage(question)}>
                  {question}
                </button>
              ))}
            </div>
          )}

          {error && <p className="plantbot-error" role="alert">{error}</p>}

          <form className="plantbot-form" onSubmit={handleSubmit}>
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask me anything about Plant a Change…"
              aria-label="Your question"
              maxLength={1000}
              disabled={busy}
            />
            <button type="submit" disabled={busy || !input.trim()}>Send</button>
          </form>
          <p className="plantbot-disclaimer">
            AI answers can make mistakes. Please don’t share private information.
          </p>
        </section>
      )}

      <button type="button" className="plantbot-launch" onClick={() => setOpen((value) => !value)} aria-expanded={open}>
        <span className="plantbot-mark" aria-hidden="true">P</span>
        {open ? "Close guide" : "Ask the Plant a Change guide"}
      </button>
    </div>
  );
}
