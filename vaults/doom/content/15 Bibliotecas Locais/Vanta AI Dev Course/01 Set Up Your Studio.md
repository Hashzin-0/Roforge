# Module 1: Set Up Your Studio

**Done when:** the AI reads and writes your vault and names your Studio place.

1. Install Obsidian and create a vault.
2. Install Claude Code.
3. Studio (on a **test place**): Assistant → Manage MCP Servers → enable → connect Claude Code. Wait for the green dot.
4. Add your game folder and your vault folder to the Claude chat.
5. Run P01 → P02 → P03.

## Prompts

### P01 · Build the vault
```
GOAL     Turn my empty folder into a Roblox dev vault the AI can use.
INPUTS   Vault folder: [VAULT_PATH]
         About me (skills, hours per week, budget): [ABOUT_ME]
STEPS    1. Look at the folder first. Keep anything already there.
         2. Make folders: 00 Inbox, 01 Research, 02 Knowledge, 03 Projects,
            04 Workflows, 99 Templates.
         3. Write Home.md: what each folder is for, plus a line telling me
            to open the graph view (Ctrl/Cmd+G).
         4. Write About Me.md using only what I told you.
         5. Write AGENTS.md (or add to it): read related notes before work,
            label facts vs guesses, save real findings after work, use
            [[wikilinks]].
         6. Add three templates: Research Note, Decision, Bug Fix.
PROOF    List every file you created and read two of them back.
NEVER    Overwrite or delete existing files. Invent facts about me.
REPORT   Files made, and how I open the vault in Obsidian.
```

### P02 · Link the game to the vault
```
GOAL     Make every future chat in my game folder use the vault.
INPUTS   Game folder: [GAME_FOLDER]
         Vault folder: [VAULT_PATH]
         Game name: [GAME_NAME]
STEPS    1. Read any instruction files in both folders (AGENTS.md, CLAUDE.md).
         2. Add a short rule to the game's instruction file: where the vault
            is, read the related notes before big work, save decisions,
            fixes and test results after.
         3. Create Projects/[GAME_NAME]/Status.md in the vault: goal,
            current state, next step.
PROOF    Show the lines you added and the new Status note.
NEVER    Remove existing rules. Put code inside the vault.
REPORT   What future chats will now do automatically.
```

### P03 · Prove the connection
```
GOAL     Prove you can read the vault, write the vault and see Studio.
INPUTS   none
STEPS    1. Read Home.md and tell me one line from it.
         2. Write 00 Inbox/Connection Test.md with today's date, then read it back.
         3. Through Studio MCP, name the open place and count the children
            of Workspace.
PROOF    Three separate results: READ ok/failed, WRITE ok/failed, STUDIO ok/failed.
NEVER    Report a check as passed if you did not run it.
REPORT   The three results and the fix for any that failed.
```
