# 🎯 Coding Challenges

โปรเจกต์รวมแบบฝึกหัดการเขียนโค้ดหลากหลายระดับความยาก สำหรับพัฒนาทักษะการเขียนโปรแกรม

## 📚 รายการ Challenges

### 1. 🎮 Matching Game
**โฟลเดอร์:** `matching game/`

เกมจับคู่การ์ดสัญลักษณ์ที่มีตารางแบบ 4x4

**คุณสมบัติ:**
- การ์ด 16 ใบ (8 คู่)
- สัญลักษณ์สัตว์น่ารัก 🐶 🐱 🐼 🐨 🦁 🐷 🐸 🐵
- ระบบจับเวลาแบบเรียลไทม์
- นับจำนวนครั้งที่เปิดการ์ด
- Animation สวยงาม
- Responsive Design

**เทคโนโลยี:** HTML, CSS, JavaScript

**วิธีเล่น:**
1. เปิด `index.html`
2. คลิกการ์ดเพื่อพลิกและจับคู่
3. จับคู่ให้ครบทั้งหมดเพื่อชนะ

---

### 2. 🎨 Boxes Challenge (Sprint 2)
**โฟลเดอร์:** `02_Boxes_Challenge/`

โปรแกรมลากวงกลมเพื่อเปลี่ยนสี โดยวงกลมแบ่งเป็น 2 ส่วน

**คุณสมบัติ:**
- กล่องสี 4 สี (เขียว, น้ำเงิน, แดง, เหลือง)
- วงกลมแบ่งเป็น 2 ส่วน (บน/ล่าง)
- Drag & Drop mechanics
- ส่วนบนรับสีใหม่, สีเดิมย้ายไปส่วนล่าง
- รองรับทั้ง Desktop และ Mobile

**เทคโนโลยี:** HTML, CSS, JavaScript, SVG

**วิธีใช้:**
1. เปิด `index.html`
2. ลากวงกลมไปวางบนกล่องสี
3. สังเกตการเปลี่ยนสีในวงกลม

---

### 3. 📊 A Simple Table (Sprint 3)
**โฟลเดอร์:** `03_A_Simple_Table/`

ตารางข้อมูลพร้อมระบบแบ่งหน้า (Pagination)

**คุณสมบัติ:**
- ตาราง 3 คอลัมน์ (ID, Name, Description)
- แสดง 10 รายการต่อหน้า
- ปุ่ม Previous/Next
- แสดงหน้าปัจจุบันและจำนวนหน้าทั้งหมด
- Mock Data 50 รายการ
- รองรับปุ่มลูกศร (← →) บนคีย์บอร์ด
- Hover effects

**เทคโนโลยี:** HTML, CSS, JavaScript

**วิธีใช้:**
1. เปิด `index.html`
2. ใช้ปุ่ม Previous/Next เพื่อเปลี่ยนหน้า
3. หรือกดปุ่มลูกศรบนคีย์บอร์ด

---

### 4. 🌍 PM2.5 Monitor App
**โฟลเดอร์:** `04_PM2.5_App/`

แอพพลิเคชันตรวจสอบคุณภาพอากาศและข้อมูลสภาพอากาศแบบเรียลไทม์

**คุณสมบัติ:**
- เชื่อมต่อ WAQI Public API
- ค้นหาข้อมูลตามเมือง
- แสดง AQI (Air Quality Index) พร้อมสีตามระดับ
- แสดงข้อมูล: อุณหภูมิ, ความชื้น, ความเร็วลม, PM 2.5
- ปุ่มเมืองยอดนิยม
- Error handling
- Loading animation

**เทคโนโลยี:** HTML, CSS, JavaScript, REST API

**AQI Color Levels:**
- 🟢 0-50: ดีมาก (Good)
- 🟡 51-100: ปานกลาง (Moderate)
- 🟠 101-150: ไม่ดีต่อกลุ่มเสี่ยง
- 🔴 151-200: ไม่ดี (Unhealthy)
- 🟣 201-300: ไม่ดีมาก (Very Unhealthy)
- 🔴 300+: อันตราย (Hazardous)

**API Information:**
- Demo Token: ใช้ได้เฉพาะ Shanghai
- สมัคร Token ฟรี: https://aqicn.org/data-platform/token
- API Docs: https://aqicn.org/api/th/

**วิธีใช้:**
1. เปิด `index.html`
2. พิมพ์ชื่อเมืองที่ต้องการ (เช่น Bangkok, Tokyo)
3. หรือคลิกปุ่มเมืองยอดนิยม
4. ดูข้อมูลคุณภาพอากาศและสภาพอากาศ

---

### 5. 🐍 Snake Game (Sprint 5)
**โฟลเดอร์:** `05_Snake_Game/`

เกมงูคลาสสิกบน HTML Canvas พร้อมระบบครบครัน

**คุณสมบัติ:**
- กริดเกม 20x20 ช่อง
- ควบคุมด้วยปุ่มลูกศร (↑ ↓ ← →)
- ระบบอาหาร: +10 คะแนน, +1 ความยาว
- ระบบคะแนนสูงสุด (High Score)
- หยุดชั่วคราว (Pause - กด P)
- ออกจากเกม (Exit - กด ESC)
- เงื่อนไขจบเกม: ชนขอบหรือชนตัวเอง
- งูมีดวงตาหันตามทิศทาง
- Mobile Controls (D-Pad)
- Console logging

**เทคโนโลยี:** HTML, CSS, JavaScript, Canvas API

**การควบคุม:**
- **↑ ↓ ← →**: เคลื่อนที่
- **SPACE**: เริ่มเกม/เล่นใหม่
- **P**: หยุดชั่วคราว
- **ESC**: ออกจากเกม

**วิธีเล่น:**
1. เปิด `index.html`
2. กด SPACE เพื่อเริ่มเกม
3. ใช้ปุ่มลูกศรควบคุมงู
4. กินอาหาร 🍎 เพื่อเพิ่มคะแนน
5. หลีกเลี่ยงขอบและตัวงูเอง

---

## 🚀 การใช้งาน

### Requirements
- เว็บเบราว์เซอร์ทันสมัย (Chrome, Firefox, Safari, Edge)
- ไม่ต้องติดตั้ง dependencies เพิ่มเติม

### วิธีเริ่มต้น
1. Clone repository นี้
```bash
git clone <repository-url>
cd coding-challenges
```

2. เปิดโฟลเดอร์ challenge ที่ต้องการ

3. เปิดไฟล์ `index.html` ในเว็บเบราว์เซอร์

หรือใช้ Live Server (แนะนำ):
```bash
# ติดตั้ง Live Server (ถ้ายังไม่มี)
npm install -g live-server

# เข้าโฟลเดอร์และรัน
cd <challenge-folder>
live-server
```

---

## 🛠️ เทคโนโลยีที่ใช้

- **HTML5**: โครงสร้างหน้าเว็บ
- **CSS3**: การออกแบบและ Animation
- **JavaScript (ES6+)**: Logic และ Interactivity
- **Canvas API**: สำหรับ Snake Game
- **SVG**: สำหรับ Boxes Challenge
- **REST API**: สำหรับ PM2.5 App
- **Local Storage**: บันทึกข้อมูล (High Score, Settings)

---

## 📱 Responsive Design

โปรเจกต์ทั้งหมดรองรับการแสดงผลบนหลายขนาดหน้าจอ:
- 💻 Desktop (1024px+)
- 📱 Tablet (768px - 1023px)
- 📱 Mobile (< 768px)

---

## 🎯 จุดประสงค์

โปรเจกต์นี้สร้างขึ้นเพื่อ:
- ฝึกทักษะการเขียนโปรแกรม HTML, CSS, JavaScript
- เรียนรู้การทำ Game Logic และ UI/UX
- ฝึกการใช้ Canvas API และ SVG
- เรียนรู้การเชื่อมต่อ REST API
- พัฒนาทักษะ Problem Solving
- สร้าง Portfolio สำหรับนักพัฒนา

---

## 📝 หมายเหตุ

### PM2.5 App - API Token
- **Demo Token** ใช้ได้เฉพาะเมือง Shanghai
- หากต้องการค้นหาเมืองอื่นๆ ต้องสมัคร Token ฟรีที่: https://aqicn.org/data-platform/token
- แก้ไข Token ใน `script.js`:
```javascript
const API_TOKEN = 'your-token-here';
```

### Snake Game - High Score
- คะแนนสูงสุดจะถูกบันทึกใน Local Storage
- ล้างข้อมูล: เปิด Developer Tools > Application > Local Storage > ลบ `snakeHighScore`

---

## 🤝 การมีส่วนร่วม

หากพบ Bug หรือต้องการเพิ่มฟีเจอร์:
1. Fork repository นี้
2. สร้าง Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit การเปลี่ยนแปลง (`git commit -m 'Add some AmazingFeature'`)
4. Push ไปยัง Branch (`git push origin feature/AmazingFeature`)
5. เปิด Pull Request

---

## 📄 License

โปรเจกต์นี้เปิดให้ใช้งานได้อย่างอิสระสำหรับการเรียนรู้และพัฒนาทักษะ

---

## 👨‍💻 ผู้พัฒนา

พัฒนาโดยทีมงาน QA Engineering

**สร้างเมื่อ:** ธันวาคม 2025

---

## 🎓 การเรียนรู้เพิ่มเติม

### Resources
- [MDN Web Docs](https://developer.mozilla.org/)
- [JavaScript.info](https://javascript.info/)
- [Canvas API Tutorial](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial)
- [WAQI API Documentation](https://aqicn.org/api/)

### ทักษะที่ได้เรียนรู้
- ✅ DOM Manipulation
- ✅ Event Handling
- ✅ Canvas Drawing
- ✅ API Integration
- ✅ Local Storage
- ✅ Responsive Design
- ✅ Game Development
- ✅ Algorithm & Data Structures
- ✅ UI/UX Design

---

## 🌟 ไฮไลท์

- 🎮 **5 โปรเจกต์** ที่หลากหลายและสนุก
- 💯 **Pure JavaScript** - ไม่ใช้ Framework
- 📱 **Responsive** - ใช้งานได้ทุกอุปกรณ์
- 🎨 **Modern UI** - ออกแบบสวยงาม
- ⚡ **Performance** - โค้ดเขียนอย่างมีประสิทธิภาพ
- 📚 **Well Documented** - มีคำอธิบายครบถ้วน

---

**Happy Coding! 🚀**
