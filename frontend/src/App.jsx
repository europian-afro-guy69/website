import { useState } from 'react'
import './App.css'

function App() {
  const [html, setHtml] = useState('')
  const [css, setCss] = useState('')
  const [analysisType, setAnalysisType] = useState('comprehensive')
  const [results, setResults] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleAnalyze = async () => {
    if (!html.trim() && !css.trim()) {
      setError('Please enter some HTML or CSS code to analyze')
      return
    }

    setError('')
    setResults('')
    setLoading(true)

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          html: html.trim(),
          css: css.trim(),
          analysisType,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || 'Failed to analyze code')
      } else {
        setResults(data.suggestions)
      }
    } catch (err) {
      setError('Failed to connect to the server. Make sure the backend is running.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleClear = () => {
    setHtml('')
    setCss('')
    setResults('')
    setError('')
  }

  return (
    <div className="container">
      <header>
        <h1>🚀 Claude Website Optimizer</h1>
        <p>AI-powered suggestions to improve your website</p>
      </header>

      {error && <div className="error">{error}</div>}
      {results && <div className="success">✅ Analysis complete! Review the suggestions below.</div>}

      <div className="main">
        <div className="panel">
          <h2>📝 Code Input</h2>

          <div className="input-group">
            <label>Analysis Type</label>
            <div className="analysis-type">
              <input
                type="radio"
                id="comprehensive"
                value="comprehensive"
                checked={analysisType === 'comprehensive'}
                onChange={(e) => setAnalysisType(e.target.value)}
              />
              <label htmlFor="comprehensive">Comprehensive</label>

              <input
                type="radio"
                id="ux"
                value="ux"
                checked={analysisType === 'ux'}
                onChange={(e) => setAnalysisType(e.target.value)}
              />
              <label htmlFor="ux">UX</label>

              <input
                type="radio"
                id="accessibility"
                value="accessibility"
                checked={analysisType === 'accessibility'}
                onChange={(e) => setAnalysisType(e.target.value)}
              />
              <label htmlFor="accessibility">A11y</label>

              <input
                type="radio"
                id="performance"
                value="performance"
                checked={analysisType === 'performance'}
                onChange={(e) => setAnalysisType(e.target.value)}
              />
              <label htmlFor="performance">Performance</label>

              <input
                type="radio"
                id="design"
                value="design"
                checked={analysisType === 'design'}
                onChange={(e) => setAnalysisType(e.target.value)}
              />
              <label htmlFor="design">Design</label>
            </div>
          </div>

          <div className="input-group">
            <label>HTML</label>
            <textarea
              value={html}
              onChange={(e) => setHtml(e.target.value)}
              placeholder="Paste your HTML code here..."
            />
          </div>

          <div className="input-group">
            <label>CSS</label>
            <textarea
              value={css}
              onChange={(e) => setCss(e.target.value)}
              placeholder="Paste your CSS code here (optional)..."
            />
          </div>

          <button
            className="button"
            onClick={handleAnalyze}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="loading"></span> Analyzing...
              </>
            ) : (
              '✨ Analyze with Claude'
            )}
          </button>

          <button
            className="button"
            onClick={handleClear}
            style={{ background: '#9ca3af', marginTop: '10px' }}
          >
            Clear All
          </button>
        </div>

        <div className="panel">
          <h2>💡 Suggestions</h2>
          {results ? (
            <div className="results">
              {results.split('\n').map((line, i) => (
                <div key={i}>
                  {line.startsWith('#') ? (
                    <h3>{line.replace(/^#+\s*/, '')}</h3>
                  ) : line.trim() ? (
                    <p>{line}</p>
                  ) : (
                    <br />
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="status">👈 Enter your code and click "Analyze" to get suggestions</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
