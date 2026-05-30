# B2B Sales Insights Copilot (Medical Pharma & Cannabis Distribution)

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4-blue?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![LLM Engine](https://img.shields.io/badge/LLM-Gemini_3.1_Pro_Simulated-indigo?style=flat-square&logo=google-gemini)](https://deepmind.google/technologies/gemini/)
[![UX Pattern](https://img.shields.io/badge/UX-Progressive_Disclosure_|_XAI-emerald?style=flat-square)](https://uxdesign.cc/)

A highly polished, enterprise-grade case study demonstrating a **B2B Sales Insights Copilot** designed for medical pharma and cannabis distributors. This prototype showcases how to bridge the **"AI Trust Gap"** in enterprise software by replacing black-box lead scores with **Explainable AI (XAI)** and **Progressive Disclosure** UX patterns.

---

## 🎯 Project Vision

In traditional enterprise sales, **AI lead scoring is a black box**. Sales representatives routinely ignore generic notifications like *"Lead Score: 92"* because they lack context and trust. 

This **Sales Insights Copilot** functions as a seamless CRM sidebar overlay that explicitly explains **why** a pharmacy client should be contacted today. It translates raw operational, behavioral, and inventory signals into plain, natural-language business cases, ensuring every recommended call is fully defensible. By delivering **Explainable AI (XAI)** at the point of action, we replace suspicion with confidence, driving immediate sales effectiveness.

---

## 🔍 The Problem Space

Enterprise distributors in highly regulated industries (like medical pharma and cannabis) operate under severe data fragmentation:
- **Inventory Disconnection**: Sales reps don't have real-time visibility into whether a pharmacy’s stock of a high-margin product (e.g., Strain X) is running thin.
- **Siloed Behavioral Signals**: Valuable digital interactions (e.g., downloading a complex whitepaper on compliance changes) sit unused in marketing automation logs.
- **Cognitive Overload**: Sifting through raw order histories and analytics dashboards to compile a call list takes hours, reducing actual selling time.

Without context-aware recommendations, reps rely on intuition, leading to missed upsell opportunities, delayed reorder cycles, and higher customer churn.

---

## 💡 The Solution

The model is designed to analyze multiple disparate data streams in parallel:

```mermaid
graph TD
    A[Raw Order History] -->|Ingest & Analyze| D(Gemini 3.1 Pro Engine)
    B[Compliance Web Downloads] -->|Ingest & Analyze| D
    C[Regional Market Trends] -->|Ingest & Analyze| D
    D -->|Synthesize & Contextualize| E[3 Plain-Language Sales Insights]
    E -->|1. Inventory Alerts| F[Progressive Disclosure UI]
    E -->|2. High-Intent Events| F
    E -->|3. Market Competitiveness| F
```

To bridge the AI trust gap, we implemented two core UX design principles:

### 1. The "Why" First
Instead of burying the reasoning under dashboards, clicking a client immediately triggers the sidebar and streams **3 highly specific, natural-language business reasons** to dial their number now.

### 2. Progressive Disclosure & Verification
Each insight card is interactive. Sales reps can expand the card to reveal the **underlying raw data** (e.g., a mini bar-chart mapping order history, or timestamps of web activity logs) backing the AI's claim. This allows reps to verify assumptions instantly before placing a call.

### 3. Human-in-the-Loop Feedback Loop
Each card features a built-in feedback widget (Thumbs Up/Down/Report Inaccurate Assumption). This gives reps a sense of ownership, while feeding corrections back to refine the LLM's prompts.

---

## 📈  Key Product Management Insights:
1. **Trust is a Feature**: If users cannot verify *how* the AI reached a conclusion, the model's accuracy is irrelevant. Transparency is the highest lever for product adoption.
2. **Intentional Latency (2.0s)**: High-speed interfaces are usually preferred, but for complex synthesis, immediate rendering feels fake. Simulating a 2.0s analytical loading phase increases the user's perceived value of the AI's calculation.

---

## 🎥 Visual Walkthrough

Below is a detailed guide of the user flow captured in our demonstration.

### Visual Demo Flow

<details>
  <summary>📸 Click to view project screenshots</summary>
  
  ### 1. CRM Dashboard
  ![CRM Dashboard](/docs/assets/dashboard_main.png)

  ### 2. Loading Simulated Intelligence
  ![Loading State](/docs/assets/loading_state.png)

  ### 3. Actionable Insights Rendered
  ![Insights](/docs/assets/insights_rendered.png)

  ### 4. Expanded Progressive Disclosure Chart
  ![Progressive Disclosure](/docs/assets/progressive_disclosure.png)
</details>

### What You Should Observe:
1. **The Modern CRM Base**: A sleek, premium dashboard displaying client accounts with visual priority tags (`High`, `Medium`, `Low`) and clean typography.
2. **Immediate Slide-In with Intentional Latency**: Clicking **"Apotheke am Bahnhof"** slides in a frosted-glass sidebar overlay. It displays an active, shimmering pulse loading state (*"Analyzing recent interactions & inventory cycles..."*) for **exactly 2.0 seconds**, indicating backend multi-modal synthesis.
3. **Structured Natural Language Reveal**: The sidebar populates with 3 highly personalized insights backed by different data sources (inventory levels, digital downloads, and market trends).
4. **Progressive Disclosure Activation**: Clicking the inventory insight card smoothly expands it using a micro-animation, revealing a custom interactive bar-chart that maps the pharmacy's historic reorder levels.
5. **Human-in-the-Loop Interaction**: The user clicks the **Thumbs Up** button on the insight, showing instant micro-interaction feedback.

---

## 📂 Repository Architecture

This project is built using a clean, scalable production-ready directory structure designed to keep core logical boundaries distinct:

```
sales-insights-copilot/
├── src/
│   ├── app/
│   │   ├── globals.css          # Tailwind directive and theme variables
│   │   ├── layout.tsx           # Global layout & React Context providers
│   │   └── page.tsx             # Main dashboard shell
│   ├── components/
│   │   ├── dashboard/
│   │   │   └── ClientList.tsx   # Enterprise-grade CRM client grid
│   │   └── copilot/
│   │       ├── CopilotSidebar.tsx # Frost-glass slide-in insight panel
│   │       └── InsightCard.tsx  # Progressive disclosure and XAI cards
│   ├── context/
│   │   └── CopilotContext.tsx   # State engine & simulated latency loader
│   └── data/
│       └── mock_data.json       # Simulated B2B order & activity signals
├── docs/
│   ├── architecture_and_ux_plan.md # Strategic design plan
│   └── walkthrough.md           # Setup and verification report
├── package.json                 # Project dependencies & scripts
└── README.md                    # Product & Technical Case Study
```

---

## 🛠️ Technology Stack & Execution

This prototype is built using a modern, performant web stack:
- **Core Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Styling**: [TailwindCSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/) for fluid sidebars and staggered chart expansions
- **Icons**: [Lucide React](https://lucide.dev/) for crisp vector symbols

### Quick Start:
```bash
# Clone the repository
git clone https://github.com/your-username/sales-insights-copilot.git

# Install dependencies
npm install

# Run the development server
npm run dev
```
Open **`http://localhost:3000`** in your browser.
