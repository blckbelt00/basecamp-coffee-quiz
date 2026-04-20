# Coffee Personality Quiz — Requirements

## Overview
A "What's Your Coffee Personality?" quiz for Basecamp Coffee's loyalty program. Customers answer fun questions and discover their coffee personality + drink recommendation.

---

## Personality → Coffee Pairings (4 total)

| Personality | Coffee | Tagline |
|-------------|--------|---------|
| Bold Adventurer | Double Espresso | "You live for intensity" |
| Zen Minimalist | Black Coffee, Single Origin | "Simple. Clean. Perfect." |
| Night Owl | Red Eye (coffee + espresso shot) | "Sleep is optional" |
| Indulgent Treat | Mocha with Whip | "Coffee is dessert" |

---

## Result Display Style
**Option B: Show all percentages**
Show the full breakdown — e.g., "You're 50% Bold Adventurer, 30% Zen Minimalist, 20% Night Owl" — with all coffee recommendations displayed.

---

## Visual Style
**Style 1: Playful & Colorful**
- Bright gradient background (coral/yellow/teal)
- White card with large rounded corners (32px)
- Bold, rounded font (Nunito)
- Colorful accent elements
- Rounded option buttons with hover effect
- Progress dots at top
- Emoji-forward throughout

---

## Images
Downloaded to `public/` folder:
- `espresso.jpg` — Bold Adventurer
- `pour-over.jpg` — Zen Minimalist
- `night-coffee.jpg` — Night Owl
- `mocha.jpg` — Indulgent Treat

---

## Icons
**Yes** — include emoji icons next to each answer option.

---

## Quiz Questions (6 total)

### Q1: It's Friday night. What are you doing?
- 🎸 Out at a concert or event — the louder, the better → **Bold Adventurer**
- 📚 Home alone with a book and zero regrets → **Zen Minimalist**
- 🌙 Still working. Sleep is for the weekend → **Night Owl**
- 🍫 Hosting friends with way too much dessert → **Indulgent Treat**

### Q2: Pick a Harry Potter house:
- ⚡ Gryffindor — brave and bold → **Bold Adventurer**
- 🦡 Hufflepuff — loyal and steady → **Zen Minimalist**
- 🐍 Slytherin — up late plotting world domination → **Night Owl**
- 🦅 Ravenclaw — clever and a little extra → **Indulgent Treat**

### Q3: Your ideal weekend morning looks like:
- 🏃 Early run before anyone else is awake → **Bold Adventurer**
- 🧘 Slow, quiet, no plans → **Zen Minimalist**
- 😴 What morning? You woke up at noon → **Night Owl**
- 🥐 Brunch with all the pastries → **Indulgent Treat**

### Q4: Pick a vacation:
- 🧗 Hiking a challenging mountain trail → **Bold Adventurer**
- 🏯 A quiet temple stay in Japan → **Zen Minimalist**
- 🌆 A city that never sleeps — NYC or Tokyo → **Night Owl**
- 🛳️ A luxury cruise with unlimited dessert → **Indulgent Treat**

### Q5: Your phone screen time is mostly:
- 📰 News and podcasts → **Bold Adventurer**
- 🎵 One playlist, on repeat → **Zen Minimalist**
- 🐦 Doom-scrolling at 2am → **Night Owl**
- 📸 Instagram food photos → **Indulgent Treat**

### Q6: Choose a superpower:
- ⚡ Super speed — always first → **Bold Adventurer**
- 🧠 Mind reading — total clarity → **Zen Minimalist**
- 👁️ Never need sleep → **Night Owl**
- ✨ Everything you touch turns delicious → **Indulgent Treat**

---

## Answer Mapping Logic
Each answer maps to one personality. At the end, tally all selections and display percentage breakdown for all 4 personalities with their coffee recommendations and images.
