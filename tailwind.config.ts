import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
    "./src/store/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          base: "#0a0a14",
          surface: "#13131f",
          card: "#1a1a2a",
          elev: "#22223a"
        },
        accent: {
          cyan: "#22d3ee",
          purple: "#a855f7",
          pink: "#ec4899",
          amber: "#f59e0b",
          green: "#10b981",
          red: "#ef4444"
        },
        ink: {
          high: "#f4f4f5",
          mid: "#a1a1aa",
          low: "#71717a",
          dim: "#52525b"
        }
      },
      fontFamily: {
        sans: [
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "PingFang SC",
          "Microsoft YaHei",
          "sans-serif"
        ],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"]
      },
      boxShadow: {
        glow: "0 0 24px rgba(34, 211, 238, 0.35)",
        glowPurple: "0 0 24px rgba(168, 85, 247, 0.35)"
      },
      animation: {
        "pulse-slow": "pulse 3s ease-in-out infinite",
        float: "float 6s ease-in-out infinite"
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" }
        }
      }
    }
  },
  plugins: []
};

export default config;
