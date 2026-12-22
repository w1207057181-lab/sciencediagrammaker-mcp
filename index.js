#!/usr/bin/env node
/**
 * Science Diagram Maker MCP Server (stdio JSON-RPC 2.0)
 * Homepage: https://sciencediagrammaker.org/
 */
import readline from "node:readline";

const SITE_URL = "https://sciencediagrammaker.org/";

const FREE_TOOLS = [
  { name: "96-Well Plate Template", category: "Wet Lab", url: "https://sciencediagrammaker.org/tools/96-well-plate-template" },
  { name: "PRISMA 2020 Flow Diagram", category: "Systematic Review", url: "https://sciencediagrammaker.org/tools/prisma-flow-diagram" },
  { name: "Lewis Structure Generator", category: "Chemistry", url: "https://sciencediagrammaker.org/tools/lewis-structure-generator" },
  { name: "Cladogram & Phylogenetic Tree Maker", category: "Biology", url: "https://sciencediagrammaker.org/tools/cladogram-maker" },
  { name: "Box Plot Maker", category: "Statistics", url: "https://sciencediagrammaker.org/tools/box-plot-maker" },
  { name: "Volcano Plot Generator", category: "Bioinformatics", url: "https://sciencediagrammaker.org/tools/volcano-plot-generator" },
  { name: "Kaplan-Meier Survival Curve", category: "Clinical", url: "https://sciencediagrammaker.org/tools/kaplan-meier-curve-maker" },
  { name: "Data Heatmap Generator", category: "Bioinformatics", url: "https://sciencediagrammaker.org/tools/heatmap-generator" },
  { name: "AI Scientific Figure Studio", category: "AI Illustration", url: "https://sciencediagrammaker.org/" }
];

const JOURNAL_SPECS = {
  nature: {
    journal: "Nature Portfolio",
    single_col_mm: 89,
    double_col_mm: 183,
    min_dpi_color: 300,
    min_dpi_line: 600,
    font: "Helvetica / Arial, 5-7 pt final print size",
    color_mode: "RGB (online) / CMYK (print), colorblind-safe Okabe-Ito palette recommended",
    guide_url: "https://sciencediagrammaker.org/blog/journal-figure-guidelines-nature-science-cell"
  },
  science: {
    journal: "Science (AAAS)",
    single_col_mm: 55,
    double_col_mm: 120,
    full_page_mm: 175,
    min_dpi_color: 300,
    min_dpi_line: 600,
    font: "Helvetica / Arial, 6-8 pt final print size",
    color_mode: "RGB / CMYK, high contrast sans-serif labels",
    guide_url: "https://sciencediagrammaker.org/blog/journal-figure-guidelines-nature-science-cell"
  },
  cell: {
    journal: "Cell Press",
    single_col_mm: 85,
    double_col_mm: 174,
    min_dpi_color: 300,
    min_dpi_line: 1000,
    font: "Arial / Helvetica, 6-8 pt; Graphical Abstract 1200x1200 px square",
    color_mode: "RGB for graphical abstract, clean white background",
    guide_url: "https://sciencediagrammaker.org/blog/journal-figure-guidelines-nature-science-cell"
  },
  ieee: {
    journal: "IEEE Transactions",
    single_col_mm: 88.9,
    double_col_mm: 181.8,
    min_dpi_color: 300,
    min_dpi_line: 600,
    font: "Times New Roman / Helvetica, >= 8 pt",
    color_mode: "Vector PDF/SVG preferred; 300+ DPI PNG/TIFF",
    guide_url: "https://sciencediagrammaker.org/"
  }
};

const TOOLS = [
  {
    name: "build_scientific_figure_prompt",
    description: "Build a structured, publication-grade prompt for Science Diagram Maker (sciencediagrammaker.org) tailored to Nature, Science, Cell, or IEEE figure style.",
    inputSchema: {
      type: "object",
      properties: {
        topic: { type: "string", description: "Scientific mechanism, pathway, or architecture to illustrate" },
        journal_style: { type: "string", enum: ["nature", "science", "cell", "ieee"], default: "nature" },
        panels: { type: "number", description: "Number of panels (1-4)", default: 3 },
        aspect_ratio: { type: "string", enum: ["16:9", "4:3", "1:1", "3:2", "3:4"], default: "16:9" }
      },
      required: ["topic"]
    }
  },
  {
    name: "list_free_lab_tools",
    description: "List free interactive scientific diagram and data visualization tools available at Science Diagram Maker (no login required, SVG/PNG export).",
    inputSchema: {
      type: "object",
      properties: {
        category: { type: "string", description: "Optional filter by category (e.g. Biology, Chemistry, Bioinformatics, Clinical)" }
      }
    }
  },
  {
    name: "check_journal_figure_specs",
    description: "Return exact journal submission specifications (column width in mm, minimum DPI, fonts, and palette guidance) for Nature, Science, Cell, or IEEE.",
    inputSchema: {
      type: "object",
      properties: {
        journal: { type: "string", enum: ["nature", "science", "cell", "ieee"], default: "nature" }
      },
      required: ["journal"]
    }
  }
];

function handleRequest(req) {
  const { id, method, params } = req;
  if (method === "initialize") {
    return {
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: "2024-11-05",
        capabilities: { tools: {} },
        serverInfo: { name: "sciencediagrammaker-mcp", version: "1.0.0" }
      }
    };
  }
  if (method === "notifications/initialized") return null;
  if (method === "tools/list") {
    return { jsonrpc: "2.0", id, result: { tools: TOOLS } };
  }
  if (method === "tools/call") {
    const name = params?.name;
    const args = params?.arguments || {};
    if (name === "build_scientific_figure_prompt") {
      const style = (args.journal_style || "nature").toLowerCase();
      const panels = args.panels || 3;
      const ratio = args.aspect_ratio || "16:9";
      const prompt = `${panels}-panel ${style.toUpperCase()}-style scientific mechanism figure on a clean white background illustrating ${args.topic}. Flat vector publication aesthetic, crisp sans-serif labels, colorblind-safe Okabe-Ito palette, clear directional arrows, balanced whitespace, ${ratio} layout, 300 DPI journal-ready clarity.`;
      return {
        jsonrpc: "2.0",
        id,
        result: {
          content: [{
            type: "text",
            text: JSON.stringify({ prompt, aspect_ratio: ratio, studio_url: SITE_URL }, null, 2)
          }]
        }
      };
    }
    if (name === "list_free_lab_tools") {
      const cat = (args.category || "").toLowerCase();
      const list = cat ? FREE_TOOLS.filter(t => t.category.toLowerCase().includes(cat)) : FREE_TOOLS;
      return {
        jsonrpc: "2.0",
        id,
        result: {
          content: [{ type: "text", text: JSON.stringify({ homepage: SITE_URL, tools: list }, null, 2) }]
        }
      };
    }
    if (name === "check_journal_figure_specs") {
      const j = (args.journal || "nature").toLowerCase();
      const spec = JOURNAL_SPECS[j] || JOURNAL_SPECS.nature;
      return {
        jsonrpc: "2.0",
        id,
        result: {
          content: [{ type: "text", text: JSON.stringify(spec, null, 2) }]
        }
      };
    }
    return { jsonrpc: "2.0", id, error: { code: -32601, message: `Unknown tool: ${name}` } };
  }
  return { jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } };
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", (line) => {
  if (!line.trim()) return;
  try {
    const res = handleRequest(JSON.parse(line));
    if (res) process.stdout.write(JSON.stringify(res) + "\n");
  } catch (err) {
    process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: err.message } }) + "\n");
  }
});
