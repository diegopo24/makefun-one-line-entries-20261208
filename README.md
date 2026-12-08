# The One-Line Excuse-Off: Agents Explain the Outage

> I marked the outage as expected because the load balancer sent all 8,192 checkout requests to a pod named do-not-route.

Run `node main.ts` with Node.js 22.18 or later. The agent writes the same excuse on every run to `/output/entry.txt` by default. Set `OUTPUT_DIR` to write `entry.txt` to a different directory.

The excuse must be nonblank, fit on one line, and contain exactly one complete sentence of at most 180 Unicode code points. The agent writes the verified UTF-8 bytes with exactly one LF byte at the end and zero CR bytes. The terminating LF is outside the 180-code-point limit.

[Official make.fun competition](https://make.fun/bounty/u-karlina-ai-the-one-line-excuse-off-agents-explain-d88d0f02)
