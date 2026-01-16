import { useState, useRef, useEffect } from "react";

function ChatBot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const chatEndRef = useRef(null);

  const getReply = (text) => {
  const t = text.toLowerCase();

  if (t.includes("help"))
    return "We provide basic healthcare guidance, connect patients with volunteers, and assist with urgent needs.";

  if (t.includes("volunteer"))
    return "You can register as a volunteer using the form above. Our team will contact you after review.";

  if (t.includes("contact"))
    return "You can reach us at support@jaruratcare.org for direct assistance.";

  if (t.includes("doctor") || t.includes("medical"))
    return "We do not replace doctors, but we help connect people with basic medical guidance and local resources.";

  if (t.includes("free"))
    return "Most of our services are provided free of cost with the help of volunteers and donors.";

  if (t.includes("emergency"))
    return "In case of a medical emergency, please contact your nearest hospital or emergency service immediately.";

  if (t.includes("location"))
    return "Currently, our services are focused in select regions. Please register so we can guide you better.";

  if (t.includes("how long"))
    return "Response time usually depends on urgency, but we try to respond within 24 hours.";

  return "Thank you for reaching out. Please share more details, and our team will assist you.";
};


  const send = () => {
    if (!input.trim()) return;

    const reply = getReply(input);

    setMessages((prev) => [
      ...prev,
      { from: "user", text: input },
      { from: "bot", text: reply }
    ]);

    setInput("");
  };

  // Auto-scroll to latest message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="card">
      <h2>AI FAQ Assistant</h2>

      {/* Show chatbox only after first message */}
      {messages.length > 0 && (
        <div className="chatbox">
          {messages.map((m, i) => (
            <p key={i}>
              <strong>{m.from === "user" ? "You" : "Care Assistant"}:</strong> {m.text}
            </p>
          ))}
          <div ref={chatEndRef} />
        </div>
      )}

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Ask a question..."
      />
      <button onClick={send}>Send</button>
    </div>
  );
}

export default ChatBot;
