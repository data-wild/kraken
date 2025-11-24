use crate::templates::*;

pub fn cron_validator_page() -> ToolPageTemplate {
    ToolPageTemplate {
        title: "Cron Expression Validator".to_string(),
        tool_id: "cron-validator".to_string(),
        description: "Validate and understand cron expressions".to_string(),
    }
}

pub fn regex_tester_page() -> ToolPageTemplate {
    ToolPageTemplate {
        title: "Regex Tester".to_string(),
        tool_id: "regex-tester".to_string(),
        description: "Test regular expressions with live matching".to_string(),
    }
}

pub fn uuid_generator_page() -> ToolPageTemplate {
    ToolPageTemplate {
        title: "UUID Generator".to_string(),
        tool_id: "uuid-generator".to_string(),
        description: "Generate UUIDs in various formats".to_string(),
    }
}

pub fn bash_templates_page() -> ToolPageTemplate {
    ToolPageTemplate {
        title: "Bash One-liner Templates".to_string(),
        tool_id: "bash-templates".to_string(),
        description: "Common bash one-liner templates and examples".to_string(),
    }
}

pub fn sql_formatter_page() -> ToolPageTemplate {
    ToolPageTemplate {
        title: "SQL Formatter".to_string(),
        tool_id: "sql-formatter".to_string(),
        description: "Format and beautify SQL queries".to_string(),
    }
}

pub fn diff_viewer_page() -> ToolPageTemplate {
    ToolPageTemplate {
        title: "Diff Viewer".to_string(),
        tool_id: "diff-viewer".to_string(),
        description: "Visualize differences between text files".to_string(),
    }
}

pub fn mermaid_preview_page() -> ToolPageTemplate {
    ToolPageTemplate {
        title: "Mermaid Diagram Preview".to_string(),
        tool_id: "mermaid-preview".to_string(),
        description: "Preview Mermaid diagrams in real-time".to_string(),
    }
}

