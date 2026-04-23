# PROMPT 07 — AI Chatbot Feature

## Haji Guidance 2026 · RAG-Powered Assistant

---

## Objective

Implement the public **AI Chatbot** feature as an intelligent assistant for Hajj and Umrah guidance.

The chatbot answers questions based on the official Kemenag RI 1447H/2026M books:

- _Doa & Zikir Manasik Haji dan Umrah_
- _Tuntunan Manasik Haji dan Umrah_

The backend is powered by an **n8n webhook** connected to a **Pinecone RAG pipeline** with an **OpenAI LLM**. The frontend calls the webhook via `chatService.ts` using environment variables — the API key is never exposed to components or hooks.

This feature is **online-only**. It detects connectivity via native browser APIs and gracefully disables itself when the device is offline, consistent with the app's PWA design.

---

## Prerequisites

- Prompt 01 complete — `AppShell`, `BottomNav`, `useJsonCache`, design tokens all available
- Shared UI components exist: `Button`, `Card`, `EmptyState`
- `useAppStore` exists for global UI state
- Environment variables available in `.env`

---

## Environment Variables

```bash
# .env  ← DO NOT commit to git
VITE_N8N_WEBHOOK_URL=https://<n8n-domain>/webhook/haji-chat
VITE_N8N_API_KEY=your-secure-api-key-here
```

````

> Both variables are used **only** inside `src/features/chat/services/chatService.ts`.
> Never reference them in components or hooks directly.

---

## Files to Create

```text
src/
├── pages/
│   └── ChatPage.tsx
│
└── features/
    └── chat/
        ├── index.ts
        ├── types/
        │   └── chat.types.ts
        ├── hooks/
        │   └── useChatSession.ts
        ├── services/
        │   └── chatService.ts
        ├── views/
        │   └── ChatView.tsx
        └── components/
            ├── MessageBubble.tsx
            ├── TypingIndicator.tsx
            ├── SuggestionChips.tsx
            └── ChatInput.tsx

src/features/home/components/
└── ChatBanner.tsx              ← homepage entry point
```

---

## Route

```tsx
{ path: '/chat', element: <ChatPage /> }
```

`ChatPage.tsx` renders inside `AppShell`. The `TopBar` shows **"Asisten Haji"** as the title. The main `BottomNav` is **hidden** on this route — `ChatView` manages its own fixed input bar at the bottom.

### Hide BottomNav on chat route

In `AppShell.tsx`, add:

```tsx
const hideBottomNav = location.pathname === '/chat';
```

Conditionally suppress the bottom nav when on `/chat`.

---

## Homepage Entry Point

Add a prominent **chat entry banner** to `HomePage.tsx`, placed directly **below** `JadwalHajiBanner` and **above** the main feature grid.

### `ChatBanner.tsx`

Location: `src/features/home/components/ChatBanner.tsx`

```text
┌──────────────────────────────────────────────┐
│  🤖  Asisten Haji AI                    →    │
│  Tanya seputar doa, manasik, dan ibadah haji │
│  Didukung Kemenag RI 1447H               [→] │
└──────────────────────────────────────────────┘
```

**Online state** (default):

- Background: `var(--color-primary)` with subtle radial gradient overlay
- Text: white
- Right arrow icon: `ChevronRight` from Lucide
- Rounded card: `var(--radius-lg)`
- Shadow: `var(--shadow-card)`
- On tap: navigate to `/#/chat`
- On press: `active:scale-[0.98]` transition

**Offline state**:

- Same layout, but with `"Offline"` pill badge top-right
- Badge: background `#ffdddd`, text `var(--color-error)`, font-size `11px`
- Opacity: `0.5`
- `pointer-events: none` — tap does nothing
- Sub-label changes to: `"Memerlukan koneksi internet"`

Offline detection in `ChatBanner`:

```ts
const [isOffline, setIsOffline] = useState(!navigator.onLine);

useEffect(() => {
    const onOnline = () => setIsOffline(false);
    const onOffline = () => setIsOffline(true);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
        window.removeEventListener('online', onOnline);
        window.removeEventListener('offline', onOffline);
    };
}, []);
```

---

## Type Model

```ts
// chat.types.ts

export type MessageRole = 'user' | 'assistant';

export interface ChatMessage {
    id: string; // crypto.randomUUID()
    role: MessageRole;
    content: string;
    timestamp: number; // Date.now()
    isError?: boolean; // true for network/API error messages
}

export interface ChatSession {
    messages: ChatMessage[];
    isLoading: boolean;
    error: string | null;
    isOffline: boolean;
}

export interface SendMessagePayload {
    chatInput: string;
}

export interface ChatApiResponse {
    output?: string;
    reply?: string; // fallback field name
}
```

---

## Service Layer

### `chatService.ts`

The only place that reads `VITE_N8N_WEBHOOK_URL` and `VITE_N8N_API_KEY`.

```ts
export async function sendChatMessage(userInput: string): Promise<string>;
```

Behavior:

- `POST` to `import.meta.env.VITE_N8N_WEBHOOK_URL`
- Header: `Authorization: Bearer {VITE_N8N_API_KEY}`
- Header: `Content-Type: application/json`
- Body: `{ "chatInput": userInput }`
- Return `data.output ?? data.reply ?? ''`
- Throw a typed error on non-2xx response or network failure

Timeout:

- Abort request after **30 seconds** using `AbortController`
- On timeout: throw `Error('Request timeout. Silakan coba lagi.')`

---

## Core Hook

### `useChatSession.ts`

```ts
interface UseChatSessionReturn {
    messages: ChatMessage[];
    isLoading: boolean;
    isOffline: boolean;
    sendMessage: (text: string) => Promise<void>;
    clearSession: () => void;
}
```

**Connectivity detection:**

```ts
const [isOffline, setIsOffline] = useState(!navigator.onLine);

useEffect(() => {
    const onOnline = () => setIsOffline(false);
    const onOffline = () => setIsOffline(true);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
        window.removeEventListener('online', onOnline);
        window.removeEventListener('offline', onOffline);
    };
}, []);
```

**`sendMessage(text)` behavior:**

1. If `isOffline === true`: append inline error message and return early — do NOT call `chatService`
    ```
    "Tidak ada koneksi internet. Fitur ini memerlukan koneksi aktif untuk menjawab pertanyaan Anda."
    ```
2. Append user message immediately
3. Set `isLoading: true`
4. Call `chatService.sendChatMessage(text)`
5. Append assistant response
6. On error: append error message with `isError: true`
7. Set `isLoading: false`

**`clearSession()`**: reset to initial welcome message only.

**Session state is local** — do not use Zustand. The session is ephemeral per page visit.

**Welcome message** (initial state, role: `assistant`):

```
"Assalamu'alaikum! Saya asisten ibadah haji Anda 🕌\n\nSilakan tanyakan seputar doa, dzikir, tata cara, atau panduan ibadah haji dan umrah berdasarkan buku resmi Kemenag RI 1447H/2026M."
```

---

## Suggestion Chips

```ts
// SuggestionChips.tsx
const SUGGESTIONS = [
    'Apa bacaan talbiyah?',
    'Bagaimana tata cara thawaf?',
    'Apa saja larangan ihram?',
    "Doa ketika melihat Ka'bah",
    'Rukun haji ada berapa?',
    'Apa itu haji mabrur?',
];
```

Behavior:

- Rendered only when `messages.length === 1` (only welcome message visible)
- On chip tap: call `sendMessage(chipText)` directly
- Hidden when `isOffline === true`
- Chips disappear permanently after first user message is sent
- Layout: horizontal wrap, centered

Visual spec:

- Background: `var(--color-surface)`
- Border: `1px solid var(--color-primary-light)`
- Text: `var(--color-primary)`
- Rounded: `var(--radius-full)`
- Font-size: `12px`
- Padding: `6px 14px`
- Hover/active: `background: var(--color-primary-light)`

---

## View Layout

### `ChatView.tsx`

```text
┌─────────────────────────────────────┐  ← full height (100dvh - TopBar)
│                                     │
│   Message list                      │  ← flex-1, overflow-y-auto
│   (scrollable, padded)              │
│                                     │
│   TypingIndicator (if loading)      │
│   SuggestionChips (if first msg     │
│   AND online)                       │
│                                     │
├─────────────────────────────────────┤  ← only when offline
│  🔴  Tidak ada koneksi internet     │
│  Hubungkan perangkat untuk          │
│  menggunakan Asisten Haji           │
├─────────────────────────────────────┤
│   ChatInput (fixed bottom bar)      │  ← fixed, above safe-area
└─────────────────────────────────────┘
```

**Offline banner** (non-dismissible):

- Appears between message list and `ChatInput` when `isOffline === true`
- Background: `#fff5f5`
- Border-top: `1px solid #ffdddd`
- Icon: `WifiOff` from Lucide, color `var(--color-error)`
- Text: `var(--color-error)`, font-size `13px`
- Padding: `10px 16px`
- Banner disappears automatically when connection is restored

**Auto-scroll rules:**

- Scroll to bottom on every new message
- Scroll to bottom when `isLoading` changes to `true`
- Use `useRef` on a sentinel `<div>` at end of message list
- Smooth scroll: `behavior: 'smooth'`

---

## Component Specs

### `MessageBubble.tsx`

```ts
interface MessageBubbleProps {
    message: ChatMessage;
}
```

**User bubble:**

- Align: right (`flex-row-reverse`)
- Background: `var(--color-primary)`
- Text: white
- Border radius: `var(--radius-lg)` with `border-bottom-right-radius: var(--radius-sm)`

**Assistant bubble:**

- Align: left
- Background: `var(--color-surface)`
- Border: `1px solid var(--color-border)`
- Shadow: `var(--shadow-card)`
- Border radius: `var(--radius-lg)` with `border-bottom-left-radius: var(--radius-sm)`

**Error bubble** (`isError: true`, assistant role):

- Background: `#fff5f5`
- Border: `1px solid #ffdddd`
- Text: `var(--color-error)`

**Avatar:**

- User: teal circle, `User` icon from Lucide
- Assistant: primary gradient circle, `Bot` icon from Lucide
- Size: `32px × 32px`, `border-radius: 50%`

**Timestamp:**

- Format: `HH:mm` using `toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })`
- Color: `var(--color-text-faint)`, font-size `11px`
- Position: below bubble content

---

### `TypingIndicator.tsx`

Three dots, each `8px × 8px`, `border-radius: 50%`, color `var(--color-primary)`.

Animation: CSS `@keyframes bounce` with staggered `animation-delay`:

- Dot 1: `0ms`
- Dot 2: `150ms`
- Dot 3: `300ms`

Rendered inside an assistant-style bubble (same visual as `MessageBubble` assistant role).

---

### `ChatInput.tsx`

```ts
interface ChatInputProps {
    onSend: (text: string) => void;
    isLoading: boolean;
    isOffline: boolean;
}
```

- `<textarea>` with auto-resize on input (`scrollHeight`)
- Max height: `120px`, then scrollable internally
- `Enter` → send message
- `Shift + Enter` → insert newline
- Disabled when `isLoading === true` OR `isOffline === true`
- Placeholder:
    - Online: `"Tanyakan seputar ibadah haji..."`
    - Offline: `"Tidak ada koneksi internet..."`
- Send button: teal, `Send` icon from Lucide
- Send button disabled when: input is empty/whitespace-only, `isLoading`, or `isOffline`
- Send button shows `Loader2` spinning icon while `isLoading`
- Input wrapper: `var(--color-surface)` background, `var(--color-border)` border, `var(--radius-xl)` rounded
- On focus (online only): border transitions to `var(--color-primary)` with `200ms ease`

---

## Error States

When the latest message has `isError: true`, show retry hint below the error bubble:

```
⚠️  Gagal mendapatkan jawaban. Periksa koneksi dan coba lagi.
```

No full-page error state — errors appear inline as error bubbles only.

---

## Definition Of Done

- `/#/chat` renders the full chat interface
- Homepage `ChatBanner` navigates to `/#/chat` when online
- Homepage `ChatBanner` is visually disabled and non-tappable when offline
- Welcome message appears on first load
- Suggestion chips visible only before first user message AND when online
- Sending a message appends it immediately and shows `TypingIndicator`
- Assistant response appends after API returns
- Network or timeout errors show inline error bubble with `isError: true`
- `sendMessage()` does not call `chatService` when offline
- Offline banner appears in `ChatView` when `navigator.onLine === false`
- Offline banner disappears automatically when connection is restored
- `ChatInput` is disabled and shows offline placeholder when offline
- `BottomNav` is hidden on `/#/chat`
- Auto-scroll to bottom on every new message
- `Enter` sends, `Shift+Enter` inserts newline
- Environment variables are read only in `chatService.ts`
- No API key is exposed in component or hook code
- Event listeners `online`/`offline` are cleaned up on unmount
- `npm run lint` passes
- `npm run build` passes
- No `any` types are introduced

---

## Constraints

1. Session state is local — do not use Zustand for chat messages.
2. All API credential access is isolated in `chatService.ts` only.
3. Never render raw JSON or API responses directly — always pass through `ChatMessage` type.
4. `TypingIndicator` must be a separate component, not inline JSX.
5. Do not add a chat entry point anywhere in `BottomNav` — the only entry point is `ChatBanner` on the homepage.
6. Keep `ChatInput` as a controlled component — value and onChange managed by `ChatView`.
7. Suggestion chip list is a static constant — do not load from JSON or API.
8. Follow the existing pattern: feature folder under `src/features/chat/`, page shell in `src/pages/ChatPage.tsx`.
9. Use native browser APIs `navigator.onLine` and Window events `online`/`offline` for connectivity detection — do not install external libraries.
10. Do not cache chat API responses in the Service Worker — every conversation must be a fresh network request.
11. Route `/#/chat` shell must remain accessible offline (cached by SW), but must display the offline state — never a blank page or SW error.
````
