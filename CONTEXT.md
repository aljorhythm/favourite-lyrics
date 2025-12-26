# Favourite Lyrics - Context & Instructions

## Philosophy

This is a **static content repository** for storing song lyrics and related materials:
- Lyrics are immutable - they don't change
- All content stored as static files (markdown, text)
- Version control friendly (git-trackable)
- Portable and future-proof
- Can serve as a data source for a simple web app for mobile access
- Focus on organization and easy access

## Domain Model

### Song
- A **song** is an abstract concept representing a musical work
- Each song has a **unique ID**
- A song can have **multiple versions** (e.g., studio version, live version, acoustic version, remix, cover by different artists)
- Each version may have **different lyrics**

### Versions
- Different recordings or performances of the same song
- May include variations in lyrics, arrangement, or interpretation
- Examples:
  - Original studio recording
  - Live performances
  - Acoustic versions
  - Remixes
  - Cover versions by other artists

## File Organization

Each song gets its own folder with a flat structure:

```
songs/
  {id}-{title}/
    metadata.md              # Song metadata (title, artist, year, etc.)
    lyrics.md                # Original lyrics
    lyrics-{version}.md      # Alternative version lyrics
    translation-{lang}.md    # Translations (e.g., translation-cn.md)
    transliteration-{script}.md  # Transliterations
    explanation.md           # Song explanation/analysis
```

### Folder Naming
- Format: `{id}-{title}` (kebab-case)
- ID can be a number or short identifier
- Example: `001-all-too-well` or `taylor-swift-all-too-well`

### File Naming Conventions
- **metadata.md**: Song information (title, artist, album, year, etc.)
- **lyrics.md**: Primary/original lyrics
- **lyrics-{version}.md**: Version-specific lyrics (e.g., `lyrics-live.md`, `lyrics-acoustic.md`)
- **translation-{lang}.md**: Translations using language codes (e.g., `translation-cn.md`, `translation-ja.md`)
- **transliteration-{script}.md**: Transliterations (e.g., `transliteration-pinyin.md`)
- **explanation.md**: Context, meaning, analysis

## Future Web App

The static file structure can easily be consumed by a simple web app:
- Files can be served directly or parsed into JSON
- Folder structure provides natural routing (e.g., `/songs/{id}-{title}`)
- Markdown files can be rendered dynamically
- No database needed - files are the database
- Static site generation or simple server-side rendering
