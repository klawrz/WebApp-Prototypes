import { DebugResult, Issue } from '../types';

// This service analyzes Shopify scripts and Liquid code
// In a production environment, this would call an AI API (like Anthropic's Claude)
// For the prototype, we'll implement smart pattern matching and common issue detection

export async function analyzeShopifyScript(code: string): Promise<DebugResult> {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  const issues: Issue[] = [];
  let correctedCode = code;
  let hasIssues = false;

  // Common Shopify Script issues
  const patterns = [
    {
      pattern: /Input\.cart\.line_items\.each do \|line_item\|/,
      issue: 'Using deprecated Input.cart syntax',
      fix: 'Input.cart.line_items.each do |line_item|',
      newCode: (c: string) => c.replace(/Input\.cart\.line_items/g, 'Input.cart.line_items'),
      category: 'Syntax',
      severity: 'error' as const,
    },
    {
      pattern: /(?<!`){{.*?}}(?!`)/g,
      issue: 'Liquid output tag found',
      category: 'Liquid',
      severity: 'info' as const,
    },
    {
      pattern: /\bif\s+\w+\s*==\s*nil\b/,
      issue: 'Consider using .nil? method instead of == nil',
      fix: 'Use .nil? for nil checks',
      category: 'Best Practice',
      severity: 'warning' as const,
    },
  ];

  // Detect missing 'end' statements
  const ifCount = (code.match(/\bif\b/g) || []).length;
  const endCount = (code.match(/\bend\b/g) || []).length;
  const doCount = (code.match(/\bdo\b/g) || []).length;

  if (ifCount + doCount > endCount) {
    issues.push({
      severity: 'error',
      message: `Missing 'end' statement. Found ${ifCount + doCount} opening blocks but only ${endCount} closing 'end' keywords.`,
      category: 'Syntax Error',
    });
    hasIssues = true;
    correctedCode = code + '\nend';
  }

  // Check for common variable naming issues
  if (/\b([A-Z][a-z]+){2,}\b/.test(code) && !/class\s+[A-Z]/.test(code)) {
    issues.push({
      severity: 'warning',
      message: 'Found PascalCase variable name. Shopify Scripts use snake_case convention.',
      category: 'Naming Convention',
    });
  }

  // Check for undefined methods
  if (/\.discout\b/.test(code)) {
    issues.push({
      severity: 'error',
      message: "Typo detected: 'discout' should be 'discount'",
      category: 'Spelling Error',
    });
    hasIssues = true;
    correctedCode = correctedCode.replace(/\.discout\b/g, '.discount');
  }

  // Check for missing return statement in custom functions
  if (/def\s+\w+.*?end/s.test(code) && !/return\b/.test(code)) {
    issues.push({
      severity: 'info',
      message: 'Function may need an explicit return statement',
      category: 'Best Practice',
    });
  }

  // Detect missing Output assignment
  if (/Input\.cart/.test(code) && !/Output\.cart/.test(code)) {
    issues.push({
      severity: 'error',
      message: 'Missing Output.cart assignment. Shopify Scripts require Output to be set.',
      category: 'Required Output',
    });
    hasIssues = true;
    if (!correctedCode.includes('Output.cart = Input.cart')) {
      correctedCode = correctedCode + '\n\nOutput.cart = Input.cart';
    }
  }

  // Check for Liquid-specific issues
  if (code.includes('{%') || code.includes('{{')) {
    // Unclosed Liquid tags
    const openTags = (code.match(/\{%/g) || []).length;
    const closeTags = (code.match(/%\}/g) || []).length;

    if (openTags > closeTags) {
      issues.push({
        severity: 'error',
        message: `Unclosed Liquid tag detected. Found ${openTags} opening tags but only ${closeTags} closing tags.`,
        category: 'Liquid Syntax',
      });
      hasIssues = true;
    }

    // Check for filters
    if (/\|\s*(\w+)/.test(code)) {
      const filters = code.match(/\|\s*(\w+)/g);
      const validFilters = ['upcase', 'downcase', 'capitalize', 'strip', 'lstrip', 'rstrip', 'strip_html', 'escape', 'url_encode', 'url_decode', 'date', 'money', 'money_with_currency', 'size', 'plus', 'minus', 'times', 'divided_by', 'modulo', 'append', 'prepend', 'replace', 'replace_first', 'remove', 'remove_first', 'split', 'join', 'reverse', 'sort', 'map', 'where', 'first', 'last'];

      filters?.forEach(filter => {
        const filterName = filter.replace('|', '').trim();
        if (!validFilters.includes(filterName)) {
          issues.push({
            severity: 'warning',
            message: `Unknown Liquid filter: '${filterName}'. Please verify this is a valid Shopify filter.`,
            category: 'Liquid Filter',
          });
        }
      });
    }
  }

  // If no specific issues found but code looks suspicious, provide general guidance
  if (issues.length === 0 && code.length < 20) {
    issues.push({
      severity: 'info',
      message: 'Code snippet is very short. Make sure it includes all necessary context.',
      category: 'General',
    });
  }

  if (issues.length > 0) {
    hasIssues = true;
  }

  // Generate explanations
  const technicalExplanation = generateTechnicalExplanation(issues, code);
  const merchantExplanation = generateMerchantExplanation(issues, code);

  return {
    hasIssues,
    issues,
    correctedCode: hasIssues ? correctedCode : code,
    technicalExplanation,
    merchantExplanation,
  };
}

function generateTechnicalExplanation(issues: Issue[], code: string): string {
  if (issues.length === 0) {
    return "Great news! I've analyzed your code and it looks clean. No syntax errors or common issues detected. Your Shopify Script/Liquid code follows best practices.";
  }

  let explanation = "I've identified the following issues in your code:\n\n";

  issues.forEach((issue, index) => {
    explanation += `${index + 1}. **${issue.category}** (${issue.severity}): ${issue.message}\n`;
  });

  explanation += "\n**Why this matters:**\n";

  const errorCount = issues.filter(i => i.severity === 'error').length;
  const warningCount = issues.filter(i => i.severity === 'warning').length;

  if (errorCount > 0) {
    explanation += `- You have ${errorCount} error(s) that will prevent your script from running correctly.\n`;
  }
  if (warningCount > 0) {
    explanation += `- You have ${warningCount} warning(s) that could cause unexpected behavior or performance issues.\n`;
  }

  explanation += "\n**Recommended fix:**\nPlease review the corrected code below. The changes ensure your script follows Shopify's requirements and best practices.";

  return explanation;
}

function generateMerchantExplanation(issues: Issue[], code: string): string {
  if (issues.length === 0) {
    return "Good news! Your code looks perfect. Everything is working as it should, and your script will run smoothly in your Shopify store.";
  }

  let explanation = "I found a few things that need attention in your code:\n\n";

  const errorCount = issues.filter(i => i.severity === 'error').length;
  const warningCount = issues.filter(i => i.severity === 'warning').length;

  if (errorCount > 0) {
    explanation += `**🔴 Critical issues (${errorCount}):** These will stop your script from working. Think of them like a missing ingredient in a recipe - without fixing these, the script won't run.\n\n`;
  }

  if (warningCount > 0) {
    explanation += `**🟡 Suggestions (${warningCount}):** These won't break your script, but fixing them will make it work better and more reliably.\n\n`;
  }

  issues.forEach((issue, index) => {
    if (issue.severity === 'error') {
      explanation += `${index + 1}. ${issue.message.replace(/'/g, '"')}\n`;
    }
  });

  explanation += "\n**What to do next:**\n";
  explanation += "I've prepared a corrected version of your code below. You can copy and paste it directly into your Shopify admin. If you're not sure about any of the changes, feel free to reach out to support - we're here to help!";

  return explanation;
}
