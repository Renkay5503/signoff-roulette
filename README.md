# Sign-off Roulette

This is a personal add-in for new Outlook. Every time you start a new email, reply or forward, it puts a random sign-off line above your normal Feldman Ruel signature. From Dec 1 to Dec 26 it uses holiday lines, from Dec 27 to Jan 2 it uses New Year lines, and the rest of the year it uses plain ones. About 4 in 10 of the seasonal picks are whimsical.

Your signature isn't stored in this repo. It's saved inside your own mailbox, so the repo can be public without exposing anything.

## Files

| File | What it is | Edit it? |
|---|---|---|
| signoffs.js | The sign-off lists, season dates and whimsy mix | Yes |
| manifest.xml | Tells Outlook where the add-in lives | Once, to add your username |
| taskpane.html | The panel for pasting your signature and rerolling | No |
| commands.html, launchevent.js, picker.js | The automatic part | No |
| classic-runtime.js | Only used by classic Outlook | No |
| assets/ | Icons | No |

## Setup (about 15 minutes, one time)

### 1. Put the files on GitHub Pages
1. On GitHub, create a new public repository named exactly `signoff-roulette`. GitHub Pages needs a public repo on a free account.
2. Click "uploading an existing file" and drag in everything from this folder, including the `assets` folder. Commit.
3. Go to the repo's Settings, then Pages. Under "Build and deployment", set Source to "Deploy from a branch", Branch to `main`, and the folder to `/ (root)`. Save.
4. Wait about a minute, then open `https://YOUR-GITHUB-USERNAME.github.io/signoff-roulette/taskpane.html` in a browser. If a page titled "Sign-off Roulette" loads (it will look half-empty outside Outlook, which is fine), hosting works.

### 2. Point the manifest at your site
1. Open `manifest.xml` in Notepad.
2. Press Ctrl+H, find `YOUR-GITHUB-USERNAME`, replace it with your GitHub username, click Replace All, and save.

### 3. Install it in Outlook
1. In a browser, go to https://aka.ms/olksideload. Outlook on the web opens, and after a few seconds the "Add-Ins for Outlook" window appears.
2. Click My add-ins. At the bottom, under Custom Addins, click Add a custom add-in, then Add from File.
3. Choose your edited `manifest.xml` and accept the prompts.
4. Restart new Outlook.

If there's no Custom Addins section, TSG has turned off personal add-ins for your account, and they would need to allow it.

### 4. Paste your signature (one time)
1. Start a new email. On the toolbar, open Apps (or the add-ins menu) and click Sign-off Roulette.
2. Go to https://feldmanruel.com/email-signatures/, click "Copy Nigel's Signature", click in the "New emails" box, and press Ctrl+V.
3. Go to https://feldmanruel.com/email-signatures-alt/, copy your reply version, and paste it into the "Replies and forwards" box.
4. Click Save signatures.

From then on it runs on its own. Keep your normal Outlook signature set up. If the add-in ever can't load, for example when you're offline, Outlook falls back to your normal signature.

## Day to day
- If you don't like the pick, open the Sign-off Roulette panel and click Reroll sign-off. You can also just edit the line by hand.
- To change the lines, edit `signoffs.js` on GitHub using the pencil icon, then commit. Changes show up within a few minutes, and sometimes you need to restart Outlook.
- If your title or phone number changes, copy the new signature from the website and paste it again in the panel.
- To turn it off, go back to aka.ms/olksideload, then My add-ins, then the add-in's "..." menu, and choose Remove.

## Notes
- It also works in Outlook on the web, since it's the same add-in.
- Classic Outlook would use `classic-runtime.js`, which is a frozen copy of the lists. If you ever switch back to classic and edit the lists, ask Claude to regenerate that file.
