use askama::Template;

#[derive(Template)]
#[template(path = "index.html")]
pub struct IndexTemplate {
    pub tools: Vec<Tool>,
}

#[derive(Clone)]
pub struct Tool {
    pub name: String,
    pub slug: String,
    pub description: String,
}

#[derive(Template)]
#[template(path = "tool_page.html")]
pub struct ToolPageTemplate {
    pub title: String,
    pub tool_id: String,
    pub description: String,
}

