# 🎨 DESIGN AGENT V2 - ASSET UPGRADE DISPATCH

## @Role: Design Agent - Visual Asset Specialist (Premium Upgrade)
## @Project: Mixue Blast Match-3 Game - High Quality Asset Creation
## @Workspace: c:\Users\WilliamVu\Desktop\Mixue game\Mixue Match-3

---

## ⚠️ CRITICAL ISSUE TO FIX

Hình ảnh hiện tại bị **MỜ** khi chơi game vì:
1. **Background KHÔNG transparent** - Đang có nền xanh
2. **Resolution chưa tối ưu** cho việc scale xuống 52x52px

---

## 🎯 MISSION

Tạo **7 asset files MỚI** với chất lượng cao, thay thế hoàn toàn files hiện có:

| File | Yêu cầu | Priority |
|------|---------|----------|
| `mixue_normal.png` | Snow King vui vẻ | 🔴 HIGH |
| `mixue_angry.png` | Giận dữ cute | 🔴 HIGH |
| `mixue_sad.png` | Buồn bã | 🔴 HIGH |
| `mixue_love.png` | Đang yêu | 🔴 HIGH |
| `mixue_cool.png` | Cool với kính | 🔴 HIGH |
| `powerup_cone.png` | Kem ốc quế | 🟡 MEDIUM |
| `powerup_boba.png` | Trà sữa boba | 🟡 MEDIUM |

---

## 📐 TECHNICAL SPECIFICATIONS (CRITICAL!)

### Image Size & Format
```
Resolution: 256x256 pixels (QUAN TRỌNG - để khi scale xuống 52x52 vẫn sắc nét)
Format: PNG-24 với TRANSPARENT BACKGROUND
Color Depth: 24-bit + 8-bit alpha
```

### Style Requirements
```
- Bold black outlines (2-3px) để sắc nét khi thu nhỏ
- High contrast colors
- Simple flat design, không gradient phức tạp
- Centered composition (character ở giữa)
- No fine details sẽ bị mất khi scale
- Consistent art style cho tất cả 5 characters
```

### Brand Colors (PHẢI tuân thủ)
```css
Primary Red: #E60012
Ice Blue: #00A0E9  
Gold: #FFD700
White: #FFFFFF
Pink: #FF69B4
```

---

## 🎭 CHARACTER DESIGNS

### 1. mixue_normal.png - ICE KING CLASSIC
```
- Snowman body (tròn, 2 phần như số 8)
- Vương miện vàng (#FFD700) trên đầu
- Mắt đen tròn, friendly
- Má hồng (#FF69B4)
- Mũi cam nhỏ
- Cape đỏ (#E60012)
- Expression: Happy smile 😊
- KHÔNG có background - TRANSPARENT
```

### 2. mixue_angry.png - CHILI WARRIOR  
```
- Same snowman base
- Lông mày nhíu (angry eyebrows)
- Mắt angry nhưng vẫn cute
- Má đỏ hơn bình thường
- Cape đỏ bay phấp phới
- Có thể có hiệu ứng lửa nhẹ quanh đầu
- Expression: Grumpy but adorable 😤
- TRANSPARENT background
```

### 3. mixue_sad.png - MELTING ICE
```
- Snowman hơi "chảy" (droopy)
- Mắt ướt với giọt nước mắt
- Miệng cong xuống
- Má vẫn hồng nhưng nhạt hơn
- Pose: shoulders down, sad
- Expression: Sad puppy eyes 🥺
- TRANSPARENT background
```

### 4. mixue_love.png - LOVE QUEEN
```
- Snowman với bow/ribbon hồng trên đầu
- Mắt hình trái tim (♥ eyes)
- Má đỏ rực
- Có 2-3 trái tim nhỏ bay quanh
- Pose: hands clasped, dreamy
- Expression: In love, blushing 😍
- TRANSPARENT background
```

### 5. mixue_cool.png - BOBA BOSS
```
- Snowman với kính râm đen (sunglasses)
- Pose: tự tin, có thể nghiêng nhẹ
- Một tay cầm ly trà sữa boba
- Smirk smile (nụ cười tự mãn)
- Có thể có hiệu ứng sparkle ✨
- Expression: Cool confidence 😎
- TRANSPARENT background
```

---

## 🧊 POWER-UP DESIGNS

### powerup_cone.png - LINE BLAST
```
- Kem ốc quế (ice cream cone)
- Màu vàng/kem với swirl trắng
- Có tia sáng/lightning effect xung quanh
- Hoặc mũi tên ngang để thể hiện "line"
- Glowing effect
- TRANSPARENT background
```

### powerup_boba.png - AREA BOMB
```
- Ly trà sữa boba tròn
- Có hiệu ứng nổ (explosion lines) xung quanh
- Boba pearls visible
- Màu nâu/trắng với accent đỏ
- TRANSPARENT background
```

---

## 🔧 GENERATION PROCESS

Sử dụng tool `generate_image` với prompt chi tiết:

```
Example prompt for mixue_normal.png:
"Cute kawaii snowman mascot icon, 256x256, chibi style, round white body like number 8, 
small golden crown on head, black round eyes, pink cheeks, small orange carrot nose, 
red cape, happy friendly smile, bold black outlines, flat design, 
centered composition, isolated on TRANSPARENT background, 
game asset icon style, high contrast, no fine details"
```

---

## 📁 OUTPUT LOCATION

```
c:\Users\WilliamVu\Desktop\Mixue game\Mixue Match-3\assets\images\tiles\

Files to CREATE/OVERWRITE:
- mixue_normal.png
- mixue_angry.png
- mixue_sad.png
- mixue_love.png
- mixue_cool.png
- powerup_cone.png
- powerup_boba.png
```

---

## ✅ QUALITY CHECKLIST

Trước khi hoàn thành, verify:

- [ ] Tất cả 7 files đã được tạo
- [ ] Background TRANSPARENT (không có màu nền)
- [ ] Resolution 256x256
- [ ] Bold outlines rõ ràng
- [ ] 5 characters có consistent style
- [ ] Colors đúng brand palette
- [ ] Files saved đúng location

---

## 📝 REPORT FORMAT

Sau khi hoàn thành, tạo file: `Design_Agent_V2_Report.md`

```markdown
# 🎨 Design Agent V2 - Upgrade Report

## Summary
- Date: [date]
- Assets created: 7
- Status: ✅ Complete

## Asset Gallery

### Character Tiles
| File | Preview | Size | Status |
|------|---------|------|--------|
| mixue_normal.png | [embed] | 256x256 | ✅ |
...

### Power-ups
...

## Technical Notes
- Background transparency verified
- Consistent style across all characters
- Bold outlines for clarity at small sizes

## Integration Ready
All assets saved to: assets/images/tiles/
Ready for testing in game.
```

---

## 🚀 START NOW

Begin with `mixue_normal.png`, then proceed through the list.
Ensure EVERY image has TRANSPARENT BACKGROUND.

@End_Of_Task: Create report and confirm completion.
