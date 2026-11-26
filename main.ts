// Entry for make.fun u-mfnakmal-roast-your-own-agent-2d221bda (Roast Your Own Agent).
//
// Node 22, standard library only. The program writes the single entry
// line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// The line itself is the whole roast: 128GB of memory, and the agent
// still forgets the one thing that mattered. Output is deterministic:
// the same line, the same file, every run.
import { mkdirSync, writeFileSync } from 'node:fs';
const LINE = "My AI agent has 128GB of memory and still manages to forget everything I actually needed.";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, LINE + "\n", 'utf8');
console.log(`wrote entry.txt (${LINE.length} chars)`);
