use axum::{
    extract::Path,
    http::StatusCode,
    response::{Html, IntoResponse},
    routing::get,
    Router,
};
use tower_http::services::ServeDir;
use std::net::SocketAddr;
use askama::Template;

mod handlers;
mod templates;

use templates::*;

#[tokio::main]
async fn main() {
    let app = Router::new()
        .route("/", get(index_handler))
        .route("/tools/:tool", get(tool_handler))
        .nest_service("/static", ServeDir::new("static"))
        .fallback(not_found_handler);

    let addr = SocketAddr::from(([127, 0, 0, 1], 3000));
    println!("🚀 Kraken running at http://{}", addr);
    
    let listener = tokio::net::TcpListener::bind(addr).await.unwrap();
    axum::serve(listener, app).await.unwrap();
}

async fn index_handler() -> impl IntoResponse {
    let tools = vec![
        Tool {
            name: "Cron Expression Validator".to_string(),
            slug: "cron-validator".to_string(),
            description: "Validate and understand cron expressions".to_string(),
        },
        Tool {
            name: "Regex Tester".to_string(),
            slug: "regex-tester".to_string(),
            description: "Test regular expressions with live matching".to_string(),
        },
        Tool {
            name: "UUID Generator".to_string(),
            slug: "uuid-generator".to_string(),
            description: "Generate UUIDs in various formats".to_string(),
        },
        Tool {
            name: "Bash One-liner Templates".to_string(),
            slug: "bash-templates".to_string(),
            description: "Common bash one-liner templates and examples".to_string(),
        },
        Tool {
            name: "SQL Formatter".to_string(),
            slug: "sql-formatter".to_string(),
            description: "Format and beautify SQL queries".to_string(),
        },
        Tool {
            name: "Diff Viewer".to_string(),
            slug: "diff-viewer".to_string(),
            description: "Visualize differences between text files".to_string(),
        },
        Tool {
            name: "Mermaid Diagram Preview".to_string(),
            slug: "mermaid-preview".to_string(),
            description: "Preview Mermaid diagrams in real-time".to_string(),
        },
    ];

    let template = IndexTemplate { tools };
    Html(template.render().unwrap())
}

async fn tool_handler(Path(tool): Path<String>) -> impl IntoResponse {
    match tool.as_str() {
        "cron-validator" => Html(handlers::cron_validator_page().render().unwrap()),
        "regex-tester" => Html(handlers::regex_tester_page().render().unwrap()),
        "uuid-generator" => Html(handlers::uuid_generator_page().render().unwrap()),
        "bash-templates" => Html(handlers::bash_templates_page().render().unwrap()),
        "sql-formatter" => Html(handlers::sql_formatter_page().render().unwrap()),
        "diff-viewer" => Html(handlers::diff_viewer_page().render().unwrap()),
        "mermaid-preview" => Html(handlers::mermaid_preview_page().render().unwrap()),
        _ => return StatusCode::NOT_FOUND.into_response(),
    }
    .into_response()
}

async fn not_found_handler() -> impl IntoResponse {
    (StatusCode::NOT_FOUND, Html("<h1>404 - Tool not found</h1>"))
}
