// Initialize tool based on data attribute
document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('tool-container');
    const toolId = container.getAttribute('data-tool');
    
    switch(toolId) {
        case 'cron-validator':
            initCronValidator(container);
            break;
        case 'regex-tester':
            initRegexTester(container);
            break;
        case 'uuid-generator':
            initUuidGenerator(container);
            break;
        case 'bash-templates':
            initBashTemplates(container);
            break;
        case 'sql-formatter':
            initSqlFormatter(container);
            break;
        case 'diff-viewer':
            initDiffViewer(container);
            break;
        case 'mermaid-preview':
            initMermaidPreview(container);
            break;
    }
});

// Cron Expression Validator
function initCronValidator(container) {
    container.innerHTML = `
        <div class="tool-section">
            <label for="cron-input">Cron Expression:</label>
            <input type="text" id="cron-input" placeholder="0 0 * * *" />
            <div id="cron-output" class="output" style="display:none;"></div>
        </div>
    `;
    
    const input = document.getElementById('cron-input');
    const output = document.getElementById('cron-output');
    
    input.addEventListener('input', () => {
        const cron = input.value.trim();
        if (!cron) {
            output.style.display = 'none';
            return;
        }
        
        output.style.display = 'block';
        const result = validateCron(cron);
        
        if (result.valid) {
            output.className = 'output success';
            output.textContent = result.description;
        } else {
            output.className = 'output error';
            output.textContent = `Invalid: ${result.error}`;
        }
    });
}

function validateCron(cron) {
    const parts = cron.split(/\s+/);
    if (parts.length !== 5) {
        return { valid: false, error: 'Cron expression must have 5 fields' };
    }
    
    const [minute, hour, day, month, weekday] = parts;
    const ranges = [
        { name: 'minute', value: minute, min: 0, max: 59 },
        { name: 'hour', value: hour, min: 0, max: 23 },
        { name: 'day', value: day, min: 1, max: 31 },
        { name: 'month', value: month, min: 1, max: 12 },
        { name: 'weekday', value: weekday, min: 0, max: 7 }
    ];
    
    for (const range of ranges) {
        if (!validateCronField(range.value, range.min, range.max)) {
            return { valid: false, error: `Invalid ${range.name} field` };
        }
    }
    
    const desc = describeCron(parts);
    return { valid: true, description: desc };
}

function validateCronField(field, min, max) {
    if (field === '*') return true;
    if (field.includes('/')) {
        const [base, step] = field.split('/');
        return (base === '*' || validateCronField(base, min, max)) && 
               !isNaN(step) && parseInt(step) > 0;
    }
    if (field.includes('-')) {
        const [start, end] = field.split('-');
        return !isNaN(start) && !isNaN(end) && 
               parseInt(start) >= min && parseInt(end) <= max && 
               parseInt(start) <= parseInt(end);
    }
    if (field.includes(',')) {
        return field.split(',').every(v => !isNaN(v) && parseInt(v) >= min && parseInt(v) <= max);
    }
    return !isNaN(field) && parseInt(field) >= min && parseInt(field) <= max;
}

function describeCron(parts) {
    const [minute, hour, day, month, weekday] = parts;
    let desc = 'Runs ';
    
    if (minute === '*' && hour === '*') {
        desc += 'every minute';
    } else if (hour === '*') {
        desc += `every ${minute === '0' ? 'hour' : minute + ' minutes'}`;
    } else if (minute === '0') {
        desc += `at ${hour === '*' ? 'every hour' : hour + ':00'}`;
    } else {
        desc += `at ${hour}:${minute.padStart(2, '0')}`;
    }
    
    if (day !== '*' || month !== '*' || weekday !== '*') {
        desc += ' on ';
        const conditions = [];
        if (day !== '*') conditions.push(`day ${day}`);
        if (month !== '*') conditions.push(`month ${month}`);
        if (weekday !== '*') conditions.push(`weekday ${weekday}`);
        desc += conditions.join(', ');
    }
    
    return desc;
}

// Regex Tester
function initRegexTester(container) {
    container.innerHTML = `
        <div class="tool-section">
            <label for="regex-pattern">Regular Expression:</label>
            <input type="text" id="regex-pattern" placeholder="\\d{3}-\\d{2}-\\d{4}" />
            <label for="regex-text" style="margin-top: 1rem;">Test Text:</label>
            <textarea id="regex-text" placeholder="Enter text to test against the regex..."></textarea>
            <div id="regex-output" class="output" style="display:none;"></div>
        </div>
    `;
    
    const patternInput = document.getElementById('regex-pattern');
    const textInput = document.getElementById('regex-text');
    const output = document.getElementById('regex-output');
    
    function testRegex() {
        const pattern = patternInput.value.trim();
        const text = textInput.value;
        
        if (!pattern) {
            output.style.display = 'none';
            return;
        }
        
        output.style.display = 'block';
        
        try {
            const regex = new RegExp(pattern, 'g');
            const matches = [...text.matchAll(regex)];
            
            if (matches.length === 0) {
                output.className = 'output';
                output.textContent = 'No matches found.';
            } else {
                output.className = 'output success';
                let result = `Found ${matches.length} match(es):\n\n`;
                matches.forEach((match, i) => {
                    result += `Match ${i + 1}: "${match[0]}" at position ${match.index}\n`;
                    if (match.length > 1) {
                        result += `  Groups: ${match.slice(1).join(', ')}\n`;
                    }
                });
                output.textContent = result;
            }
        } catch (e) {
            output.className = 'output error';
            output.textContent = `Invalid regex: ${e.message}`;
        }
    }
    
    patternInput.addEventListener('input', testRegex);
    textInput.addEventListener('input', testRegex);
}

// UUID Generator
function initUuidGenerator(container) {
    container.innerHTML = `
        <div class="tool-section">
            <button onclick="generateUuid()">Generate UUID</button>
            <button onclick="generateMultiple()" style="margin-left: 0.5rem;">Generate 5</button>
            <div id="uuid-output" class="output" style="margin-top: 1rem;"></div>
        </div>
    `;
    
    window.generateUuid = () => {
        const uuid = crypto.randomUUID();
        const output = document.getElementById('uuid-output');
        output.className = 'output success';
        output.textContent = uuid;
        copyToClipboard(uuid);
    };
    
    window.generateMultiple = () => {
        const output = document.getElementById('uuid-output');
        output.className = 'output success';
        const uuids = Array.from({ length: 5 }, () => crypto.randomUUID());
        output.textContent = uuids.join('\n');
    };
}

// Bash Templates
function initBashTemplates(container) {
    const templates = [
        {
            title: 'Find and Delete Files',
            code: 'find . -name "*.log" -type f -delete'
        },
        {
            title: 'Count Lines in Files',
            code: 'find . -name "*.txt" -exec wc -l {} + | tail -1'
        },
        {
            title: 'Replace Text in Files',
            code: 'find . -type f -name "*.txt" -exec sed -i \'s/old/new/g\' {} +'
        },
        {
            title: 'Archive Files Older Than 30 Days',
            code: 'find /path/to/files -type f -mtime +30 -exec tar -czf archive.tar.gz {} +'
        },
        {
            title: 'Kill Process by Name',
            code: 'pkill -f "process_name"'
        },
        {
            title: 'Monitor File Changes',
            code: 'watch -n 1 "ls -lah /path/to/directory"'
        },
        {
            title: 'Extract All Archives',
            code: 'for file in *.zip; do unzip "$file"; done'
        },
        {
            title: 'Find Largest Files',
            code: 'find . -type f -exec ls -lh {} + | sort -k5 -hr | head -10'
        }
    ];
    
    let html = '<div class="tool-section">';
    templates.forEach(template => {
        html += `
            <div class="template-item">
                <h3>${template.title}</h3>
                <code>${escapeHtml(template.code)}</code>
                <button class="copy-btn" onclick="copyToClipboard('${escapeJs(template.code)}')">Copy</button>
            </div>
        `;
    });
    html += '</div>';
    container.innerHTML = html;
}

// SQL Formatter
function initSqlFormatter(container) {
    container.innerHTML = `
        <div class="tool-section">
            <label for="sql-input">SQL Query:</label>
            <textarea id="sql-input" placeholder="SELECT * FROM users WHERE id=1"></textarea>
            <button onclick="formatSql()" style="margin-top: 0.5rem;">Format SQL</button>
            <div id="sql-output" class="output" style="margin-top: 1rem; display:none;"></div>
        </div>
    `;
    
    window.formatSql = () => {
        const input = document.getElementById('sql-input').value;
        const output = document.getElementById('sql-output');
        
        if (!input.trim()) {
            output.style.display = 'none';
            return;
        }
        
        output.style.display = 'block';
        output.className = 'output success';
        output.textContent = formatSqlQuery(input);
    };
}

function formatSqlQuery(sql) {
    const keywords = ['SELECT', 'FROM', 'WHERE', 'JOIN', 'INNER', 'LEFT', 'RIGHT', 'ON', 
                      'GROUP BY', 'ORDER BY', 'HAVING', 'INSERT', 'INTO', 'VALUES', 
                      'UPDATE', 'SET', 'DELETE', 'AND', 'OR', 'AS', 'IN', 'NOT', 'NULL'];
    
    let formatted = sql.trim();
    
    // Basic formatting
    keywords.forEach(keyword => {
        const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
        formatted = formatted.replace(regex, `\n${keyword}`);
    });
    
    // Clean up multiple newlines
    formatted = formatted.replace(/\n\s*\n/g, '\n');
    
    // Indent
    let indent = 0;
    const lines = formatted.split('\n');
    return lines.map(line => {
        const trimmed = line.trim();
        if (!trimmed) return '';
        
        if (trimmed.match(/^(FROM|WHERE|JOIN|GROUP BY|ORDER BY|HAVING)/i)) {
            indent = 1;
        }
        
        const indented = '  '.repeat(indent) + trimmed;
        
        if (trimmed.match(/^(SELECT|INSERT|UPDATE|DELETE)/i)) {
            indent = 0;
        }
        
        return indented;
    }).filter(line => line).join('\n');
}

// Diff Viewer
function initDiffViewer(container) {
    container.innerHTML = `
        <div class="tool-section">
            <label for="diff-old">Original Text:</label>
            <textarea id="diff-old" placeholder="Original content..."></textarea>
            <label for="diff-new" style="margin-top: 1rem;">New Text:</label>
            <textarea id="diff-new" placeholder="Modified content..."></textarea>
            <button onclick="showDiff()" style="margin-top: 0.5rem;">Show Diff</button>
            <div id="diff-output" class="output" style="margin-top: 1rem; display:none;"></div>
        </div>
    `;
    
    window.showDiff = () => {
        const oldText = document.getElementById('diff-old').value;
        const newText = document.getElementById('diff-new').value;
        const output = document.getElementById('diff-output');
        
        if (!oldText && !newText) {
            output.style.display = 'none';
            return;
        }
        
        output.style.display = 'block';
        output.className = 'output';
        output.innerHTML = generateDiff(oldText, newText);
    };
}

function generateDiff(oldText, newText) {
    const oldLines = oldText.split('\n');
    const newLines = newText.split('\n');
    const maxLen = Math.max(oldLines.length, newLines.length);
    let diff = '';
    
    for (let i = 0; i < maxLen; i++) {
        const oldLine = oldLines[i] || '';
        const newLine = newLines[i] || '';
        
        if (oldLine === newLine) {
            diff += `  ${oldLine}\n`;
        } else {
            if (oldLine) {
                diff += `- ${oldLine}\n`;
            }
            if (newLine) {
                diff += `+ ${newLine}\n`;
            }
        }
    }
    
    return diff.replace(/\n/g, '<br>');
}

// Mermaid Preview
function initMermaidPreview(container) {
    container.innerHTML = `
        <div class="tool-section">
            <label for="mermaid-input">Mermaid Diagram Code:</label>
            <textarea id="mermaid-input" placeholder='graph TD\n    A[Start] --> B{Decision}\n    B -->|Yes| C[Action 1]\n    B -->|No| D[Action 2]'></textarea>
            <button onclick="previewMermaid()" style="margin-top: 0.5rem;">Preview</button>
            <div id="mermaid-output" style="margin-top: 1rem; display:none;"></div>
        </div>
    `;
    
    // Load Mermaid from CDN if not already loaded
    if (!window.mermaid) {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.min.js';
        script.onload = () => {
            mermaid.initialize({ startOnLoad: false, theme: 'dark' });
        };
        document.head.appendChild(script);
    }
    
    window.previewMermaid = () => {
        const input = document.getElementById('mermaid-input').value;
        const output = document.getElementById('mermaid-output');
        
        if (!input.trim()) {
            output.style.display = 'none';
            return;
        }
        
        output.style.display = 'block';
        output.innerHTML = '<div class="mermaid">' + escapeHtml(input) + '</div>';
        
        if (window.mermaid) {
            mermaid.run();
        }
    };
}

// Utility functions
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        // Visual feedback could be added here
    });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function escapeJs(text) {
    return text.replace(/'/g, "\\'").replace(/\n/g, '\\n');
}

