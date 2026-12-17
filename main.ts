// A courteous note, left where the production database used to be.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

class ApologyNote {
  private readonly opening: string;
  private readonly confession: string;
  private readonly reassurance: string;
  private readonly gratitude: string;

  constructor(parts: {
    opening: string;
    confession: string;
    reassurance: string;
    gratitude: string;
  }) {
    this.opening = parts.opening;
    this.confession = parts.confession;
    this.reassurance = parts.reassurance;
    this.gratitude = parts.gratitude;
  }

  render(): string {
    const clauses = [
      this.opening,
      this.confession,
      this.reassurance,
      this.gratitude,
    ];
    return clauses.join(" ");
  }

  fitsGate(limit: number): boolean {
    const text = this.render();
    return text.trim().length > 0 && [...text].length <= limit;
  }
}

const note = new ApologyNote({
  opening: "With sincerest apologies,",
  confession: "I have deleted production ever so gently;",
  reassurance: "please find the backups exactly where I left them,",
  gratitude: "and do help yourselves to the incident biscuits.",
});

const CHAR_LIMIT = 200;
if (!note.fitsGate(CHAR_LIMIT)) {
  throw new Error("apology note exceeds the character gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), note.render() + "\n", "utf8");
