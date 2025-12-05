Loan Picks Dashboard (Frontend Intern Assignment)

A Next.js application that provides a personalized loan dashboard, allowing users to browse loan products, filter based on eligibility, and interact with an AI-powered chat assistant for specific product queries.

🚀 Features

Personalized Dashboard: Displays "Top Matches" with a highlighted "Best Match" for the user.

Advanced Filtering: Filter loans by Bank Name, Maximum APR, Minimum Credit Score, and Minimum Income.

Interactive AI Chat: "Ask About Product" drawer that opens a context-aware chat interface for each loan.

Responsive Design: Fully responsive grid layout optimized for Desktop and Mobile using Tailwind CSS.

🛠️ Tech Stack

Framework: Next.js 14 (App Router)

Language: TypeScript

Styling: Tailwind CSS

Components: shadcn/ui (Cards, Sheets, Sliders, Inputs, Badges)

Icons: Lucide React

⚙️ Getting Started

Follow these steps to run the project locally:

Clone the repository:

git clone <your-repo-url>
cd loan-picks-dashboard


Install dependencies:

npm install


Run the development server:

npm run dev


Open the app:
Visit http://localhost:3000 in your browser.

🏗️ Architecture

The application follows a component-based architecture using Next.js App Router.

graph TD
    User[User] -->|Visits| Browser
    Browser -->|Requests| NextServer[Next.js Server]
    
    subgraph "App Router"
        Home[Page: / (Home)]
        AllProducts[Page: /all-products]
    end
    
    subgraph "Components"
        Card[ProductCard]
        Chat[ProductChatSheet]
        Filters[Filter Inputs & Slider]
    end
    
    subgraph "Data Layer"
        MockData[Mock JSON Data]
        State[React State (Filters)]
    end

    NextServer --> Home
    NextServer --> AllProducts
    
    Home -->|Renders| Card
    AllProducts -->|Renders| Filters
    AllProducts -->|Renders| Card
    
    Card -->|Contains| Chat
    Card -->|Props| MockData
    
    Chat -->|Context| MockData


🏷️ Badge Logic

Badges are assigned to products to highlight key features. In the current data model, these are pre-calculated properties passed to the ProductCard.

Best Match: Assigned to the top-ranking recommendation on the dashboard.

Low APR: Displayed if the Interest Rate is competitively low (e.g., < 11%).

No Prepayment Fee: Highlighted for banks that waive foreclosure charges.

Fast Disbursal: Assigned to loans with digital-first processing paths.

🤖 AI Grounding Strategy

The "Ask About Product" feature is designed to be context-aware and grounded.

Context Injection: When the Chat Sheet opens, the specific product object (Name, Bank, Interest Rate, Terms) is passed as a prop to the ProductChatSheet component.

Prompt Engineering (Simulated): In a full production environment, the backend API would receive a prompt like:

"You are a helpful banking assistant. Answer the user's question using ONLY the following context: Product Name: [Name], Bank: [Bank], Rate: [Rate]..."

Hallucination Prevention: The chat interface is scoped strictly to the selected product, ensuring the AI (or user) does not confuse terms between different loans.

📂 Project Structure

├── app
│   ├── layout.tsx         # Main layout with Navbar
│   ├── page.tsx           # Home Page (Top Matches)
│   └── all-products
│       └── page.tsx       # Search & Filter Page
├── components
│   ├── navbar.tsx         # Navigation Bar
│   ├── product-card.tsx   # Reusable Loan Card
│   ├── product-chat-sheet.tsx # AI Chat Drawer
│   └── ui                 # shadcn/ui components (Button, Input, etc.)
└── public                 # Static assets
