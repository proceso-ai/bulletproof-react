# Your first hour

From a new computer to a shared prototype. Keep the [cheat sheet](cheat-sheet.md) open beside you.

## Before you start (once, about 20 minutes)

1. **Ask your engineer for:** an invitation to the proceso-ai/bulletproof-react repository on GitHub (accept it from the email), and a Claude plan that includes Claude Code.
2. **Install the Claude app** from [claude.ai/download](https://claude.ai/download), open it from Applications and sign in.
3. **Download setup:** on GitHub open the proceso-ai/bulletproof-react repository, then `scripts`, `protolane`, `setup.sh`, and click **Download raw file**. It lands in Downloads.
4. **Run it in Terminal:** press Cmd+Space, type Terminal, press Return. Type `sh` and a space, drag `setup.sh` from Downloads into the window, press Return.
5. **Do each `todo` it lists**, then run it again (press the Up arrow, then Return). It installs what it can, signs you in to GitHub, copies the app into a folder called bulletproof-react in your home folder, and opens the app when everything is ready.
6. **Open the app in Claude:** in the Claude app click **Code**, pick **Local**, then **Open folder…** and choose the bulletproof-react folder. Leave **Worktree** off. Install the kit once: type `/plugin install protolane --marketplace proceso-ai/protolane` (or ask your engineer), then say "set me up": it should say nothing needed changing.

## 1. Brief

Say "here are my notes for <feature>" and paste them, attach the file, or give a link to the page. Claude asks at most three questions and saves the feature's brief, which every later step reads.

## 2. Start

Say "start <feature>". Claude makes your own copy of the app for this feature and opens the preview. The badge in the corner shows the feature name and how many things are faked.

## 3. Three instructions

Say what you want, one instruction at a time, and look at the preview after each:

1. "<Feature> needs its own page, like every other list in the app."
2. Correct something you see, for example "that tag should be amber, not red". Say yes when Claude asks "Save this as a rule?"
3. "Show me three ways to open one." Switch between them in the preview, then say "keep option B" (or whichever you like).

## 4. Checkpoint

Say "save a checkpoint called v1". Claude saves this version with screenshots. "Show my history" lists every checkpoint; "go back to v1" brings one back without losing later work.

## 5. Share

Say "share it". Claude sends your work and gives you a preview link and a three-line summary to paste into chat. If the link asks for a login, Claude says so.

## Claude app or Terminal

**Use the Claude app's Code tab**: its Browser pane shows the running app beside the chat (`.claude/launch.json` points it at the server start runs), Claude checks its own changes there, and the sidebar picks a session back up.

**Only in a terminal**: the first setup run (the app cannot copy a folder from GitHub), installing Homebrew and signing in to GitHub (both wait for you to type), and scripted runs (`claude -p`).

Keep **Worktree** off: a worktree is a separate copy of the folder and does not get the settings file.
