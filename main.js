// Toshkent koordinatalari bo'yicha tekin va ochiq API
const url = "https://api.open-meteo.com/v1/forecast?latitude=41.2646&longitude=69.2163&current=temperature_2m";

async function checkWeather() {
    try {
        const response = await fetch(url);
        const data = await response.json();
        
        // Open-Meteo obyekti strukturasi boshqacha, shuning uchun console logni bunday yozasiz:
        console.log("Shahar: Tashkent");
        console.log(`Harorat: ${data.current.temperature_2m}°C`);
    } catch (error) {
        console.error("Xatolik:", error);
    }
}

checkWeather();