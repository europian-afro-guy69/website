# Claude Website Optimizer

A tool that uses Claude AI to analyze and suggest improvements for websites. Get intelligent suggestions on UX, accessibility, performance, design, and best practices.

## Features

- 📝 Paste HTML/CSS code or upload files
- 🤖 AI-powered analysis using Claude
- 💡 Get suggestions for:
  - User Experience (UX)
  - Accessibility (A11y)
  - Performance Optimization
  - Design Best Practices
  - SEO Improvements
  - Code Quality
- 📊 View detailed analysis and recommendations
- ✨ Clean, modern web interface

## Tech Stack

- **Backend:** Node.js + Express
- **Frontend:** React + Vite
- **AI:** Anthropic Claude API
- **Styling:** Tailwind CSS

## Prerequisites

- Node.js 18+
- Claude API key (get one at https://console.anthropic.com)

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/europian-afro-guy69/website.git
cd website
```

### 2. Install dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
cd ..
```

### 3. Set up environment variables

```bash
cp .env.example .env
```

Edit `.env` and add your Claude API key:

```
ANTHROPIC_API_KEY=your_api_key_here
PORT=3000
```

## Running the Application

### Development Mode

```bash
# Terminal 1: Start the backend
cd backend
npm run dev

# Terminal 2: Start the frontend
cd frontend
npm run dev
```

The frontend will be available at `http://localhost:5173`
The backend API will be at `http://localhost:3000`

### Production Build

```bash
# Build frontend
cd frontend
npm run build

# Start backend (serves frontend in production)
cd ../backend
PORT=3000 npm start
```

## API Endpoints

### POST /api/analyze

Analyze website content.

**Request:**
```json
{
  "html": "<html>...</html>",
  "css": "body { color: blue; }",
  "analysisType": "comprehensive"
}
```

**Response:**
```json
{
  "suggestions": "...",
  "timestamp": "2026-07-20T..."
}
```

## Project Structure

```
.
├── backend/
│   ├── routes/
│   │   └── analyze.js
│   ├── services/
│   │   └── claudeService.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Analyzer.jsx
│   │   │   ├── CodeInput.jsx
│   │   │   └── Results.jsx
│   │   ├── App.jsx
│   │   └── index.css
│   ├── index.html
│   └── vite.config.js
├── .env.example
└── README.md
```

## Usage

1. **Paste Code:** Copy and paste your HTML/CSS into the input area
2. **Click Analyze:** Let Claude analyze your code
3. **Review Results:** Get detailed suggestions for improvement
4. **Apply Changes:** Implement recommendations to improve your website

## Example Analysis

Submit this HTML:
```html
<html>
<head>
  <title>My Site</title>
</head>
<body>
  <h1 style="color: red; font-size: 50px;">Welcome</h1>
  <p>Click <a href="#">here</a></p>
</body>
</html>
```

Get suggestions like:
- Add semantic HTML (nav, header, main, etc.)
- Use CSS classes instead of inline styles
- Make links more descriptive for accessibility
- Add meta viewport for mobile responsiveness
- Improve color contrast for readability

## Contributing

Feel free to fork and submit PRs!

## License

MIT
