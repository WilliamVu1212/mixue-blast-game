# 🎨 DESIGN AGENT V3 - VIETNAMESE SEASONAL THEMES DISPATCH

## @Role: Design Agent - Seasonal Theme Specialist
## @Project: Mixue Blast Match-3 Game - Vietnamese Cultural Themes
## @Workspace: c:\Users\WilliamVu\Desktop\Mixue game\Mixue Match-3

---

## 🎯 MISSION

Thiết kế **3 bộ theme theo mùa** với phong cách ĐẬM CHẤT VIỆT NAM cho game Mixue Blast:

| Theme | Thời điểm | Ưu tiên |
|-------|-----------|---------|
| 🧧 **Tết Nguyên Đán** | Tháng 1-2 (Âm lịch) | 🔴 HIGH |
| 🎄 **Giáng Sinh Việt** | Tháng 12 | 🟡 MEDIUM |
| 🎃 **Halloween Việt** | Tháng 10 | 🟡 MEDIUM |

---

## 📐 TECHNICAL SPECIFICATIONS

### Output Requirements
```
Resolution: 256x256 pixels (cho tiles), 480x854 (cho backgrounds)
Format: PNG-24 với TRANSPARENT BACKGROUND (tiles)
Location: assets/images/themes/[theme_name]/
```

---

## 🧧 THEME 1: TẾT NGUYÊN ĐÁN (TẾT VIỆT NAM)

### 🎨 Color Palette
```css
Đỏ may mắn: #E60012
Vàng hoàng kim: #FFD700
Hồng đào: #FFAEC9
Xanh cánh chả: #00CED1
Đen thư pháp: #1A1A1A
```

### 🎭 Tile Designs (5 characters mặc áo Tết)

#### tết_normal.png - Snow King chúc Tết
```
- Mặc ÁO DÀI ĐỎ truyền thống Việt Nam
- Đội KHĂN ĐÓNG vàng
- Cầm PHONG BAO LÌ XÌ màu đỏ
- Nền có hoa mai vàng
- Expression: Cười rạng rỡ "Chúc Mừng Năm Mới!"
- TRANSPARENT background
```

#### tết_angry.png - Múa Lân
```
- Snow King đội ĐẦU LÂN màu đỏ/vàng
- Pose: đang nhảy múa năng động
- Có dải lụa bay phấp phới
- Expression: Hăng hái, phấn khích
- TRANSPARENT background
```

#### tết_sad.png - Hết Tết buồn
```
- Snow King ôm cành mai héo
- Áo dài hơi xộc xệch
- Lì xì đã mở, rỗng
- Expression: Buồn vì Tết kết thúc 🥺
- TRANSPARENT background
```

#### tết_love.png - Cô dâu Tết
```
- Snow King mặc ÁO DÀI HỒNG
- Đội KHĂN VÀNH DÂY hoặc mấn
- Cầm hoa cưới (hoa sen/hồng)
- Có trái tim bay xung quanh
- Expression: E thẹn, hạnh phúc
- TRANSPARENT background
```

#### tết_cool.png - Đại gia Tết
```
- Snow King mặc áo dài đen sang trọng
- Đeo kính râm vàng
- Một tay cầm xấp tiền lì xì
- Một tay cầm trà sữa Mixue
- Expression: Tự tin, giàu có 😎
- TRANSPARENT background
```

### 🖼️ Background - Tết
```
tết_background.png (480x854)
- Nền gradient đỏ → vàng
- Hoa mai vàng rải rác
- Pháo hoa vàng ở góc
- Đèn lồng đỏ treo
- Câu đối Tết hai bên
- Họa tiết mây xoắn truyền thống
```

### 🎵 Suggested Music
```
- Nhạc Xuân remix nhẹ nhàng
- Tiếng pháo hoa
- Tiếng trống lân
```

---

## 🎄 THEME 2: GIÁNG SINH VIỆT NAM

### 🎨 Color Palette
```css
Đỏ Noel: #C41E3A
Xanh lá: #228B22
Vàng sao: #FFD700
Trắng tuyết: #FFFAFA
Hồng: #FF69B4
```

### 🎭 Tile Designs (5 characters Giáng Sinh kiểu Việt)

#### noel_normal.png - Ông già Tuyết Việt
```
- Snow King đội mũ Santa đỏ
- Mặc áo choàng đỏ viền trắng
- Cầm THÚ BÔNG CHÓ VÀNG (con giáp Việt)
- Râu trắng bông
- Expression: Ông già Noel hiền hậu
- TRANSPARENT background
```

#### noel_angry.png - Tuần Lộc nóng tính
```
- Snow King đội sừng tuần lộc
- Mũi đỏ như Rudolph
- Pose: hậm hực vì kéo xe mệt
- Expression: Mệt mỏi nhưng dễ thương
- TRANSPARENT background
```

#### noel_sad.png - Người tuyết tan chảy
```
- Snow King đang tan chảy (Việt Nam nóng!)
- Cầm cây dù che nắng
- Quạt điện bên cạnh
- Expression: "Sao VN nóng thế!" 😅
- TRANSPARENT background
```

#### noel_love.png - Cặp đôi Noel
```
- Snow King cầm TRÁI TIM ĐỎ
- Đội headband sừng tuần lộc cute
- Má đỏ ửng
- Có tuyết rơi (giả) xung quanh
- Expression: Đang yêu mùa Giáng Sinh
- TRANSPARENT background
```

#### noel_cool.png - DJ Noel
```
- Snow King đeo headphone
- Mũ Santa đội nghiêng
- Cầm microphone hoặc DJ controller
- Đèn neon xanh đỏ
- Expression: "Jingle Bells remix!" 🎧
- TRANSPARENT background
```

### 🖼️ Background - Noel
```
noel_background.png (480x854)
- Nền gradient xanh navy → đỏ
- Cây thông trang trí góc dưới
- Tuyết rơi (giả lập)
- Đèn nhấp nháy nhiều màu
- Hộp quà, cây kẹo gậy
- Ngôi sao vàng trên đỉnh
```

---

## 🎃 THEME 3: HALLOWEEN VIỆT NAM

### 🎨 Color Palette
```css
Cam bí ngô: #FF6600
Đen huyền bí: #1C1C1C
Tím ma mị: #800080
Xanh lá zombie: #32CD32
Đỏ máu: #8B0000
```

### 🎭 Tile Designs (5 characters Halloween kiểu Việt)

#### halloween_normal.png - Ma Việt Nam
```
- Snow King mặc ÁO DÀI TRẮNG (ma nữ Việt)
- Tóc dài đen xõa
- Mắt đen viền trắng
- Pose: hiền lành không đáng sợ
- Expression: Ghost nhưng cute 👻
- TRANSPARENT background
```

#### halloween_angry.png - Quỷ ám
```
- Snow King có sừng quỷ đỏ
- Mắt đỏ rực
- Cầm cây đinh ba
- Lửa bao quanh
- Expression: Giận dữ đáng sợ (cute)
- TRANSPARENT background
```

#### halloween_sad.png - Ma buồn
```
- Snow King là con ma khóc lóc
- Có chuỗi xích bị trói
- Khăn trắng rách
- Giọt lệ xanh/tím
- Expression: Ma buồn vì không ai sợ
- TRANSPARENT background
```

#### halloween_love.png - Ma nữ xinh đẹp
```
- Snow King mặc áo cô dâu trắng (ma cô dâu)
- Cầm hoa cưới đen
- Long lanh bí ẩn
- Trái tim đen bay xung quanh
- Expression: Quyến rũ huyền bí
- TRANSPARENT background
```

#### halloween_cool.png - Dracula Việt
```
- Snow King mặc cape đen có viền đỏ
- Đeo kính râm đen
- Có nanh nhọn
- Cầm ly "máu" (thực ra là sinh tố dâu)
- Expression: Cool, mysterious 🧛
- TRANSPARENT background
```

### 🖼️ Background - Halloween
```
halloween_background.png (480x854)
- Nền gradient đen → tím
- Trăng tròn vàng lớn
- Dơi bay
- Nhà hoang/cây khô góc
- Nghĩa trang xa xả
- Bí ngô jack-o-lantern
- Sương mù dưới đáy
```

---

## 📁 OUTPUT STRUCTURE

```
assets/images/themes/
├── tet/
│   ├── tet_normal.png
│   ├── tet_angry.png
│   ├── tet_sad.png
│   ├── tet_love.png
│   ├── tet_cool.png
│   ├── tet_background.png
│   └── tet_powerup_cone.png  (Phong bao lì xì)
│   └── tet_powerup_boba.png  (Trà đào)
│
├── noel/
│   ├── noel_normal.png
│   ├── noel_angry.png
│   ├── noel_sad.png
│   ├── noel_love.png
│   ├── noel_cool.png
│   ├── noel_background.png
│   └── noel_powerup_cone.png  (Cây kẹo)
│   └── noel_powerup_boba.png  (Sữa nóng)
│
├── halloween/
│   ├── halloween_normal.png
│   ├── halloween_angry.png
│   ├── halloween_sad.png
│   ├── halloween_love.png
│   ├── halloween_cool.png
│   ├── halloween_background.png
│   └── halloween_powerup_cone.png  (Xương)
│   └── halloween_powerup_boba.png  (Thuốc độc)
```

---

## 🇻🇳 VIETNAMESE CULTURAL NOTES

### Tết Elements PHẢI có:
- Hoa mai/đào
- Bánh chưng/bánh tét hình ảnh
- Phong bao lì xì
- Áo dài truyền thống
- Câu đối Tết
- Đèn lồng đỏ
- Mâm ngũ quả

### Noel Việt Nam đặc trưng:
- Thời tiết NÓNG (không có tuyết thật)
- Nhà thờ Việt Nam
- Xe máy chở cây thông
- Đường phố đông đúc

### Halloween Việt Nam:
- Ma cô dâu (áo dài trắng)
- Con ma trong văn hóa VN
- Không quá kinh dị, cute hơn

---

## ✅ QUALITY CHECKLIST

- [ ] 15 tile images (5 per theme)
- [ ] 3 background images
- [ ] 6 power-up images
- [ ] All transparent backgrounds (tiles)
- [ ] 256x256 resolution (tiles)
- [ ] 480x854 resolution (backgrounds)
- [ ] Vietnamese cultural accuracy
- [ ] Consistent cute style

---

## 🚀 START NOW

Priority order:
1. **Tết theme** - Đang gần Tết Nguyên Đán
2. Noel theme
3. Halloween theme

Begin with `tet_normal.png`. Ensure EVERY tile has TRANSPARENT BACKGROUND.

@End_Of_Task: Create `Design_Agent_V3_Report.md` with all assets preview.
