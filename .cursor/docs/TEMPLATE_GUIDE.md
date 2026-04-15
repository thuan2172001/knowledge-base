# Team Learning Repository - Template Guide

This document explains how to use and customize this template for your team's collaborative learning project.

## Overview

This is a clean, well-structured template designed for teams to:
- **Share study materials** - Organized learning content
- **Collaborate on slides** - Presentation materials and infographics
- **Centralize resources** - Assets, references, and supporting materials
- **Maintain consistency** - Standardized structure and naming conventions

## Repository Structure

```
project-root/
├── learning-materials/        # Main content hub
│   ├── articles/              # Research & study articles
│   ├── terms/                 # Terminology & glossary
│   └── definitions/           # Formal definitions
├── slides/                    # Presentation materials
│   ├── presentations/         # Slide decks
│   └── infographics/          # Visual materials
├── resources/                 # Supporting files
│   ├── assets/                # Images, PDFs, media
│   └── references/            # Links & bibliographies
├── references/                # Quick reference materials
├── .cursor/docs/              # Template documentation
├── .github/                   # GitHub workflows & templates
├── .obsidian/                 # Obsidian configuration
├── .markdownlint.yaml         # Markdown style guide
├── index.md                   # Repository index
├── README.md                  # Main documentation
└── LICENSE                    # License file
```

## Getting Started

### 1. Setup Your Team Repository

**Option A: Use as Template**
```bash
# On GitHub, click "Use this template"
# Then clone your new repository
git clone https://github.com/thuan2172001/your-repo.git
cd your-repo
```

**Option B: Clone and Clear History**
```bash
git clone https://github.com/original-repo/this-template.git your-repo
cd your-repo
rm -rf .git
git init
git add .
git commit -m "Initial commit: Team learning repository setup"
```

### 2. Customize for Your Team

Update these files:
- **README.md** - Change title and introduction for your use case
- **index.md** - Update navigation links if you modify folder structure
- **LICENSE** - Choose appropriate license (keep or modify)

### 3. Configure for Your Workflow

Create team guidelines in `.cursor/docs/`:
- Document any team-specific conventions
- Add coding standards if needed
- Create contribution workflows

## Content Organization Patterns

### Articles Structure

For comprehensive study materials:

```
learning-materials/articles/
├── topic-name/
│   ├── README.md              # Overview & table of contents
│   ├── 01_introduction.md     # First section
│   ├── 02_core_concepts.md    # Main content
│   ├── 03_advanced_topics.md  # Deep dive
│   └── attachments/
│       ├── diagram1.png
│       └── references.pdf
```

**README.md Template:**
```markdown
# Topic Name

**Author:** Name  
**Date:** YYYY-MM-DD  
**Level:** Beginner/Intermediate/Advanced  
**Status:** Drafting/Review/Complete  

## Overview
Brief description of topic...

## Table of Contents
1. Introduction
2. Core Concepts
3. Advanced Topics
4. References

## Resources
- [External link 1](url)
- [Related topic](../other-topic/README.md)
```

### Presentations Organization

```
slides/presentations/
├── 2026-04-team-workshop/
│   ├── presentation.pdf       # Main slides
│   ├── speaker_notes.md       # Presentation notes
│   ├── handout.md            # Audience handout
│   └── assets/               # Presentation assets
│       ├── logos/
│       └── screenshots/
```

### Resources Organization

Place supporting materials in `resources/`:

```
resources/
├── assets/
│   ├── diagrams/            # Shared diagrams
│   ├── images/              # Shared images
│   └── pdfs/                # Reference PDFs
└── references/
    ├── external_links.md    # External resources
    ├── bibliography.md      # Citations
    └── glossary_links.md    # Links to terms
```

## Naming Conventions

### File Names
- Use **snake_case**: `learning_objectives.md`, `core_concepts.md`
- Be descriptive: `01_introduction.md` (number for ordering)
- Avoid special characters except hyphens in content: `concept-vs-principle.md`

### Folder Names
- Use **dash-case**: `learning-materials/`, `core-concepts/`
- Keep them short but descriptive
- Group related content together

### GitHub Branch Names
- Feature: `feature/topic-name`
- Fix: `fix/issue-description`
- Docs: `docs/page-name`

Example: `feature/async-programming-guide`

## Adding Content

### Creating a New Article

1. **Create folder** in `learning-materials/articles/`:
   ```bash
   mkdir -p learning-materials/articles/your-topic-name
   ```

2. **Create main file** `learning-materials/articles/your-topic-name/README.md`:
   ```markdown
   # Your Topic Title
   
   **Author:** Your Name  
   **Date:** 2026-04-15  
   **Level:** Beginner  
   **Status:** Drafting  
   
   ## Overview
   
   Brief introduction...
   
   ## Key Points
   
   1. First point
   2. Second point
   
   ## Resources
   
   - [Link](url)
   ```

3. **Create supporting files** as needed (detailed sections, examples)

4. **Add media** to `attachments/` subfolder

5. **Commit and push**:
   ```bash
   git checkout -b feature/your-topic-name
   git add .
   git commit -m "Add article: Your Topic Title"
   git push origin feature/your-topic-name
   ```

### Creating Slides

1. **Create presentation** in `slides/presentations/`:
   ```bash
   mkdir -p slides/presentations/2026-04-event-name
   ```

2. **Create slides** using your preferred tool (PowerPoint, Google Slides, etc.)

3. **Export to PDF** for version control

4. **Create speaker_notes.md** with:
   - Talking points
   - Time allocations
   - Transition notes

5. **Add to repository** and commit

## Markdown Standards

All markdown files should follow these standards (enforced by markdownlint):

- **Headers**: Use `#` for H1, `##` for H2, etc. (one H1 per file)
- **Lists**: Use consistent formatting (either `-` or `*` consistently)
- **Code blocks**: Specify language: ` ```python ` or ` ```markdown `
- **Links**: Use descriptive text: `[Google](https://google.com)`
- **Line length**: Keep lines reasonable for readability (80-120 chars)

### Run Markdown Linter

```bash
# Install (one-time)
npm install -g markdownlint-cli

# Check files
markdownlint '**/*.md'

# Auto-fix issues
markdownlint '**/*.md' --fix

# Setup pre-commit hook
cp pre-commit .git/hooks/
chmod +x .git/hooks/pre-commit
```

## Collaboration Workflow

### For Team Members

1. **Create a branch** for your work:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make changes** following guidelines

3. **Test locally** with markdownlint:
   ```bash
   markdownlint '**/*.md' --fix
   ```

4. **Commit with clear messages**:
   ```bash
   git commit -m "Add: Topic title and description"
   ```

5. **Push and create PR**:
   ```bash
   git push origin feature/your-feature-name
   # Then create PR on GitHub
   ```

### For Code Reviewers

Review PRs using this checklist:
- [ ] Content is accurate and complete
- [ ] Follows naming conventions
- [ ] Markdown linting passes
- [ ] Images/media are in correct folders
- [ ] Links are working (relative or absolute)
- [ ] No duplicate content
- [ ] Well-organized and easy to follow

## Using Obsidian

This template includes Obsidian configuration for enhanced markdown viewing:

1. **Install Obsidian** from https://obsidian.md
2. **Open folder as vault**: File → Open Folder as Vault → Select repository
3. **Benefits**:
   - Dataview queries for dynamic content
   - Backlinks for discovering connections
   - Local graph for content relationships
   - Syntax highlighting and preview

### Obsidian Plugins (Pre-configured)

- **Dataview** - Query and display content dynamically
- **Backlinks** - Show content connections
- **Graph View** - Visualize knowledge network

## Advanced: Customization

### Custom Front Matter

Add metadata to markdown files for filtering:

```markdown
---
title: Article Title
author: Author Name
date: 2026-04-15
level: Intermediate
tags: [tag1, tag2]
status: complete
---

# Article Title

Content...
```

### Dataview Queries

In `index.md` or any file, use dataview to list content:

```markdown
# All Articles

​```dataview
table author, date, level
from "learning-materials/articles"
sort date desc
​```
```

### GitHub Pages

To publish automatically:

1. Create `.github/workflows/publish.yml`
2. Use action like `actions/deploy-pages`
3. Enable GitHub Pages in repository settings

## Troubleshooting

### Markdown Linting Fails

**Issue**: Build fails due to markdown formatting
**Solution**:
```bash
markdownlint '**/*.md' --fix
git add .
git commit -m "Fix: Markdown formatting"
```

### Broken Links

**Issue**: Internal links not working
**Solution**:
- Use relative paths: `../folder/file.md`
- Check exact file names (case-sensitive)
- Verify file exists before committing

### File Organization Issues

**Issue**: Unsure where to place content
**Solution**:
- Articles → `learning-materials/articles/`
- Slides → `slides/presentations/`
- Supporting files → `resources/assets/`
- Quick refs → `references/`

## Tips & Best Practices

### Content Quality

- ✅ Keep articles focused and well-structured
- ✅ Include examples and diagrams where helpful
- ✅ Add external references for deeper learning
- ✅ Update status regularly (Drafting → Review → Complete)
- ❌ Don't mix unrelated topics in one file

### Collaboration

- ✅ Review others' work constructively
- ✅ Leave detailed PR comments
- ✅ Ask questions in discussions
- ✅ Acknowledge contributors in metadata
- ❌ Don't commit directly to main branch

### Repository Health

- ✅ Archive completed/outdated content
- ✅ Update README when structure changes
- ✅ Review and merge PRs promptly
- ✅ Keep dependencies updated
- ❌ Don't accumulate duplicate content

## Examples

### Example Article Structure

```
learning-materials/articles/async-programming/
├── README.md               # Overview
├── 01_concepts.md          # Callbacks, Promises, async/await
├── 02_best_practices.md    # Error handling, patterns
├── 03_examples.md          # Code samples
└── attachments/
    ├── async-flow.png
    └── references.pdf
```

### Example Slide Organization

```
slides/presentations/2026-04-workshop/
├── presentation.pdf        # Main slides
├── speaker_notes.md       # Notes for presenter
├── handout.md             # For audience
└── assets/
    ├── team-logo.png
    └── diagram.png
```

## Next Steps

1. **Customize** the template for your team's needs
2. **Create guidelines** in `.cursor/docs/` for specific workflows
3. **Invite team members** to contribute
4. **Start adding content** following the structure
5. **Review and refine** processes based on feedback

## Questions?

- Check the main README.md for quick reference
- Review example files in each folder
- Discuss in team meetings or issues
- Create internal documentation as needed

Happy collaborating! 🚀
