# Brainy Elephant — Games development (internal, pre-v1.0)

This branch is for development **only**. Do not promote it or offer APK downloads until each game reaches v1.0 and has been tested.

## Portfolio

| Game | Current work |
|---|---|
| Brainy Sudoku | Existing Godot source supplied by the user. Development work includes creating missing main.tscn and changing the generator to check for exactly one solution. Godot engine testing, Android integration and source upload remain outstanding. |
| Brainy Word Search | Playable offline HTML/JS prototype; British-themed random word grids. |
| Brainy Minesweeper | Playable offline HTML/JS prototype; adjustable board sizes; first move safe; flag mode. |
| Brainy Memory Match | Playable offline HTML/JS prototype; shuffled card pairs and saved best. |
| Brainy Block Puzzle | Playable offline HTML/JS prototype; ten-by-ten block placement and row/column clearing, saved best. |
| Brainy Snake | Playable offline HTML/JS prototype; arrows/swipes, speed increases and saved best. |

All five HTML prototypes must be checked on actual Android devices. They currently have **no ad SDK**. Do not describe them as v1.0 production-ready.

## Production requirements

- Each future Android app gets a unique and permanent package ID.
- Release numbering: v1.0, v1.1, ... v1.9, v2.0, v2.1 etc. Each release increases Android versionCode independently.
- Use existing brainyelephant.jks with alias brainyelephant for releases. Never check in keys or passwords.
- Implement privacy/data safety/consent appropriately before enabling ads.
- Original graphics, responsive touch controls, accessible gameplay and no disruptive full-screen ads during an active round.
- App-specific QA, privacy policy, offline behavior and Play Console readiness checks before v1.0.
