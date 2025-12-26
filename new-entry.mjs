#!/usr/bin/env zx

import { question } from 'zx'

async function newSong() {
    console.log('Creating a new song entry...\n')
    
    const artist = await question('Artist: ')
    const songName = await question('Song name: ')
    const language = await question('Language (default: EN): ') || 'EN'
    
    // Generate ID: timestamp-based for uniqueness
    const id = Date.now()
    
    // Create kebab-case title from song name
    const titleSlug = songName
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-')
    
    const folderName = `${id}-${titleSlug}`
    const songDir = `songs/${folderName}`
    
    console.log(`\nGenerating ID: ${id}`)
    console.log(`Creating folder: ${folderName}`)
    
    // Create directory
    await $`mkdir -p ${songDir}`
    
    // Create metadata.md
    const metadata = `# Metadata

**Title**: ${songName}
**Artist**: ${artist}
**Album**: 
**Year**: 
**Language**: ${language}

## Notes

`
    await fs.writeFile(`${songDir}/metadata.md`, metadata)
    
    // Create empty lyrics.md
    await fs.writeFile(`${songDir}/lyrics.md`, '')
    
    console.log(`\n✓ Created song folder at: ${songDir}`)
    console.log(`✓ Created: ${songDir}/metadata.md`)
    console.log(`✓ Created: ${songDir}/lyrics.md (ready for pasting lyrics)`)
    
    // Ask if user wants to open the lyrics file
    const openFile = await question('\nOpen lyrics.md in editor? (y/n): ')
    if (openFile.toLowerCase() === 'y') {
        await $`code ${songDir}/lyrics.md`
    }
}

// Run the function
await newSong()
