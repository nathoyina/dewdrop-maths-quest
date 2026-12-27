# Dewdrop Island · Maths Quest

A browser game for practising selected topics from Singapore’s 2021 primary mathematics syllabus, including Foundation maths. Explore five islands, challenge 30 pets and earn coins for outfits and treats.

## Play

Open `public/index.html` in a browser. The game has no build step, runtime services or API keys. For a consistent save location, use the same browser and web address each time.

1. Select **Choose level and topic**. Choose a pet in the journal.
2. Walk up to it using the arrow keys, WASD, the direction pad or **Walk to**.
3. Select **Battle** and type your answers. **Hint** gives a clue without reducing the score.
4. Collect all six pets to unlock the next island. The pet shop accepts coins earned in maths battles.

For a class match, share the seven-digit code to generate the same five questions on each device. Start together and compare scores at the end. The scoreboard is local to each browser.

## Deploy

Import the repository root in Vercel. The static files are in `public/` and the output directory is specified in `vercel.json`. There is no install or build step.

Progress, purchases and player profiles are stored in browser local storage. A new domain starts with its own save data. The game does not send student answers or names to a server.
