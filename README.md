<div align="center">
  <img src="public/apple-icon.png" alt="ApexVPS Icon" width="100" height="100" />
</div>

<div align="center">
  <h1 align="center">ApexVPS 🖥️ Hosting Storefront 🌐</h1>
  <p align="center">
    A modern, feature rich <strong>hosting marketing platform</strong> built for Linux VPS, Windows RDP and dedicated servers, with a Groq powered chat assistant.
  </p>
  <div align="center">
    <img src="https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white&style=for-the-badge" height="40" alt="Next.js logo" />
    <img src="https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black&style=for-the-badge" height="40" alt="React logo" />
    <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white&style=for-the-badge" height="40" alt="TypeScript logo" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=black&style=for-the-badge" height="40" alt="Tailwind CSS logo" />
  </div>
</div>

---

### 🧠 What is it

**ApexVPS** is a modern **hosting storefront and marketing site** for Linux VPS, Windows RDP and dedicated server plans.
It combines a clean, conversion focused design with a Groq powered AI chat assistant to help visitors find the right plan.

---

### 💡 Why it is

Hosting providers need a storefront that is **fast, clear and trustworthy**.
**ApexVPS** delivers that by pairing a polished UI with an intelligent chat assistant that answers questions in real time, reducing friction before checkout.

---

### ⚙️ What is the Problem

Many hosting storefronts:
- Overwhelm visitors with cluttered pricing tables and confusing options
- Lack real time support, leaving potential customers without answers
- Use outdated UI that does not reflect the quality of the underlying infrastructure

---

### 🧩 What is the Solution

**ApexVPS** introduces:
- 🖥️ **Clean pricing pages** for VPS, RDP and dedicated plans
- 🤖 **AI chat assistant** powered by Groq for instant visitor support
- 📱 **Responsive, mobile first design** for seamless browsing on any device
- 🎨 **Modern UI** built with shadcn/ui on top of Radix UI primitives
- 📧 **Contact and newsletter forms** for customer engagement
- 📊 **Analytics integration** via Google Analytics 4

---

### 🚀 Result

A complete, modern hosting storefront that:
- Presents plans clearly with elegant, conversion optimized layouts
- Supports visitors instantly through a streaming AI chat assistant
- Builds trust through a professional, consistent visual identity
- Deploys as a lightweight standalone bundle ready for any server

---

### 🛠️ Technology Used

**Framework:** Next.js (App Router) • React JS • TypeScript
**Styling:** Tailwind CSS • shadcn/ui • Radix UI
**AI:** Groq (OpenAI compatible streaming endpoint)
**Deployment:** Standalone Next.js bundle

---

### ⚡ Getting Started

**Requirements:** Node.js 20 or newer, pnpm

1. **Clone the repository**
   ```bash
   git clone https://github.com/muhammadtanveerabbas/apex-vps.git
   cd apex-vps
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

4. **Run the development server**
   ```bash
   pnpm dev
   ```

5. **Access the app**
   Visit **[http://localhost:3000](http://localhost:3000)** in your browser.

---

### 🔑 Environment Variables

All are optional for a local run, but the chat assistant needs its key.

| Name | Used for |
| --- | --- |
| `GROQ_API_KEY` | Server key for the AI chat assistant (Groq) |
| `GROQ_MODEL` | Optional Groq model id, defaults to `openai/gpt-oss-20b` |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 measurement id |
| `NEXT_PUBLIC_WHMCS_URL` | WHMCS client area URL for checkout links |
| `WHMCS_API_IDENTIFIER` | WHMCS API credential (server only) |
| `WHMCS_API_SECRET` | WHMCS API secret (server only) |

Never commit real keys. `.env` and `.env.*` are git ignored, except `.env.example`.

---

### 📁 Project Structure

```
src/
├── app/                  # App Router pages, layouts, API routes
│   ├── api/              # chat, contact, newsletter, analytics endpoints
│   ├── pricing/          # Pricing page
│   └── services/         # Services page
├── components/
│   ├── common/           # Header, Footer, ChatWidget, forms
│   ├── pricing/          # Pricing page pieces
│   └── ui/               # shadcn/ui primitives
├── hooks/                # Custom hooks
├── lib/                  # Data, types, Groq client, WHMCS config
└── proxy.ts              # Next.js proxy (HTTPS redirect)
```

---

### 💬 How the Chat Assistant Works

1. The visitor opens `ChatWidget` and sends a message.
2. The widget posts the conversation to `POST /api/chat`.
3. The route validates the payload with Zod, adds the Apex system prompt and calls Groq with streaming on.
4. Groq's server-sent events are converted to a plain text stream, rendered token by token in the widget.

If `GROQ_API_KEY` is missing the route returns a friendly error and the rest of the site keeps working.

---

### 📜 License

Licensed under the **MIT License** open for personal, educational, and commercial use.

---

<div align="center">
Designed and Developed with 🖥️ by <strong>Muhammad Tanveer Abbas</strong> 🌟
</div>
