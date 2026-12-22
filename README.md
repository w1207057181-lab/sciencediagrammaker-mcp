# Science Diagram Maker MCP Server

[![Website](https://img.shields.io/badge/Website-sciencediagrammaker.org-0f766e?style=flat-square)](https://sciencediagrammaker.org/)
[![MCP](https://img.shields.io/badge/MCP-Model%20Context%20Protocol-blue?style=flat-square)](https://modelcontextprotocol.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](./LICENSE)

Official **Model Context Protocol (MCP) server & AI Agent Skill** for **[Science Diagram Maker](https://sciencediagrammaker.org/)** — the publication-ready scientific figure generator and 15 free interactive vector lab diagram editors for researchers.

## Features

- **`build_scientific_figure_prompt`** — Generates structured, publication-grade prompts tailored to **Nature**, **Science**, **Cell**, and **IEEE** figure styles (multi-panel layout, Okabe-Ito colorblind-safe palette, crisp sans-serif labels) ready to render in [Science Diagram Maker Studio](https://sciencediagrammaker.org/).
- **`check_journal_figure_specs`** — Instant lookup for exact column widths (mm), minimum DPI (300–1000 DPI), typography, and graphical abstract dimensions for Nature, Science, Cell, and IEEE.
- **`list_free_lab_tools`** — Discover and open all 15 free, no-login interactive vector tools (96-Well Plate Template, PRISMA 2020 Flow Diagram, Lewis Structure Generator, Cladogram Maker, Box Plot, Volcano Plot, Kaplan-Meier Curve, Heatmap) with SVG/PNG export.

## Quick Start

### Claude Desktop / Cursor / Windsurf

Add this to your MCP configuration (`claude_desktop_config.json` or `.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "sciencediagrammaker": {
      "command": "node",
      "args": ["/path/to/sciencediagrammaker-mcp/index.js"]
    }
  }
}
```

### Run Locally

```bash
git clone https://github.com/w1207057181-lab/sciencediagrammaker-mcp.git
cd sciencediagrammaker-mcp
node index.js
```

## Links

- **Live Studio & Free Tools:** [https://sciencediagrammaker.org/](https://sciencediagrammaker.org/)
- **Pricing (Never-Expiring Credit Packs):** [https://sciencediagrammaker.org/pricing](https://sciencediagrammaker.org/pricing)
- **Journal Figure Guidelines:** [https://sciencediagrammaker.org/blog/journal-figure-guidelines-nature-science-cell](https://sciencediagrammaker.org/blog/journal-figure-guidelines-nature-science-cell)

## License

MIT
