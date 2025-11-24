# 🐙 Kraken

A collection of useful developer tools, all generated and served by Rust.

## Tools

- **Cron Expression Validator** - Validate and understand cron expressions
- **Regex Tester** - Test regular expressions with live matching
- **UUID Generator** - Generate UUIDs in various formats
- **Bash One-liner Templates** - Common bash one-liner templates and examples
- **SQL Formatter** - Format and beautify SQL queries
- **Diff Viewer** - Visualize differences between text files
- **Mermaid Diagram Preview** - Preview Mermaid diagrams in real-time

## Running

```bash
cargo run
```

Then open http://localhost:3000 in your browser.

## Building

```bash
cargo build --release
```

## Project Structure

```
kraken/
├── src/
│   ├── main.rs          # Main server and routing
│   ├── handlers.rs      # Tool page handlers
│   └── templates.rs     # Askama template definitions
├── templates/           # HTML templates
│   ├── index.html       # Home page
│   └── tool_page.html   # Individual tool pages
├── static/              # Static assets
│   ├── css/
│   │   └── style.css    # Styles
│   └── js/
│       └── tools.js     # Tool implementations
└── Cargo.toml
```

## Tech Stack

- **Rust** - Backend language
- **Axum** - Web framework
- **Askama** - Template engine
- **Tokio** - Async runtime

