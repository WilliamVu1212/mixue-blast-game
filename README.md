# 🧊 Mixue Blast - Match-3 Game

> A Match-3 puzzle game featuring Mixue's Snow King character, built with Phaser 3.

![Mixue Blast](assets/images/ui/logo_mixue.png)

## 🎮 Game Features

- **Classic Match-3 Gameplay**: Swap adjacent tiles to match 3 or more
- **5 Unique Characters**: Different Mixue Snow King expressions
- **Power-ups**: Ice Cream Cone (Line Blast) & Bubble Tea (Area Bomb)
- **Combo System**: Chain reactions multiply your score
- **Mobile-First**: Responsive design for all devices

## 🚀 Quick Start

### Option 1: Open directly
Simply double-click `index.html` to play!

### Option 2: Local Server (Recommended)
```bash
# Using Python
python -m http.server 8080

# Using Node.js
npx serve .

# Using VS Code
# Install "Live Server" extension and click "Go Live"
```

Then open `http://localhost:8080` in your browser.

## 📁 Project Structure

```
Mixue-Match-3/
├── index.html              # Game entry point
├── project_spec.md         # Full specification
├── README.md               # This file
├── assets/
│   ├── images/
│   │   ├── tiles/          # Character icons
│   │   ├── ui/             # UI elements
│   │   └── effects/        # VFX spritesheets
│   └── audio/              # Sound files
├── src/
│   ├── main.js             # Game initialization
│   ├── config.js           # Configuration
│   ├── scenes/             # Phaser scenes
│   ├── objects/            # Game objects
│   └── utils/              # Utilities
└── styles/
    └── game.css            # Additional styles
```

## 🛠 Tech Stack

- **Game Framework**: [Phaser 3.70.0](https://phaser.io/)
- **Language**: JavaScript (ES6+)
- **Platform**: Web Browser (Mobile & Desktop)

## 🎯 How to Play

1. **Swap** two adjacent tiles by clicking/tapping them
2. **Match** 3 or more same tiles in a row/column
3. **Create Power-ups** by matching 4+ tiles
4. **Reach target score** before running out of moves!

## 📝 Development

See `project_spec.md` for detailed specifications including:
- Complete game rules
- Asset requirements
- Code architecture
- Development timeline

## 📄 License

This project is for educational/demonstration purposes.
Mixue brand assets are property of Mixue Ice Cream & Tea.

---

Made with ❄️ by the Mixue Blast Team
