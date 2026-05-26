const fs = require("fs");

class SlideParser {
  constructor(options = {}) {
    this.theme = options.theme || "dark";
    this.transition = options.transition || "fade";
  }

  parse(markdown) {
    const slides = markdown.split(/^---$/m).map((content, i) => ({
      id: i + 1,
      content: content.trim(),
      notes: this.extractNotes(content),
    }));
    return slides;
  }

  extractNotes(content) {
    const match = content.match(/<!--\s*notes:(.+?)-->/s);
    return match ? match[1].trim() : "";
  }

  toHTML(slides) {
    return slides.map(s => 
      `<section class="slide" id="slide-${s.id}">\n${this.renderMarkdown(s.content)}\n</section>`
    ).join("\n");
  }

  renderMarkdown(text) {
    return text
      .replace(/^# (.+)$/gm, "<h1>$1</h1>")
      .replace(/^## (.+)$/gm, "<h2>$1</h2>")
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/`(.+?)`/g, "<code>$1</code>");
  }
}

module.exports = { SlideParser };
