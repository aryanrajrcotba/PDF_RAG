# Visa & Ticket Extractor

A Next.js application powered by **OpenAI (GPT-4o)** to automatically extract and structure details from Visa and Travel Ticket images or PDFs.

## Features

- **Drag & Drop Upload**: Supports Images (PNG, JPG) and PDF files.
- **AI Extraction**: Uses **OpenAI GPT-4o Vision** to analyze documents.
- **Structured Data**: Extracts key details like Name, Date, Flight Number, Visa Type, etc.
- **Modern UI**: Dark mode, glassmorphism design using Tailwind CSS.

## Getting Started

Follow these instructions to set up and run the project locally.

### Prerequisites

- Node.js 18+ installed.
- npm (Node Package Manager).

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/aryanrajrcotba/PDF_RAG.git
    cd PDF_RAG/visa-extractor
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up Environment Variables:**
    Create a `.env.local` file in the `visa-extractor` directory and add your OpenAI API Key:
    
    ```bash
    OPENAI_API_KEY=your_actual_api_key_here
    ```

    > **Note:** Get your API key from [OpenAI Platform](https://platform.openai.com/).

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

5.  **Open the application:**
    Visit [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment

This app is ready to be deployed on [Vercel](https://vercel.com).
1. Push your code to a GitHub repository.
2. Link the repository to a new project in Vercel.
3. Add `OPENAI_API_KEY` to the Vercel Environment Variables.
4. Deploy!

