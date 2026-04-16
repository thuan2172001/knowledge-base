# Knowledge Base

A content-driven knowledge platform. **Write markdown → Auto-publish.**

## Quick Start

```bash
# Setup
npm install
npm start
# Visit http://localhost:3000

# Create topic
mkdir -p src/documentation/my-topic

# Create topic overview (00-index.md)
cat > src/documentation/my-topic/00-index.md << 'EOF'
---
title: My Topic
---

# My Topic

Topic overview...

## Contents

1. [Introduction](./01-introduction.md)
EOF

# Add first article (01-introduction.md)
cat > src/documentation/my-topic/01-introduction.md << 'EOF'
---
title: Introduction
---

# Introduction

Content...
EOF

# Publish
git add src/documentation/
git commit -m "Add: My Topic"
git push origin feature/branch
# Create PR → Merge → Auto-deploy ✅
```

## Architecture

### Content
- **src/documentation/** - Only place for markdown files (formerly docs/content/)
- Organized by topics (folders)
- **index.md** - Master summary (NOT numbered)
- Topic files use numbering: 00-index.md (overview), 01-..., 02-..., etc.
- Auto-discovered by Docusaurus
- Auto-sorted by numbering

### Configuration (Root)
- **docusaurus.config.js** - Site config
- **sidebars.js** - Auto-discovers topics
- **package.json** - Dependencies
- **src/css/** - Styling

### Documentation Output (Root)
- **docs/plans/** - Project plans (Cursor output)
- **docs/notes/** - Session notes (Cursor output)
- **docs/investigations/** - Bug investigations (Cursor output)
- **docs/guides/** - Guides (Cursor output)

## File Structure

```
knowledge-base/
├── src/documentation/                         # Content ONLY
│   ├── index.md                               # Master summary (NOT numbered)
│   ├── zero-knowledge-proofs/
│   │   ├── 00-index.md                        # Topic overview
│   │   ├── 01-getting-started.md              # Article 1
│   │   ├── 02-fundamentals.md                 # Article 2
│   │   ├── 03-snarks-vs-starks.md             # Article 3
│   │   ├── snarks/
│   │   │   ├── 00-index.md                    # Subtopic overview
│   │   │   ├── 01-groth16.md                  # Subtopic article 1
│   │   │   └── 02-plonk.md                    # Subtopic article 2
│   │   └── starks/
│   │       ├── 00-index.md                    # Subtopic overview
│   │       └── 01-cairo.md                    # Subtopic article 1
│   └── [other-topics]/
│
├── Configuration (Root)
│   ├── docusaurus.config.js
│   ├── sidebars.js
│   ├── package.json
│   ├── src/css/
│   └── vercel.json
│
├── Documentation Output (Root) - For Cursor
│   ├── docs/
│   │   ├── plans/                             # Project plans
│   │   ├── notes/                             # Session notes
│   │   ├── investigations/                    # Bug investigations
│   │   └── guides/                            # Guides
│   ├── README.md
│   └── .github/workflows/                     # CI/CD
```

## Naming Convention

### Master Index (Root of Content)
- `index.md` - Summary of all topics
- **NOT** numbered
- Entry point to explore topics

### Topic Files
- `00-index.md` - Topic overview (always first)
- `01-...md` - First article
- `02-...md` - Second article
- `03-...md` - Third article
- **All** numbered for auto-sorting

**Benefits:**
- Master index not cluttered with numbering
- Topics auto-sorted in sidebar
- Clear reading order (00 → 01 → 02...)
- Easy to reorder (just renumber)
- Works flat or nested

## How to Add Content

### Create New Topic

```bash
mkdir -p src/documentation/cloud-computing

cat > src/documentation/cloud-computing/00-index.md << 'EOF'
---
title: Cloud Computing
---

# Cloud Computing

Overview of cloud services...

## Contents

1. [Introduction](./01-introduction.md)
2. [AWS](./02-aws.md)
3. [Architecture](./03-architecture.md)
EOF
```

### Add Numbered Articles

```bash
# Article 1
cat > src/documentation/cloud-computing/01-introduction.md << 'EOF'
---
title: Introduction
---

# Introduction

Content...
EOF

# Article 2
cat > src/documentation/cloud-computing/02-aws.md << 'EOF'
---
title: AWS Services
---

# AWS Services

Amazon Web Services overview...
EOF

# Article 3
cat > src/documentation/cloud-computing/03-architecture.md << 'EOF'
---
title: Architecture
---

# Architecture

Architecture patterns...
EOF
```

### With Subtopics

```bash
mkdir -p src/documentation/cloud-computing/services

cat > src/documentation/cloud-computing/services/00-index.md << 'EOF'
---
title: Cloud Services
---

# Cloud Services

Overview...
EOF

cat > src/documentation/cloud-computing/services/01-compute.md << 'EOF'
---
title: Compute Services
---

# Compute Services

EC2, Lambda, etc...
EOF

cat > src/documentation/cloud-computing/services/02-storage.md << 'EOF'
---
title: Storage Services
---

# Storage Services

S3, EBS, etc...
EOF
```

## Templates

### Topic Overview (00-index.md)

```markdown
---
title: Your Topic Name
---

# Your Topic Name

Brief description...

## Contents

1. [Article 1](./01-article1.md)
2. [Article 2](./02-article2.md)
3. [Subtopic](./subtopic/00-index.md)

## Learning Path

Start with article 1, then...
```

### Article (01-..., 02-..., etc.)

```markdown
---
title: Article Title
---

# Article Title

Your content...

## Section 1

Details...

## Section 2

More details...
```

### Subtopic Overview (subtopic/00-index.md)

```markdown
---
title: Subtopic Name
---

# Subtopic Name

Subtopic description...

## Contents

1. [Item 1](./01-item1.md)
2. [Item 2](./02-item2.md)
```

## Auto-Discovery

**sidebars.js** automatically:
- Reads folder structure from `docs/content/`
- Sorts files by number (00-, 01-, 02-, etc.)
- Creates navigation menu
- No manual updates needed
- Any new file auto-appears

**Example:**
```
docs/content/
├── 00-index.md                         → "Index" (home)
├── zero-knowledge-proofs/
│   ├── 00-index.md                    → "Zero Knowledge Proofs"
│   ├── 01-getting-started.md          → "Getting Started"
│   ├── 02-fundamentals.md             → "Fundamentals"
│   ├── 03-snarks-vs-starks.md         → "SNARKs vs STARKs"
│   ├── snarks/
│   │   ├── 00-index.md               → "SNARKs"
│   │   ├── 01-groth16.md             → "Groth16"
│   │   └── 02-plonk.md               → "PLONK"
│   └── starks/
│       ├── 00-index.md               → "STARKs"
│       └── 01-cairo.md               → "Cairo"
```

Navigation menu automatically created!

## Publishing Workflow

1. **Write** - Create numbered `.md` files in `src/documentation/`
2. **Test** - Run `npm start` locally
3. **Commit** - `git add src/documentation/` + commit
4. **Push** - `git push origin feature/branch`
5. **PR** - Create PR on GitHub
6. **Merge** - Approve and merge to main
7. **Auto-Deploy** - GitHub Actions + Vercel (2-3 mins)
8. **Live** - Published at your domain ✅

## Commands

```bash
npm install         # First time setup
npm start          # Local development
npm run build      # Production build
npm run serve      # Serve production
npm run clear      # Clear cache
```

## Key Principles

1. **Content in `src/documentation/` only** - Nothing else
2. **Markdown with frontmatter** - Every file needs `title:`
3. **Number all files** - 00-index.md, 01-..., 02-..., etc.
4. **Flat structure** - Articles in topic folder (no subfolders needed)
5. **Auto-discovery** - New files auto-appear in menu
6. **Auto-sorted** - Numbering determines order
7. **Deploy on merge** - Automatic to Vercel

## Navigation

- **00-index.md** - Overview (always shown first)
- **01-..., 02-..., etc.** - Numbered content (auto-sorted)
- Folders = Topics/Subtopics
- Files inside = Articles

## Naming

- Folders: `dash-case` (e.g., `my-topic`)
- Files: `00-index.md`, `01-article-name.md`, `02-another.md`
- Use meaningful names after number: `01-introduction.md`
- Lowercase, dash-separated

## Markdown Reference

```markdown
# Main title
## Section
### Subsection

**bold** *italic* ~~strikethrough~~

- Bullet
- List

1. Numbered
2. List

[Link](./file.md)
[External](https://example.com)

| Column | Column |
|--------|--------|
| Cell   | Cell   |

​```python
code block
​```
```

## Troubleshooting

**npm start fails:**
```bash
npm install
npm start
```

**Content doesn't appear:**
- Check file in `src/documentation/`
- Check frontmatter: `---title: ...---`
- Check numbering (00, 01, 02, etc.)
- Restart npm start

**Sidebar wrong order:**
- Check numbering (01 comes before 02)
- Make sure no gaps (01, 02, 03 not 01, 03, 05)

**Subtopic not showing:**
- Verify folder exists
- Check `00-index.md` in subfolder
- Restart npm start

## Examples

View example topics:
- `src/documentation/zero-knowledge-proofs/` - Complete ZKP topic
- `src/documentation/zero-knowledge-proofs/snarks/` - Subtopic example
- `src/documentation/zero-knowledge-proofs/snarks/01-groth16.md` - Article example

## For Development

**Local development:**
```bash
npm start
# Edit src/documentation/ files
# Changes appear instantly at http://localhost:3000
```

**Production build:**
```bash
npm run build
npm run serve
# Test production version locally
```

## Deployment

GitHub Actions automatically:
1. Builds: `npm run build`
2. Deploys to Vercel
3. Updates your domain
4. Takes 2-3 minutes

No manual deployment needed!

## Tips

1. **Start simple** - Create 1 topic + 2-3 articles
2. **Use 00-index** - Always start with overview
3. **Number sequentially** - 01, 02, 03, not 1, 2, 3
4. **Test locally** - Always preview before PR
5. **Meaningful names** - `02-fundamentals.md` not `02-part2.md`
6. **Link between** - Help readers discover related content
7. **Commit often** - Small PRs easier to review

## Contributing

1. Write content in `src/documentation/` with numbering
2. Use `00-index.md` for overviews
3. Number articles: `01-...`, `02-...`, etc.
4. Test locally with `npm start`
5. Create PR with description
6. Get approval from team
7. Merge to main
8. Auto-deployed!

---

**Core Principle: Write numbered markdown → Everything else is automatic! 🚀**

For examples: See `docs/content/` folder
For help: Check existing topics/articles
