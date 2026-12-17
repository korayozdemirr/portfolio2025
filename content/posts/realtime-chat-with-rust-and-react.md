---
title: "Building a Real-Time Chat App with Rust (Axum) and React"
excerpt: "How I built a low-latency WebSocket chat server in Rust using Axum and tokio::sync::broadcast, paired with a React 19 frontend."
date: "2026-12-17"
readTime: "8 min read"
---

Real-time applications demand predictable latency and rock-solid concurrency. Pairing a **Rust** backend (`axum` + `tokio`) with a **React** frontend gives you both memory-safe, lock-free WebSocket fan-out on the server and a responsive UI in the browser.

In this post, I walk through **RustPulse Chat**—a full-stack real-time chat application whose complete source code is available on GitHub: [korayozdemirr/rust-react-chat](https://github.com/korayozdemirr/rust-react-chat).

![Rust Axum WebSocket and React Chat Architecture](/blog/rust-react-chat/architecture-diagram.svg)

## 1. Architecture Overview

The system is split into two focused parts:

- **Backend (`server/`):** An `axum` HTTP/WebSocket server listening on `:8080` with `/ws` for WebSocket upgrades and `/health` for status checks.
- **Frontend (`client/`):** A React 19 + Vite + Tailwind CSS client connecting directly to `/ws`, displaying online user counts, join/leave events, and live messages.

Instead of managing a mutable list of client sockets behind a `Mutex`, the Rust server uses `tokio::sync::broadcast`. Every connected WebSocket task subscribes to the broadcast channel and runs a `tokio::select!` loop to concurrently read from the socket and forward broadcast messages.

## 2. The Rust WebSocket Server (`axum` + `tokio`)

Each connection increments an `Arc<AtomicUsize>` counter and enters a `tokio::select!` loop:

```rust
loop {
    tokio::select! {
        // Forward broadcast messages to this client
        Ok(msg) = rx.recv() => {
            if socket.send(Message::Text(msg.into())).await.is_err() {
                break;
            }
        }
        // Receive incoming messages from this client
        Some(Ok(msg)) = socket.recv() => {
            if let Message::Text(raw) = msg {
                if let Ok(client_msg) = serde_json::from_str::<ClientMessage>(&raw) {
                    // Validate and broadcast outbound ServerMessage
                }
            }
        }
        else => break,
    }
}
```

Why this pattern works so well:
- **Zero lock contention:** `broadcast::Sender` clones cheaply per connection without blocking other clients.
- **Typed JSON protocol:** `serde` deserializes `ClientMessage` (`join`, `chat`) and serializes `ServerMessage` with server-generated timestamps and `online_count`.
- **Clean disconnect handling:** Dropping out of the loop automatically decrements `online_count` and notifies the room when a user leaves.

## 3. The React Chat Interface

On the frontend, a `useEffect` hook manages the WebSocket lifecycle, automatically sends a `join` event on connect, and schedules a 2-second reconnect if the connection drops:

```jsx
socket.onopen = () => {
  setStatus("connected");
  socket.send(JSON.stringify({ kind: "join", username }));
};

socket.onmessage = (event) => {
  const payload = JSON.parse(event.data);
  if (typeof payload.online_count === "number") {
    setOnlineCount(payload.online_count);
  }
  setMessages((prev) => [...prev, payload]);
};
```

![RustPulse Chat UI Preview](/blog/rust-react-chat/chat-ui-preview.svg)

## 4. Running Locally

Start the Rust WebSocket server:

```bash
cd server
cargo run
```

Start the React frontend in a second terminal:

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173` in two or more browser tabs to see instant message broadcasting and live online user tracking in action.

## Source Code

Explore the full source code, unit tests, and setup instructions on GitHub:
[https://github.com/korayozdemirr/rust-react-chat](https://github.com/korayozdemirr/rust-react-chat)
