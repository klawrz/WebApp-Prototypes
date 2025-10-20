# Architecture Overview

## System Design

```
┌─────────────────────────────────────────────────────────────┐
│                      User Input                              │
│                (Store URL via CLI or API)                    │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                 MerchantAnalyzer                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  1. URL Normalization & Validation                   │  │
│  └──────────────────────┬───────────────────────────────┘  │
│                         │                                    │
│  ┌──────────────────────▼───────────────────────────────┐  │
│  │  2. Launch Headless Chrome via chrome-launcher       │  │
│  └──────────────────────┬───────────────────────────────┘  │
│                         │                                    │
│  ┌──────────────────────▼───────────────────────────────┐  │
│  │  3. Run Lighthouse Audit                             │  │
│  │     • Performance metrics (Core Web Vitals)          │  │
│  │     • Accessibility audit (WCAG compliance)          │  │
│  │     • SEO analysis (meta tags, mobile)               │  │
│  │     • Best practices                                 │  │
│  └──────────────────────┬───────────────────────────────┘  │
│                         │                                    │
│  ┌──────────────────────▼───────────────────────────────┐  │
│  │  4. Analyze Results                                  │  │
│  │     ┌────────────────────────────────────────┐       │  │
│  │     │ analyzePerformance()                   │       │  │
│  │     │  → Extract Core Web Vitals             │       │  │
│  │     │  → Calculate performance grade         │       │  │
│  │     └────────────────────────────────────────┘       │  │
│  │     ┌────────────────────────────────────────┐       │  │
│  │     │ analyzeAccessibility()                 │       │  │
│  │     │  → Extract a11y issues                 │       │  │
│  │     │  → Categorize by severity              │       │  │
│  │     └────────────────────────────────────────┘       │  │
│  │     ┌────────────────────────────────────────┐       │  │
│  │     │ analyzeSEO()                           │       │  │
│  │     │  → Check meta tags                     │       │  │
│  │     │  → Verify mobile-friendliness          │       │  │
│  │     └────────────────────────────────────────┘       │  │
│  │     ┌────────────────────────────────────────┐       │  │
│  │     │ detectConversionBlockers()             │       │  │
│  │     │  → Identify trust issues               │       │  │
│  │     │  → Find friction points                │       │  │
│  │     │  → Detect technical problems           │       │  │
│  │     │  → Prioritize by severity              │       │  │
│  │     └────────────────────────────────────────┘       │  │
│  │     ┌────────────────────────────────────────┐       │  │
│  │     │ detectShopifyDetails()                 │       │  │
│  │     │  → Detect if store is Shopify          │       │  │
│  │     │  → Count installed apps                │       │  │
│  │     └────────────────────────────────────────┘       │  │
│  └──────────────────────┬───────────────────────────────┘  │
│                         │                                    │
│  ┌──────────────────────▼───────────────────────────────┐  │
│  │  5. Generate Report Card                             │  │
│  │     • Calculate overall score (weighted)             │  │
│  │     • Assign grades (A-F)                            │  │
│  │     • Generate recommendations                       │  │
│  │     • Identify key findings                          │  │
│  └──────────────────────┬───────────────────────────────┘  │
└─────────────────────────┼───────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│               ReportFormatter                                │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  format() - Pretty terminal output                   │  │
│  │    • Color-coded sections                            │  │
│  │    • Boxed headers and footers                       │  │
│  │    • Emoji indicators                                │  │
│  │    • Grade visualization                             │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  formatJSON() - Machine-readable output              │  │
│  └──────────────────────────────────────────────────────┘  │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                    Output Delivery                           │
│  • Terminal display (CLI)                                   │
│  • File output (.txt, .json)                                │
│  • API response (programmatic usage)                        │
└─────────────────────────────────────────────────────────────┘
```

## Component Breakdown

### 1. MerchantAnalyzer (`src/analyzer/merchant-analyzer.ts`)

**Responsibilities:**
- Orchestrate the entire analysis process
- Launch and manage headless Chrome
- Run Lighthouse audits
- Extract and analyze metrics
- Generate merchant report cards

**Key Methods:**
- `analyze(input)`: Main entry point for analysis
- `analyzePerformance(lhr)`: Extract performance metrics
- `analyzeAccessibility(lhr)`: Extract accessibility issues
- `analyzeSEO(lhr)`: Extract SEO metrics
- `detectConversionBlockers(lhr)`: Identify conversion issues
- `detectShopifyDetails(lhr)`: Detect Shopify-specific info
- `generateRecommendations()`: Create actionable recommendations
- `generateKeyFindings()`: Identify critical insights

### 2. ReportFormatter (`src/formatter/report-formatter.ts`)

**Responsibilities:**
- Format report cards for display
- Handle color coding and styling
- Create both pretty and JSON outputs

**Key Methods:**
- `format(reportCard)`: Generate terminal-friendly output
- `formatJSON(reportCard)`: Generate JSON output
- `renderHeader()`: Create report header with overall grade
- `renderScoreCard()`: Display individual metric grades
- `renderConversionBlockers()`: Show prioritized blockers
- `renderRecommendations()`: Display actionable next steps

### 3. CLI (`src/cli.ts`)

**Responsibilities:**
- Parse command-line arguments
- Handle user input
- Display progress indicators
- Coordinate analysis and formatting

**Commands:**
- `analyze <url>`: Analyze a store
- `demo`: Run demo analysis
- `compare`: (Future) Compare multiple stores

### 4. Types (`src/types.ts`)

**Core Interfaces:**
- `MerchantReportCard`: Complete analysis results
- `PerformanceMetrics`: Speed and Core Web Vitals
- `AccessibilityMetrics`: A11y issues and score
- `SEOMetrics`: Search optimization status
- `ConversionBlocker`: Issues hurting sales
- `AnalysisResult`: Success/error wrapper

## Data Flow

### Input Processing
```typescript
URL (string)
  → Normalize (add https://)
  → Validate (check format)
  → MerchantAnalysisInput { url, depth }
```

### Lighthouse Analysis
```typescript
MerchantAnalysisInput
  → Launch Chrome
  → Run Lighthouse
  → LighthouseResult (LHR)
  → Close Chrome
```

### Metric Extraction
```typescript
LighthouseResult
  → Performance Metrics (scores, timings)
  → Accessibility Issues (violations, severity)
  → SEO Metrics (meta tags, mobile)
  → Conversion Blockers (derived from metrics)
  → Shopify Detection (network requests, scripts)
```

### Score Calculation
```typescript
Individual Metrics
  → Convert to 0-100 scores
  → Assign A-F grades
  → Calculate weighted overall score:
      35% Performance
      25% Accessibility
      25% SEO
      15% Conversion Penalty
  → Overall Grade (A-F)
```

### Report Generation
```typescript
All Metrics + Scores
  → Generate Recommendations (prioritized)
  → Generate Key Findings (top insights)
  → Assemble MerchantReportCard
  → Format for display
  → Output (terminal/file)
```

## Scoring Algorithm

### Overall Score Formula

```
overallScore = (
  performance.score × 0.35 +
  accessibility.score × 0.25 +
  seo.score × 0.25 +
  (100 - (highSeverityBlockers × 10)) × 0.15
)
```

**Rationale:**
- **Performance (35%)**: Most direct impact on conversions
- **Accessibility (25%)**: Expands addressable market
- **SEO (25%)**: Drives organic traffic
- **Conversion Blockers (15%)**: Critical issues penalty

### Grade Assignment

```typescript
A: 90-100  // Excellent
B: 80-89   // Good
C: 70-79   // Fair
D: 60-69   // Poor
F: 0-59    // Critical
```

## Conversion Blocker Detection

### Blocker Types

1. **Trust Issues** 🔒
   - No HTTPS
   - Security warnings
   - Missing trust signals

2. **Friction Points** ⚡
   - Small tap targets
   - Poor mobile UX
   - Confusing navigation

3. **Technical Problems** ⚙️
   - Slow load times (LCP > 2.5s)
   - Layout shifts (CLS > 0.1)
   - Broken features

4. **UX Issues** 🎨
   - Poor accessibility
   - Bad mobile viewport
   - Unclear CTAs

### Severity Calculation

```typescript
Slow LCP (> 4s) → HIGH severity
Slow LCP (2.5s-4s) → MEDIUM severity
No HTTPS → HIGH severity
High CLS (> 0.25) → HIGH severity
Medium CLS (0.1-0.25) → MEDIUM severity
Small tap targets → MEDIUM severity
Unoptimized images → MEDIUM severity
```

## Extension Points

### Future Features

1. **Historical Tracking**
```typescript
interface HistoricalData {
  reports: MerchantReportCard[];
  trendAnalysis: TrendMetrics;
}
```

2. **Competitive Benchmarking**
```typescript
interface CompetitorComparison {
  myStore: MerchantReportCard;
  competitors: MerchantReportCard[];
  industryAverage: Scores;
}
```

3. **AI Recommendations**
```typescript
interface AIRecommendations {
  recommendations: string[];
  rationale: string;
  estimatedImpact: ImpactScore;
}
```

## Performance Considerations

- **Chrome Reuse**: Could cache Chrome instance for batch analysis
- **Parallel Processing**: Can analyze multiple stores concurrently
- **Caching**: Could cache Lighthouse results for recent analyses
- **Streaming**: Could stream progress updates for long analyses

## Security & Privacy

- **Read-Only**: Tool only reads public web pages
- **No Data Storage**: Doesn't persist user data
- **No Tracking**: Doesn't send data to external services
- **Public URLs Only**: Only analyzes publicly accessible stores

## Technology Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| Runtime | Node.js | JavaScript execution |
| Language | TypeScript | Type safety |
| Auditing | Lighthouse | Performance/quality metrics |
| Browser | Chrome (Puppeteer) | Headless browsing |
| CLI | Commander | Argument parsing |
| Output | Chalk, Boxen | Terminal formatting |
| Build | TSC | TypeScript compilation |

## Error Handling

```typescript
try {
  // Analysis
} catch (error) {
  return {
    success: false,
    error: error.message
  }
}
```

All errors are caught and returned as `AnalysisResult` with `success: false` and descriptive error messages.
