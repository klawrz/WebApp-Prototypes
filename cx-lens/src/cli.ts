#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { MerchantAnalyzer } from './analyzer/merchant-analyzer.js';
import { ReportFormatter } from './formatter/report-formatter.js';
import * as fs from 'fs/promises';
import * as path from 'path';

const program = new Command();

program
  .name('merchant-lens')
  .description('Analyze Shopify store customer experience and generate merchant report cards')
  .version('1.0.0');

program
  .command('analyze')
  .description('Analyze a merchant store URL')
  .argument('<url>', 'Store URL to analyze (e.g., example.myshopify.com or https://example.com)')
  .option('-d, --depth <type>', 'Analysis depth: quick or full', 'quick')
  .option('-f, --format <type>', 'Output format: pretty or json', 'pretty')
  .option('-o, --output <file>', 'Save report to file')
  .action(async (url: string, options) => {
    const spinner = ora({
      text: 'Launching analysis...',
      color: 'cyan'
    }).start();

    try {
      const analyzer = new MerchantAnalyzer();
      const formatter = new ReportFormatter();

      spinner.text = 'Running Lighthouse audit...';

      const result = await analyzer.analyze({
        url,
        depth: options.depth as 'quick' | 'full'
      });

      spinner.stop();

      if (!result.success || !result.reportCard) {
        console.error(chalk.red('\nAnalysis failed:'), result.error);
        process.exit(1);
      }

      const output = options.format === 'json'
        ? formatter.formatJSON(result.reportCard)
        : formatter.format(result.reportCard);

      console.log(output);

      // Save to file if requested
      if (options.output) {
        const outputPath = path.resolve(options.output);
        await fs.writeFile(outputPath, output, 'utf-8');
        console.log(chalk.green(`\n✓ Report saved to: ${outputPath}`));
      }

    } catch (error) {
      spinner.stop();
      console.error(chalk.red('\nError:'), error instanceof Error ? error.message : 'Unknown error');
      process.exit(1);
    }
  });

program
  .command('demo')
  .description('Run a demo analysis on a sample store')
  .action(async () => {
    console.log(chalk.cyan.bold('\n🔍 Running demo analysis...\n'));
    console.log(chalk.gray('This will analyze a sample Shopify store to demonstrate the tool.\n'));

    const demoUrl = 'https://www.shopify.com/';

    const spinner = ora({
      text: 'Analyzing Shopify homepage...',
      color: 'cyan'
    }).start();

    try {
      const analyzer = new MerchantAnalyzer();
      const formatter = new ReportFormatter();

      const result = await analyzer.analyze({ url: demoUrl });

      spinner.stop();

      if (!result.success || !result.reportCard) {
        console.error(chalk.red('\nDemo analysis failed:'), result.error);
        process.exit(1);
      }

      console.log(formatter.format(result.reportCard));

    } catch (error) {
      spinner.stop();
      console.error(chalk.red('\nError:'), error instanceof Error ? error.message : 'Unknown error');
      process.exit(1);
    }
  });

program
  .command('compare')
  .description('Compare multiple stores (future feature)')
  .argument('<urls...>', 'Store URLs to compare')
  .action(async (urls: string[]) => {
    console.log(chalk.yellow('\n⚠️  Comparison feature coming soon!\n'));
    console.log(chalk.gray('You provided:'), urls.join(', '));
  });

// If no command provided, show help
if (process.argv.length <= 2) {
  program.outputHelp();
  console.log('');
  console.log(chalk.cyan('Examples:'));
  console.log(chalk.gray('  $ merchant-lens analyze https://example.myshopify.com'));
  console.log(chalk.gray('  $ merchant-lens analyze example.com --format json --output report.json'));
  console.log(chalk.gray('  $ merchant-lens demo'));
  console.log('');
}

program.parse();
