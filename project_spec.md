# 🧊 MIXUE BLAST - Project Specification
> **Match-3 Web Game | Phaser 3 Framework**  
> Version: 1.0 | Last Updated: 2026-01-15

---

## 📋 Table of Contents
1. [Tổng Quan Dự Án](#-tổng-quan-dự-án)
2. [Luật Chơi Chi Tiết](#-luật-chơi-chi-tiết)
3. [Asset Requirements](#-asset-requirements)
4. [Cấu Trúc Thư Mục](#-cấu-trúc-thư-mục)
5. [Tech Stack & Dependencies](#-tech-stack--dependencies)
6. [Agent Dispatch Commands](#-agent-dispatch-commands)
7. [Milestones & Timeline](#-milestones--timeline)

---

## 🎯 Tổng Quan Dự Án

### Concept
**Mixue Blast** là game xếp hình Match-3 với theme thương hiệu trà sữa Mixue (Snow King). Người chơi kết nối 3+ icon Mixue cùng loại để ghi điểm và kích hoạt power-ups đặc biệt.

### Target Platform
- **Primary**: Mobile Web Browser (Chrome, Safari)
- **Secondary**: Desktop Web Browser
- **Resolution**: Responsive (Portrait mode ưu tiên)
- **Minimum**: 375x667 (iPhone SE)
- **Recommended**: 414x896 (iPhone 11)

### Brand Colors
| Color | Hex Code | Usage |
|-------|----------|-------|
| Mixue Red | `#E60012` | Primary Background, Accent |
| Snow White | `#FFFFFF` | Text, Icons highlight |
| Ice Blue | `#00A0E9` | Secondary accent, Power-ups |
| Gold | `#FFD700` | Score, Combo effects |

---

## 🎮 Luật Chơi Chi Tiết

### Core Mechanics

#### 1. Bàn Cờ (Game Board)
- **Grid Size**: 8 cột × 8 hàng = 64 ô
- **Cell Size**: 60×60 pixels (responsive scaling)
- **Tile Types**: 5 loại icon Mixue + 2 Power-ups

#### 2. Matching Rules
| Match Type | Mô Tả | Điểm Cơ Bản |
|------------|-------|-------------|
| Match-3 | 3 icon giống nhau thẳng hàng | 100 điểm |
| Match-4 | 4 icon giống nhau thẳng hàng | 250 điểm + tạo Power-up |
| Match-5 | 5 icon giống nhau thẳng hàng | 500 điểm + tạo Super Power-up |
| L-Shape | 5 icon tạo hình chữ L | 400 điểm + tạo Special Power-up |
| T-Shape | 5 icon tạo hình chữ T | 400 điểm + tạo Special Power-up |

#### 3. Swap Mechanism
- Chỉ được hoán đổi 2 icon **liền kề** (ngang hoặc dọc)
- Swap chỉ hợp lệ nếu tạo ra ít nhất 1 Match-3
- Invalid swap → Animation lắc + hoàn nguyên vị trí

#### 4. Cascade & Combo System
```
Cascade: Khi match → tiles bị destroy → tiles phía trên rơi xuống → có thể tạo match mới
Combo Multiplier:
  - 1st Cascade: ×1.0
  - 2nd Cascade: ×1.5  
  - 3rd Cascade: ×2.0
  - 4th+ Cascade: ×2.5
```

### Power-ups System

#### 🍦 Cây Kem Ốc Quế (Line Blast)
- **Tạo bởi**: Match-4 theo hàng ngang
- **Hiệu ứng**: Phá hủy toàn bộ 1 hàng NGANG
- **Điểm bonus**: +200 điểm

#### 🧋 Cốc Trà Sữa (Area Bomb)
- **Tạo bởi**: Match-4 theo hàng dọc HOẶC Match-5
- **Hiệu ứng**: Phá hủy vùng 3×3 xung quanh
- **Điểm bonus**: +350 điểm

#### 💥 Combo Power-ups
| Combination | Effect |
|-------------|--------|
| Kem + Kem | Phá hủy 1 hàng + 1 cột (Cross blast) |
| Trà Sữa + Trà Sữa | Phá hủy vùng 5×5 |
| Kem + Trà Sữa | Phá hủy 3 hàng liên tiếp |

### Game Modes

#### Mode 1: Classic (MVP)
- **Objective**: Đạt target score trong giới hạn moves
- **Moves**: 30 moves mỗi level
- **Target Score**: Tăng dần theo level

#### Mode 2: Time Attack (Phase 2)
- **Objective**: Đạt score cao nhất trong 60 giây
- **Bonus Time**: +5s cho mỗi Match-5

### Scoring System
```javascript
finalScore = baseScore × comboMultiplier × difficultyBonus

Where:
  baseScore = sum(matchPoints) + sum(powerupBonus)
  comboMultiplier = 1.0 + (cascadeCount × 0.5)
  difficultyBonus = 1.0 + (levelNumber × 0.1)
```

### Level Progression
| Level | Target Score | Special Condition |
|-------|--------------|-------------------|
| 1-5   | 3,000 - 5,000 | Tutorial + Basic |
| 6-10  | 6,000 - 10,000 | Giới thiệu Power-ups |
| 11-20 | 12,000 - 25,000 | Ice Blocks (tiles đóng băng) |
| 21+   | 30,000+ | Random obstacles |

---

## 🎨 Asset Requirements

### Character Icons (64×64 PNG, Transparent)

| Asset Name | File Name | Description | Visual Reference |
|------------|-----------|-------------|------------------|
| Mixue Normal | `mixue_normal.png` | Snow King cười vui vẻ | 😊 Friendly smile |
| Mixue Angry | `mixue_angry.png` | Snow King giận dữ, có hiệu ứng lửa | 😠 Fire aura |
| Mixue Sad | `mixue_sad.png` | Snow King buồn, có giọt nước mắt | 😢 Tear drops |
| Mixue Love | `mixue_love.png` | Snow King với mắt hình trái tim | 😍 Heart eyes |
| Mixue Cool | `mixue_cool.png` | Snow King đeo kính đen | 😎 Sunglasses |

### Power-up Icons (80×80 PNG, Transparent)

| Asset Name | File Name | Description |
|------------|-----------|-------------|
| Ice Cream Cone | `powerup_cone.png` | Cây kem ốc quế với hiệu ứng glow |
| Bubble Tea | `powerup_boba.png` | Cốc trà sữa trân châu với bong bóng |

### UI Elements

| Asset Name | File Name | Size | Description |
|------------|-----------|------|-------------|
| Background | `bg_main.png` | 1080×1920 | Nền đỏ gradient với pattern Mixue |
| Cell Normal | `cell_normal.png` | 64×64 | Ô vuông bình thường |
| Cell Selected | `cell_selected.png` | 64×64 | Ô vuông được chọn (glow effect) |
| Logo | `logo_mixue.png` | 300×100 | Logo game |
| Button Play | `btn_play.png` | 200×60 | Nút Start/Play |
| Button Retry | `btn_retry.png` | 150×50 | Nút chơi lại |
| Score Panel | `panel_score.png` | 300×80 | Bảng hiển thị điểm |
| Moves Panel | `panel_moves.png` | 150×60 | Bảng hiển thị số lượt |

### Animation Spritesheets

| Asset Name | File Name | Frame Size | Frames |
|------------|-----------|------------|--------|
| Match Effect | `fx_match.png` | 64×64 | 8 frames |
| Explosion | `fx_explosion.png` | 128×128 | 12 frames |
| Star Burst | `fx_stars.png` | 64×64 | 6 frames |

### Audio (Optional - Phase 2)

| Sound | File Name | Description |
|-------|-----------|-------------|
| Match | `sfx_match.mp3` | Âm thanh khi match thành công |
| Swap | `sfx_swap.mp3` | Âm thanh khi hoán đổi |
| Power-up | `sfx_powerup.mp3` | Âm thanh kích hoạt power-up |
| Level Complete | `sfx_win.mp3` | Âm thanh hoàn thành level |
| BGM | `bgm_main.mp3` | Nhạc nền vui nhộn |

---

## 📁 Cấu Trúc Thư Mục

```
Mixue-Match-3/
├── index.html                 # Entry point
├── project_spec.md            # This file
├── README.md                  # Setup instructions
│
├── assets/
│   ├── images/
│   │   ├── tiles/             # Game pieces
│   │   │   ├── mixue_normal.png
│   │   │   ├── mixue_angry.png
│   │   │   ├── mixue_sad.png
│   │   │   ├── mixue_love.png
│   │   │   ├── mixue_cool.png
│   │   │   ├── powerup_cone.png
│   │   │   └── powerup_boba.png
│   │   │
│   │   ├── ui/                # UI elements
│   │   │   ├── bg_main.png
│   │   │   ├── cell_normal.png
│   │   │   ├── cell_selected.png
│   │   │   ├── logo_mixue.png
│   │   │   ├── btn_play.png
│   │   │   ├── btn_retry.png
│   │   │   ├── panel_score.png
│   │   │   └── panel_moves.png
│   │   │
│   │   └── effects/           # VFX spritesheets
│   │       ├── fx_match.png
│   │       ├── fx_explosion.png
│   │       └── fx_stars.png
│   │
│   └── audio/                 # Sound files (Phase 2)
│       ├── sfx_match.mp3
│       ├── sfx_swap.mp3
│       ├── sfx_powerup.mp3
│       ├── sfx_win.mp3
│       └── bgm_main.mp3
│
├── src/
│   ├── main.js                # Phaser game initialization
│   ├── config.js              # Game configuration
│   │
│   ├── scenes/
│   │   ├── BootScene.js       # Asset preloading
│   │   ├── MenuScene.js       # Main menu
│   │   ├── GameScene.js       # Core gameplay
│   │   ├── UIScene.js         # HUD overlay
│   │   └── GameOverScene.js   # Results screen
│   │
│   ├── objects/
│   │   ├── Tile.js            # Tile game object
│   │   ├── Board.js           # Grid management
│   │   ├── PowerUp.js         # Power-up behavior
│   │   └── ScoreManager.js    # Scoring logic
│   │
│   └── utils/
│       ├── MatchFinder.js     # Match detection algorithms
│       ├── Animations.js      # Tween configurations
│       └── Constants.js       # Game constants
│
└── styles/
    └── game.css               # Additional styling
```

---

## 🛠 Tech Stack & Dependencies

### Core Framework
```json
{
  "phaser": "^3.70.0"
}
```

### Development Tools
- **Live Server**: Để test local
- **Image Editor**: Photoshop/Figma cho assets

### CDN Setup (Recommended for MVP)
```html
<script src="https://cdn.jsdelivr.net/npm/phaser@3.70.0/dist/phaser.min.js"></script>
```

### Phaser Configuration
```javascript
const config = {
    type: Phaser.AUTO,
    width: 480,
    height: 800,
    parent: 'game-container',
    backgroundColor: '#E60012',
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: [BootScene, MenuScene, GameScene, UIScene, GameOverScene]
};
```

---

## 🤖 Agent Dispatch Commands

### 📐 DESIGN AGENT - Dispatch Prompt

```markdown
@Role: Design Agent - Game Asset Creator
@Project: Mixue Blast Match-3 Game

@Context:
Bạn là AI Designer chuyên tạo assets cho game casual. Dựa trên brand Mixue 
(Snow King - người tuyết đỏ đội vương miện), hãy tạo các assets sau:

@Brand Guidelines:
- Primary Color: #E60012 (Mixue Red)
- Character: Snow King (Người tuyết trắng mặc áo choàng đỏ, đội vương miện vàng)
- Style: Cute, Chibi, 2D Cartoon, Rounded shapes
- Mood: Vui vẻ, dễ thương, phù hợp mọi lứa tuổi

@Asset List - Priority Order:

## Batch 1: Character Icons (64×64 PNG, Transparent)
Tạo 5 biểu cảm Snow King khác nhau. Mỗi icon là hình vuông với transparent background:

1. **mixue_normal.png**: Snow King cười vui vẻ, thân thiện
   - Expression: 😊 Nụ cười tươi, mắt cong
   - Details: Má hồng, vương miện vàng sáng

2. **mixue_angry.png**: Snow King giận dữ 
   - Expression: 😠 Lông mày nhíu, miệng hét
   - Effects: Hiệu ứng lửa/khói xung quanh
   - Color accent: Cam/đỏ lửa

3. **mixue_sad.png**: Snow King buồn bã
   - Expression: 😢 Mắt ướt, miệng cong xuống
   - Effects: 2-3 giọt nước mắt màu xanh dương
   - Mood: Đáng thương nhưng vẫn cute

4. **mixue_love.png**: Snow King đang yêu
   - Expression: 😍 Mắt hình trái tim
   - Effects: Hearts floating xung quanh
   - Color accent: Hồng/đỏ tim

5. **mixue_cool.png**: Snow King "ngầu"
   - Expression: 😎 Đeo kính đen thời trang
   - Pose: Tự tin, cool ngầu
   - Details: Có thể thêm hiệu ứng sparkle

## Batch 2: Power-up Icons (80×80 PNG, Transparent)

6. **powerup_cone.png**: Cây kem ốc quế Mixue
   - Design: Kem ốc quế trắng trên cone waffle nâu
   - Effects: Glow effect xanh dương, có tia sáng
   - Style: Glossy, appetizing

7. **powerup_boba.png**: Cốc trà sữa trân châu
   - Design: Cốc trong suốt, trà sữa nâu, trân châu đen
   - Effects: Bong bóng nổi, có ống hút
   - Details: Nắp dome, có thể thêm logo Mixue nhỏ

## Batch 3: UI Elements

8. **bg_main.png** (1080×1920): Background gradient
   - Base: Gradient từ #E60012 (trên) → #8B0000 (dưới)
   - Pattern: Subtle snowflake pattern
   - Style: Professional, không quá rối

9. **cell_normal.png** (64×64): Ô bàn cờ thường
   - Design: Rounded square, viền trắng mỏng
   - Fill: Semi-transparent white (#FFFFFF30)
   - Style: Clean, modern

10. **cell_selected.png** (64×64): Ô được chọn
    - Same as normal + Golden glow effect
    - Animation-ready: Có thể pulse

@Output Format:
- Format: PNG với transparent background
- Color Mode: RGB
- Resolution: Đúng kích thước đã chỉ định
- Naming: Đúng filename đã liệt kê

@Delivery:
Lưu tất cả files vào thư mục: `assets/images/tiles/` và `assets/images/ui/`
```

---

### 💻 DEV AGENT - Dispatch Prompt

```markdown
@Role: Dev Agent - Phaser 3 Game Developer
@Project: Mixue Blast Match-3 Game

@Context:
Bạn là Game Developer chuyên Phaser 3. Xây dựng game Match-3 hoàn chỉnh 
dựa trên spec đã có trong file `project_spec.md`.

@Prerequisites:
- Assets sẽ được Design Agent cung cấp (có thể dùng placeholder màu trước)
- Phaser 3.70.0 via CDN

@Task Breakdown - Priority Order:

## Phase 1: Project Setup (30 phút)
1. Tạo `index.html` với Phaser CDN
2. Tạo cấu trúc thư mục theo `project_spec.md`
3. Setup `src/config.js` với game config
4. Tạo `src/main.js` để khởi tạo game

## Phase 2: Core Scenes (2 giờ)
5. Implement `scenes/BootScene.js`:
   - Preload tất cả assets
   - Loading bar UI

6. Implement `scenes/MenuScene.js`:
   - Logo + Background
   - Play button
   - Transition to GameScene

7. Implement `scenes/GameScene.js` (Core):
   - Grid 8x8 generation
   - Tile placement
   - Input handling (touch/click)

## Phase 3: Game Logic (3 giờ)
8. Implement `objects/Board.js`:
   - Grid data structure
   - Tile management
   - Coordinate system

9. Implement `utils/MatchFinder.js`:
   - Horizontal match detection
   - Vertical match detection
   - L-shape & T-shape detection
   - Return matched tile positions

10. Implement swap & match flow:
    - Swap validation
    - Match checking after swap
    - Cascade logic (tiles falling)
    - Combo counting

## Phase 4: Power-ups (1.5 giờ)
11. Implement `objects/PowerUp.js`:
    - Line Blast (destroy row)
    - Area Bomb (destroy 3x3)
    - Power-up creation conditions

## Phase 5: Scoring & UI (1 giờ)
12. Implement `objects/ScoreManager.js`:
    - Score calculation với multipliers
    - Combo tracking

13. Implement `scenes/UIScene.js`:
    - Score display
    - Moves counter
    - Level info

## Phase 6: Polish (1 giờ)
14. Add tweens & animations:
    - Tile swap animation
    - Tile destroy animation
    - Score popup
    - Combo text

15. Implement `scenes/GameOverScene.js`:
    - Win/Lose states
    - Final score display
    - Retry button

@Code Standards:
- ES6+ syntax
- Comments bằng tiếng Việt cho logic phức tạp
- Modular structure
- No global variables

@Testing Checkpoints:
□ Grid hiển thị đúng 8x8
□ Tiles spawn random đúng 5 loại
□ Click/touch chọn tile hoạt động
□ Swap animation smooth
□ Match-3 detection chính xác
□ Cascade hoạt động liên tục
□ Power-ups tạo đúng điều kiện
□ Score tính đúng

@Placeholder Assets (Nếu chưa có từ Design Agent):
Tạo colored rectangles với text label:
- Normal: Xanh lá + "N"
- Angry: Đỏ + "A"  
- Sad: Xanh dương + "S"
- Love: Hồng + "L"
- Cool: Tím + "C"

@Delivery:
Game chạy được trên browser với tất cả core mechanics.
Có thể test bằng Live Server hoặc mở trực tiếp index.html.
```

---

## 📅 Milestones & Timeline

### Week 1: Foundation
| Day | Design Agent | Dev Agent |
|-----|--------------|-----------|
| 1 | Character Icons (5 items) | Project Setup + BootScene |
| 2 | Power-up Icons (2 items) | MenuScene + Grid Display |
| 3 | UI Elements | Match Detection Logic |

### Week 2: Core Gameplay
| Day | Design Agent | Dev Agent |
|-----|--------------|-----------|
| 4 | VFX Spritesheets | Swap + Cascade Logic |
| 5 | Polish & Variants | Power-ups Implementation |
| 6 | - | Scoring + UI Scene |

### Week 3: Polish & Testing
| Day | Focus |
|-----|-------|
| 7 | Integration Testing |
| 8 | Bug Fixes + Animation Polish |
| 9 | Mobile Testing + Optimization |
| 10 | Final QA + Delivery |

---

## ✅ Definition of Done

### MVP Checklist
- [ ] Game loads trên mobile & desktop browsers
- [ ] Grid 8x8 với 5 loại tiles
- [ ] Swap & Match-3 hoạt động chính xác
- [ ] Cascade (tiles rơi xuống) smooth
- [ ] Power-ups tạo được khi Match-4/5
- [ ] Score system hoạt động
- [ ] Level complete/Game over screens
- [ ] Không có critical bugs
- [ ] Performance: 60 FPS trên mid-range phones

---

## 📞 Communication Protocol

```
Design Agent → uploads assets → /assets/images/
Dev Agent → checks /assets/images/ → integrates into game
Both Agents → report progress → update này file project_spec.md
```

---

> **Document Owner**: Product Manager  
> **Last Review**: 2026-01-15  
> **Status**: Ready for Dispatch
