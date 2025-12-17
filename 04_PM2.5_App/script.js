// API Configuration
const API_TOKEN = '04b5f4b185e87511a9d2aac8f7603c15ce430546'; // สำหรับ demo ใช้ token นี้ (จำกัดเฉพาะเมือง Shanghai)
const API_BASE_URL = 'https://api.waqi.info/feed';

// อ้างอิงองค์ประกอบ HTML
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const loading = document.getElementById('loading');
const errorMessage = document.getElementById('errorMessage');
const errorText = document.getElementById('errorText');
const dataContainer = document.getElementById('dataContainer');
const cityName = document.getElementById('cityName');
const stationInfo = document.getElementById('stationInfo');
const pmDisplay = document.getElementById('pmDisplay');
const pmValue = document.getElementById('pmValue');
const pmStatus = document.getElementById('pmStatus');
const temperature = document.getElementById('temperature');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');
const pm25Value = document.getElementById('pm25Value');
const updateTime = document.getElementById('updateTime');
const cityButtons = document.querySelectorAll('.city-btn');

// ฟังก์ชันดึงข้อมูลจาก API
async function fetchAirQualityData(city) {
    try {
        showLoading();
        hideError();
        hideData();

        const url = `${API_BASE_URL}/${encodeURIComponent(city)}/?token=${API_TOKEN}`;
        console.log('Fetching data from:', url);

        const response = await fetch(url);
        const data = await response.json();

        console.log('API Response:', data);

        if (data.status === 'ok') {
            displayData(data.data);
        } else if (data.status === 'error') {
            showError('ไม่พบข้อมูลเมืองที่ค้นหา กรุณาลองใหม่อีกครั้ง');
        } else {
            showError('เกิดข้อผิดพลาดในการดึงข้อมูล');
        }
    } catch (error) {
        console.error('Error fetching data:', error);
        showError('ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้ กรุณาตรวจสอบการเชื่อมต่ออินเทอร์เน็ต');
    } finally {
        hideLoading();
    }
}

// ฟังก์ชันแสดงข้อมูล
function displayData(data) {
    console.log('Displaying data:', data);

    // ชื่อเมืองและสถานี
    cityName.textContent = data.city.name;
    stationInfo.textContent = `Station: ${data.city.name}`;

    // AQI (Air Quality Index)
    const aqi = data.aqi;
    pmValue.textContent = aqi;

    // กำหนดสีและสถานะตาม AQI
    const aqiInfo = getAQIInfo(aqi);
    pmStatus.textContent = aqiInfo.status;
    pmDisplay.className = 'pm-display ' + aqiInfo.class;

    // ข้อมูลสภาพอากาศ
    const iaqi = data.iaqi;

    // อุณหภูมิ
    if (iaqi.t) {
        temperature.textContent = `${iaqi.t.v}°C`;
    } else {
        temperature.textContent = 'N/A';
    }

    // ความชื้น
    if (iaqi.h) {
        humidity.textContent = `${iaqi.h.v}%`;
    } else {
        humidity.textContent = 'N/A';
    }

    // ความเร็วลม
    if (iaqi.w) {
        windSpeed.textContent = `${iaqi.w.v} m/s`;
    } else {
        windSpeed.textContent = 'N/A';
    }

    // PM 2.5
    if (iaqi.pm25) {
        pm25Value.textContent = `${iaqi.pm25.v} µg/m³`;
    } else {
        pm25Value.textContent = 'N/A';
    }

    // เวลาอัพเดท
    const updateTimeValue = new Date(data.time.iso);
    updateTime.textContent = updateTimeValue.toLocaleString('th-TH', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    showData();
}

// ฟังก์ชันกำหนดสถานะและสีตาม AQI
function getAQIInfo(aqi) {
    if (aqi <= 50) {
        return { status: 'ดีมาก (Good)', class: 'good' };
    } else if (aqi <= 100) {
        return { status: 'ปานกลาง (Moderate)', class: 'moderate' };
    } else if (aqi <= 150) {
        return { status: 'ไม่ดีต่อกลุ่มเสี่ยง (Unhealthy for Sensitive)', class: 'unhealthy-sensitive' };
    } else if (aqi <= 200) {
        return { status: 'ไม่ดี (Unhealthy)', class: 'unhealthy' };
    } else if (aqi <= 300) {
        return { status: 'ไม่ดีมาก (Very Unhealthy)', class: 'very-unhealthy' };
    } else {
        return { status: 'อันตราย (Hazardous)', class: 'hazardous' };
    }
}

// ฟังก์ชันแสดง/ซ่อน UI
function showLoading() {
    loading.classList.add('show');
}

function hideLoading() {
    loading.classList.remove('show');
}

function showError(message) {
    errorText.textContent = message;
    errorMessage.classList.add('show');
}

function hideError() {
    errorMessage.classList.remove('show');
}

function showData() {
    dataContainer.classList.add('show');
}

function hideData() {
    dataContainer.classList.remove('show');
}

// ฟังก์ชันค้นหา
function searchCity() {
    const city = cityInput.value.trim();
    if (city) {
        fetchAirQualityData(city);
    } else {
        showError('กรุณาใส่ชื่อเมืองที่ต้องการค้นหา');
    }
}

// Event Listeners
searchBtn.addEventListener('click', searchCity);

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchCity();
    }
});

// Event listeners สำหรับปุ่มเมืองยอดนิยม
cityButtons.forEach(button => {
    button.addEventListener('click', () => {
        const city = button.dataset.city;
        cityInput.value = city;
        fetchAirQualityData(city);
    });
});

// โหลดข้อมูล Shanghai เป็นค่าเริ่มต้น
window.addEventListener('load', () => {
    fetchAirQualityData('shanghai');
});

console.log('PM2.5 Monitor App พร้อมใช้งาน!');
console.log('หมายเหตุ: หากใช้ token demo จะดูข้อมูลได้เฉพาะ Shanghai เท่านั้น');
console.log('สมัคร API token ฟรีได้ที่: https://aqicn.org/data-platform/token');
