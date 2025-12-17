// อ้างอิงองค์ประกอบ HTML
const circle = document.getElementById('draggableCircle');
const topHalf = document.getElementById('topHalf');
const bottomHalf = document.getElementById('bottomHalf');
const boxes = document.querySelectorAll('.box');
const resetBtn = document.getElementById('resetBtn');

// ตัวแปรสำหรับเก็บสีเริ่มต้น
const initialTopColor = '#999999';
const initialBottomColor = '#cccccc';

// ตัวแปรสำหรับ drag and drop
let isDragging = false;
let currentX;
let currentY;
let initialX;
let initialY;
let xOffset = 0;
let yOffset = 0;

// ฟังก์ชันสำหรับ Desktop (Mouse Events)
circle.addEventListener('mousedown', dragStart);
document.addEventListener('mousemove', drag);
document.addEventListener('mouseup', dragEnd);

// ฟังก์ชันสำหรับ Mobile (Touch Events)
circle.addEventListener('touchstart', dragStart);
document.addEventListener('touchmove', drag);
document.addEventListener('touchend', dragEnd);

function dragStart(e) {
    // ป้องกันการ scroll บนมือถือ
    if (e.type === 'touchstart') {
        initialX = e.touches[0].clientX - xOffset;
        initialY = e.touches[0].clientY - yOffset;
    } else {
        initialX = e.clientX - xOffset;
        initialY = e.clientY - yOffset;
    }

    if (e.target === circle || circle.contains(e.target)) {
        isDragging = true;
        circle.classList.add('dragging');
    }
}

function drag(e) {
    if (isDragging) {
        e.preventDefault();

        if (e.type === 'touchmove') {
            currentX = e.touches[0].clientX - initialX;
            currentY = e.touches[0].clientY - initialY;
        } else {
            currentX = e.clientX - initialX;
            currentY = e.clientY - initialY;
        }

        xOffset = currentX;
        yOffset = currentY;

        setTranslate(currentX, currentY, circle);

        // ตรวจสอบว่าวงกลมอยู่เหนือกล่องไหน
        checkOverlap(e);
    }
}

function dragEnd(e) {
    if (isDragging) {
        isDragging = false;
        circle.classList.remove('dragging');

        // หาว่าปล่อยวงกลมบนกล่องไหน
        const droppedBox = getDroppedBox(e);
        
        if (droppedBox) {
            // เปลี่ยนสีของวงกลม
            changeCircleColor(droppedBox.dataset.color);
            droppedBox.classList.remove('drag-over');
        }

        // รีเซ็ตตำแหน่ง
        resetPosition();
    }

    // ลบ class drag-over จากทุกกล่อง
    boxes.forEach(box => box.classList.remove('drag-over'));
}

function setTranslate(xPos, yPos, el) {
    el.style.transform = `translate(${xPos}px, ${yPos}px)`;
}

function checkOverlap(e) {
    let clientX, clientY;

    if (e.type === 'touchmove') {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
    } else {
        clientX = e.clientX;
        clientY = e.clientY;
    }

    // ลบ class drag-over จากทุกกล่อง
    boxes.forEach(box => box.classList.remove('drag-over'));

    // ตรวจสอบว่าวงกลมอยู่เหนือกล่องไหน
    boxes.forEach(box => {
        const rect = box.getBoundingClientRect();
        if (
            clientX >= rect.left &&
            clientX <= rect.right &&
            clientY >= rect.top &&
            clientY <= rect.bottom
        ) {
            box.classList.add('drag-over');
        }
    });
}

function getDroppedBox(e) {
    let clientX, clientY;

    if (e.type === 'touchend') {
        const touch = e.changedTouches[0];
        clientX = touch.clientX;
        clientY = touch.clientY;
    } else {
        clientX = e.clientX;
        clientY = e.clientY;
    }

    // หากล่องที่วงกลมถูกปล่อยลงไป
    for (let box of boxes) {
        const rect = box.getBoundingClientRect();
        if (
            clientX >= rect.left &&
            clientX <= rect.right &&
            clientY >= rect.top &&
            clientY <= rect.bottom
        ) {
            return box;
        }
    }

    return null;
}

function changeCircleColor(newColor) {
    // Animation
    circle.classList.add('color-changing');
    setTimeout(() => {
        circle.classList.remove('color-changing');
    }, 400);

    // เก็บสีเดิมของส่วนแรก
    const oldTopColor = topHalf.getAttribute('fill');

    // ย้ายสีเดิมของส่วนแรกไปยังส่วนที่สอง
    bottomHalf.setAttribute('fill', oldTopColor);

    // เปลี่ยนสีส่วนแรกเป็นสีใหม่
    topHalf.setAttribute('fill', newColor);

    console.log(`เปลี่ยนสี: ส่วนแรก -> ${newColor}, ส่วนที่สอง -> ${oldTopColor}`);
}

function resetPosition() {
    xOffset = 0;
    yOffset = 0;
    setTranslate(0, 0, circle);
}

function resetColors() {
    topHalf.setAttribute('fill', initialTopColor);
    bottomHalf.setAttribute('fill', initialBottomColor);
    resetPosition();
    console.log('รีเซ็ตสีเรียบร้อย');
}

// Event listener สำหรับปุ่มรีเซ็ต
resetBtn.addEventListener('click', resetColors);

// ป้องกันการ drag default ของเบราว์เซอร์
circle.addEventListener('dragstart', (e) => {
    e.preventDefault();
});

console.log('Boxes Challenge พร้อมใช้งาน! ลากวงกลมไปวางบนกล่องสีได้เลย');
