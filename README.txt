justinwright.ca — static site for GitHub Pages
===============================================

1. AUDIO (once, while Squarespace is still active)
   Open the "audio" folder and double-click download-audio.command
   (if macOS blocks it: right-click > Open). It downloads 23 audio clips.

2. GITHUB
   - Create a free account at github.com, then a new PUBLIC repository (e.g. "website").
   - On the empty repo page click "uploading an existing file". Drag in everything in this
     folder EXCEPT the audio folder; commit. Then "Add file > Upload files" again and drag in
     the audio folder (with the downloaded mp3s); commit.
   - Settings > Pages: Source = "Deploy from a branch", Branch = main, folder = / (root). Save.
   - Same page, Custom domain: www.justinwright.ca. Save.

3. DNS at Web Hosting Canada (website records only)
   - A records for justinwright.ca (@), replacing the Squarespace ones:
       185.199.108.153  185.199.109.153  185.199.110.153  185.199.111.153
   - CNAME for www  ->  <your-github-username>.github.io
   - Do NOT touch MX or TXT records (Google Workspace email).

4. Back in Settings > Pages, once the domain check passes, tick "Enforce HTTPS".

Editing later: open any .html file on github.com, click the pencil, edit, commit. Live in about a minute.
