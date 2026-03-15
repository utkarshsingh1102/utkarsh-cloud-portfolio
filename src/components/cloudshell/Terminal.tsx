"use client";

import "@xterm/xterm/css/xterm.css";
import { useEffect, useRef, useCallback } from "react";
import { personalInfo, projects, skills } from "@/data/portfolio";

const ASCII_BANNER = `
 _   _ _                     _      _____ _                 _
| | | | |_ _____  _ _ ___ __| |_   / ____| | ___  _   _  __| |
| | | | __/ _ \\ \\| | '_(_-< ' / | | |    | |/ _ \\| | | |/ _' |
| |_| | ||  __/ \\   / / /_/ ` + "`" + `_\\_|  | |____| | (_) | |_| | (_| |
 \\___/ \\__\\___|  \\_/|___\\__|_|\\__|  \\_____|_|\\___/ \\__,_|\\__,_|

Welcome to AWS CloudShell Portfolio - ap-south-1
Type 'help' to see available commands
`;

const commands: Record<string, () => string> = {
  help: () => `
\x1b[33mAvailable Commands:\x1b[0m
  \x1b[36mwhoami\x1b[0m         - About Utkarsh Singh
  \x1b[36mprojects\x1b[0m       - List all projects
  \x1b[36mskills\x1b[0m         - View technical skills
  \x1b[36mcertifications\x1b[0m - View certifications
  \x1b[36mcontact\x1b[0m        - Contact information
  \x1b[36mresume\x1b[0m         - Download resume
  \x1b[36mstats\x1b[0m          - Portfolio statistics
  \x1b[36maws-services\x1b[0m   - List portfolio sections
  \x1b[36mclear\x1b[0m          - Clear terminal
  \x1b[36mhelp\x1b[0m           - Show this help message
`,

  whoami: () => `
\x1b[33m╔══════════════════════════════════════╗\x1b[0m
\x1b[33m║         UTKARSH SINGH               ║\x1b[0m
\x1b[33m╚══════════════════════════════════════╝\x1b[0m

\x1b[36mRole:\x1b[0m       ${personalInfo.title}
\x1b[36mLocation:\x1b[0m   ${personalInfo.location}
\x1b[36mEmail:\x1b[0m      ${personalInfo.email}
\x1b[36mGitHub:\x1b[0m     ${personalInfo.github}
\x1b[36mLinkedIn:\x1b[0m   ${personalInfo.linkedin}
\x1b[36mWebsite:\x1b[0m    ${personalInfo.website}

\x1b[36mBio:\x1b[0m
${personalInfo.bio}
`,

  projects: () => {
    const lines = ["\n\x1b[33mEC2 Instances (Projects):\x1b[0m\n"];
    lines.push(
      `\x1b[90m${"─".repeat(80)}\x1b[0m`
    );
    lines.push(
      `\x1b[36m${"NAME".padEnd(28)}${"STACK".padEnd(30)}${"STATUS".padEnd(12)}REGION\x1b[0m`
    );
    lines.push(`\x1b[90m${"─".repeat(80)}\x1b[0m`);
    projects.forEach((p) => {
      const statusColor =
        p.status === "running" ? "\x1b[32m" : p.status === "stopped" ? "\x1b[31m" : "\x1b[33m";
      const stack = p.techStack.length > 28 ? p.techStack.slice(0, 25) + "..." : p.techStack;
      lines.push(
        `\x1b[37m${p.name.padEnd(28)}\x1b[0m${stack.padEnd(30)}${statusColor}${p.status.padEnd(12)}\x1b[0m${p.region}`
      );
    });
    lines.push("");
    return lines.join("\n");
  },

  skills: () => {
    const lines = ["\n\x1b[33mIAM Roles & Permissions:\x1b[0m\n"];
    skills.roles.forEach((role) => {
      lines.push(`\x1b[36m[${role.name}]\x1b[0m - ${role.type}`);
      lines.push(`  ${role.description}`);
      const perms = role.permissions.map((p) => `\x1b[32m${p.name}\x1b[0m`).join(", ");
      lines.push(`  Permissions: ${perms}`);
      lines.push("");
    });
    return lines.join("\n");
  },

  certifications: () => `
\x1b[33mCertifications (S3://utkarsh-certifications):\x1b[0m

\x1b[32m✓\x1b[0m AWS Certified Solutions Architect – Associate (Score: 890)
\x1b[32m✓\x1b[0m AWS Certified Developer – Associate (Score: 875)
\x1b[32m✓\x1b[0m Google Cloud Associate Cloud Engineer (Score: 820)
\x1b[32m✓\x1b[0m Certified Kubernetes Administrator (Score: 92%)
\x1b[32m✓\x1b[0m HashiCorp Terraform Associate (Score: 880)
\x1b[32m✓\x1b[0m Docker Certified Associate (Score: 845)
\x1b[32m✓\x1b[0m Meta Frontend Developer – React (Score: 94%)
\x1b[32m✓\x1b[0m MongoDB Atlas Developer Associate (Score: 86%)

Total: \x1b[33m8 certifications\x1b[0m
`,

  contact: () => `
\x1b[33mContact Information:\x1b[0m

\x1b[36mEmail:\x1b[0m      ${personalInfo.email}
\x1b[36mGitHub:\x1b[0m     https://${personalInfo.github}
\x1b[36mLinkedIn:\x1b[0m   https://${personalInfo.linkedin}
\x1b[36mWebsite:\x1b[0m    https://${personalInfo.website}

\x1b[90mOr just use the contact form — the Lambda function is listening 😄\x1b[0m
`,

  resume: () => `
\x1b[33mResume:\x1b[0m

Generating resume... \x1b[32m✓\x1b[0m (Lambda: resume-pdf-generator)
Uploading to S3... \x1b[32m✓\x1b[0m

\x1b[36mDownload:\x1b[0m https://utkarsh.cloud/resume.pdf

\x1b[90mOr navigate to S3 → utkarsh-media for the hosted version.\x1b[0m
`,

  stats: () => `
\x1b[33mCloudWatch Metrics:\x1b[0m

\x1b[36mProjects Shipped:\x1b[0m    6+
\x1b[36mCertifications:\x1b[0m     8
\x1b[36mEvents Organized:\x1b[0m   27
\x1b[36mVideos Edited:\x1b[0m      34
\x1b[36mGitHub Stars:\x1b[0m       420+
\x1b[36mOSS Contributions:\x1b[0m  85 PRs
\x1b[36mArticles Published:\x1b[0m 24
\x1b[36mMentees Guided:\x1b[0m     30+

\x1b[90mView detailed metrics → /cloudwatch\x1b[0m
`,

  "aws-services": () => `
\x1b[33mPortfolio Services:\x1b[0m

\x1b[36mEC2\x1b[0m           → Projects as cloud instances
\x1b[36mS3\x1b[0m            → Portfolio assets as buckets
\x1b[36mLambda\x1b[0m        → Automation tools & scripts
\x1b[36mCloudWatch\x1b[0m    → Analytics & metrics dashboard
\x1b[36mIAM\x1b[0m           → Skills as roles & permissions
\x1b[36mCloudShell\x1b[0m    → This interactive terminal
\x1b[36mVPC\x1b[0m           → System architecture diagrams

Navigate to each section via the sidebar.
`,
};

export default function Terminal() {
  const terminalRef = useRef<HTMLDivElement>(null);
  const xtermRef = useRef<import("@xterm/xterm").Terminal | null>(null);
  const inputRef = useRef<string>("");
  const historyRef = useRef<string[]>([]);
  const historyIndexRef = useRef<number>(-1);
  const isInitialized = useRef(false);

  const writePrompt = useCallback((term: import("@xterm/xterm").Terminal) => {
    term.write("\r\n\x1b[32mutkarsh\x1b[0m@\x1b[33maws-portfolio\x1b[0m:\x1b[36m~\x1b[0m$ ");
  }, []);

  const handleCommand = useCallback(
    (term: import("@xterm/xterm").Terminal, cmd: string) => {
      const trimmed = cmd.trim().toLowerCase();
      term.write("\r\n");

      if (trimmed === "" ) {
        writePrompt(term);
        return;
      }

      if (trimmed === "clear") {
        term.clear();
        writePrompt(term);
        return;
      }

      const handler = commands[trimmed];
      if (handler) {
        const output = handler();
        output.split("\n").forEach((line) => term.write(line + "\r\n"));
      } else {
        term.write(
          `\x1b[31mbash: ${trimmed}: command not found\x1b[0m\r\nType '\x1b[36mhelp\x1b[0m' to see available commands.\r\n`
        );
      }

      writePrompt(term);
    },
    [writePrompt]
  );

  useEffect(() => {
    if (isInitialized.current || !terminalRef.current) return;
    isInitialized.current = true;

    let term: import("@xterm/xterm").Terminal;
    let fitAddon: import("@xterm/addon-fit").FitAddon;

    (async () => {
      const { Terminal } = await import("@xterm/xterm");
      const { FitAddon } = await import("@xterm/addon-fit");

      term = new Terminal({
        cursorBlink: true,
        cursorStyle: "block",
        fontSize: 13,
        fontFamily: "'Cascadia Code', 'Fira Code', Consolas, 'Courier New', monospace",
        theme: {
          background: "#0d1117",
          foreground: "#c9d1d9",
          cursor: "#58a6ff",
          cursorAccent: "#0d1117",
          black: "#484f58",
          red: "#ff7b72",
          green: "#3fb950",
          yellow: "#d29922",
          blue: "#58a6ff",
          magenta: "#bc8cff",
          cyan: "#39c5cf",
          white: "#b1bac4",
          brightBlack: "#6e7681",
          brightRed: "#ffa198",
          brightGreen: "#56d364",
          brightYellow: "#e3b341",
          brightBlue: "#79c0ff",
          brightMagenta: "#d2a8ff",
          brightCyan: "#56d4dd",
          brightWhite: "#f0f6fc",
          selectionBackground: "#264f78",
        },
        scrollback: 1000,
        convertEol: true,
        allowTransparency: true,
      });

      fitAddon = new FitAddon();
      term.loadAddon(fitAddon);
      term.open(terminalRef.current!);
      fitAddon.fit();
      xtermRef.current = term;

      // Banner
      term.write(ASCII_BANNER);
      writePrompt(term);

      // Key handler
      term.onKey(({ key, domEvent }) => {
        const code = domEvent.keyCode;

        if (code === 13) {
          // Enter
          const cmd = inputRef.current;
          historyRef.current.unshift(cmd);
          if (historyRef.current.length > 50) historyRef.current.pop();
          historyIndexRef.current = -1;
          inputRef.current = "";
          handleCommand(term, cmd);
        } else if (code === 8) {
          // Backspace
          if (inputRef.current.length > 0) {
            inputRef.current = inputRef.current.slice(0, -1);
            term.write("\b \b");
          }
        } else if (code === 38) {
          // Up arrow - history
          if (historyIndexRef.current < historyRef.current.length - 1) {
            historyIndexRef.current++;
            const prev = historyRef.current[historyIndexRef.current] || "";
            // Clear current input
            term.write("\b \b".repeat(inputRef.current.length));
            inputRef.current = prev;
            term.write(prev);
          }
        } else if (code === 40) {
          // Down arrow - history
          if (historyIndexRef.current > -1) {
            historyIndexRef.current--;
            const next = historyIndexRef.current >= 0 ? historyRef.current[historyIndexRef.current] : "";
            term.write("\b \b".repeat(inputRef.current.length));
            inputRef.current = next;
            term.write(next);
          }
        } else if (code === 67 && domEvent.ctrlKey) {
          // Ctrl+C
          term.write("^C");
          inputRef.current = "";
          writePrompt(term);
        } else if (code === 76 && domEvent.ctrlKey) {
          // Ctrl+L
          term.clear();
          writePrompt(term);
          inputRef.current = "";
        } else if (!domEvent.ctrlKey && !domEvent.altKey && key.length === 1) {
          inputRef.current += key;
          term.write(key);
        }
      });

      // Resize
      const observer = new ResizeObserver(() => {
        try { fitAddon.fit(); } catch {}
      });
      if (terminalRef.current) observer.observe(terminalRef.current);

      return () => {
        observer.disconnect();
        term.dispose();
      };
    })();
  }, [handleCommand, writePrompt]);

  return (
    <div
      ref={terminalRef}
      className="w-full h-full"
      style={{ padding: "8px" }}
    />
  );
}
