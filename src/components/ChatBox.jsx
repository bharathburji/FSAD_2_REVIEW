import React, { useState } from "react";

function ChatBox() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = async () => {
    if (!message) return;

    const studentId = localStorage.getItem("studentId");

    const userMsg = { sender: "user", text: message };

    try {
      const res = await fetch("http://localhost:8084/ai/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          studentId,
          message
        })
      });

      const reply = await res.text();

      const botMsg = { sender: "bot", text: reply };

      // 🔥 Add both messages
      setChat((prev) => [...prev, userMsg, botMsg]);

      setMessage("");

    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={styles.container}>

      <h3>🤖 AI Mentor</h3>

      {/* 🔥 Chat Messages */}
      <div style={styles.chatBox}>
        {chat.map((c, i) => (
          <div
            key={i}
            style={{
              textAlign: c.sender === "user" ? "right" : "left",
              margin: "5px 0"
            }}
          >
            <span
              style={{
                background: c.sender === "user" ? "#00c6ff" : "#eee",
                color: c.sender === "user" ? "white" : "black",
                padding: "8px",
                borderRadius: "10px",
                display: "inline-block"
              }}
            >
              {c.text}
            </span>
          </div>
        ))}
      </div>

      {/* 🔥 Input */}
      <div style={styles.inputBox}>
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask something..."
          style={styles.input}
        />

        <button onClick={sendMessage} style={styles.button}>
          Send
        </button>
      </div>

    </div>
  );
}

const styles = {
  container: {
    padding: "10px"
  },
  chatBox: {
    height: "200px",
    overflowY: "auto",
    border: "1px solid #ccc",
    padding: "10px",
    marginBottom: "10px",
    background: "#fafafa"
  },
  inputBox: {
    display: "flex",
    gap: "10px"
  },
  input: {
    flex: 1,
    padding: "8px"
  },
  button: {
    padding: "8px 15px",
    background: "#00c6ff",
    color: "white",
    border: "none",
    cursor: "pointer"
  }
};

export default ChatBox;