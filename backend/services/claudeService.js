import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic();

const analysisPrompts = {
  comprehensive: `You are an expert web developer and UX designer. Analyze the provided HTML and CSS code and provide detailed, actionable suggestions to improve:

1. **User Experience (UX)** - Layout, navigation, interactivity
2. **Accessibility (A11y)** - WCAG compliance, screen reader support
3. **Performance** - Load times, optimization opportunities
4. **Design** - Visual hierarchy, aesthetics, modern practices
5. **SEO** - Meta tags, semantic HTML, structured data
6. **Code Quality** - Best practices, maintainability, standards

Format your response with clear sections and specific, implementable recommendations.`,

  ux: `Analyze the provided HTML and CSS from a User Experience perspective. Focus on:
- User flow and navigation
- Information hierarchy
- Interaction patterns
- Mobile responsiveness
- Usability issues

Provide specific, actionable suggestions.`,

  accessibility: `Analyze the provided HTML and CSS for accessibility issues. Check:
- WCAG 2.1 compliance
- Color contrast ratios
- Keyboard navigation
- Screen reader compatibility
- ARIA labels and roles
- Semantic HTML usage

Provide detailed recommendations for improvement.`,

  performance: `Analyze the provided HTML and CSS for performance optimization opportunities:
- CSS file size and organization
- Unused CSS
- Render-blocking resources
- Image optimization
- Layout shift issues
- JavaScript opportunities (if any)

Provide specific optimization techniques.`,

  design: `Analyze the provided HTML and CSS from a design perspective:
- Visual hierarchy
- Color palette consistency
- Typography
- Spacing and alignment
- Modern design patterns
- Brand consistency

Provide design improvement suggestions.`
};

export async function analyzeWebsite({ html, css, analysisType = 'comprehensive' }) {
  const prompt = analysisPrompts[analysisType] || analysisPrompts.comprehensive;

  const codeContent = [
    html && `HTML:\n\`\`\`html\n${html}\n\`\`\``,
    css && `CSS:\n\`\`\`css\n${css}\n\`\`\``
  ]
    .filter(Boolean)
    .join('\n\n');

  const message = await client.messages.create({
    model: 'claude-3-5-sonnet-20241022',
    max_tokens: 2000,
    messages: [
      {
        role: 'user',
        content: `${prompt}\n\n${codeContent}`
      }
    ]
  });

  return message.content[0].text;
}
