// CLI progress bar and color helpers

const c = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  dim: '\x1b[2m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

export const bold = (t: string) => `${c.bright}${t}${c.reset}`;
export const dim = (t: string) => `${c.dim}${t}${c.reset}`;
export const green = (t: string) => `${c.green}${t}${c.reset}`;
export const yellow = (t: string) => `${c.yellow}${t}${c.reset}`;
export const red = (t: string) => `${c.red}${t}${c.reset}`;
export const cyan = (t: string) => `${c.cyan}${t}${c.reset}`;
export const blue = (t: string) => `${c.blue}${t}${c.reset}`;

export class ProgressBar {
  private total: number;
  private current = 0;
  private width = 40;
  private label: string;

  constructor(total: number, label = 'Progress') {
    this.total = total;
    this.label = label;
    this.render();
  }

  update(current: number): void {
    this.current = current;
    this.render();
  }

  increment(by = 1): void {
    this.update(this.current + by);
  }

  finish(): void {
    if (this.current < this.total) this.update(this.total);
  }

  private render(): void {
    const pct = Math.min(100, Math.round((this.current / this.total) * 100));
    const filled = Math.round((this.width * this.current) / this.total);
    const bar = '█'.repeat(filled) + '░'.repeat(this.width - filled);
    process.stdout.write(
      `\r${cyan(this.label)}: ${bar} ${bold(`${pct}%`)} (${this.current}/${this.total})`
    );
    if (this.current >= this.total) process.stdout.write('\n');
  }
}
