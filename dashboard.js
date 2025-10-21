const data = {
    day: {
        colony: { value: '2,458', change: '+5.2%' },
        honey: { value: '8.4 kg', change: '+3.1%' },
        health: { value: '88%', change: '-1.2%' },
        forage: { value: '92%', change: '+2.4%' },
        flights: [45, 52, 38, 24, 33, 48, 52, 65, 59, 80, 81, 76],
        activities: [
            { icon: 'cloud-sun', title: 'Cuaca Cerah', desc: 'Kondisi ideal untuk penerbangan', time: '2 jam lalu' },
            { icon: 'flower', title: 'Pollen Berlimpah', desc: 'Sumber pollen tersedia banyak', time: '5 jam lalu' },
            { icon: 'temperature-high', title: 'Suhu Optimal', desc: 'Suhu sarang stabil 34.5°C', time: '8 jam lalu' },
            { icon: 'tint', title: 'Kelembapan Normal', desc: 'Tingkat kelembapan 65%', time: '1 hari lalu' }
        ],
        temp: '34.5°C',
        humidity: '65%',
        co2: '0.8%',
        pollen: '72%'
    },
    week: {
        colony: { value: '8,742', change: '+8.7%' },
        honey: { value: '28.6 kg', change: '+5.4%' },
        health: { value: '84%', change: '+1.8%' },
        forage: { value: '89%', change: '+3.2%' },
        flights: [65, 59, 80, 81, 56, 55, 70, 75, 82, 78, 76, 80],
        activities: [
            { icon: 'cloud-rain', title: 'Hujan Ringan', desc: 'Aktivitas penerbangan berkurang', time: '2 hari lalu' },
            { icon: 'wind', title: 'Angin Kencang', desc: 'Penerbangan terbatas pagi hari', time: '3 hari lalu' },
            { icon: 'seedling', title: 'Musim Bunga', desc: 'Banyak tanaman mulai berbunga', time: '4 hari lalu' },
            { icon: 'bug', title: 'Pestisida', desc: 'Area bebas pestisida minggu ini', time: '6 hari lalu' }
        ],
        temp: '34.2°C',
        humidity: '68%',
        co2: '0.7%',
        pollen: '78%'
    },
    month: {
        colony: { value: '12,584', change: '+12.5%' },
        honey: { value: '42.6 kg', change: '+8.3%' },
        health: { value: '86%', change: '-2.1%' },
        forage: { value: '94%', change: '+1.2%' },
        flights: [65, 59, 80, 81, 56, 55, 70, 75, 82, 78, 76, 80, 85, 82, 79, 84, 88, 85, 90, 87, 92, 89, 95, 91, 88, 86, 90, 92, 95, 94],
        activities: [
            { icon: 'sun', title: 'Musim Panas', desc: 'Produktivitas koloni meningkat', time: '1 minggu lalu' },
            { icon: 'jar', title: 'Panen Madu', desc: 'Panen madu pertama bulan ini', time: '2 minggu lalu' },
            { icon: 'crown', title: 'Ratu Baru', desc: 'Ratu baru telah bertelur', time: '3 minggu lalu' },
            { icon: 'home', title: 'Sarang Baru', desc: '2 sarang baru ditambahkan', time: '4 minggu lalu' }
        ],
        temp: '34.8°C',
        humidity: '62%',
        co2: '0.9%',
        pollen: '85%'
    },
    year: {
        colony: { value: '154,892', change: '+24.8%' },
        honey: { value: '528.4 kg', change: '+18.6%' },
        health: { value: '89%', change: '+3.2%' },
        forage: { value: '91%', change: '+2.8%' },
        flights: [65, 59, 80, 81, 56, 55, 70, 75, 82, 78, 76, 80],
        activities: [
            { icon: 'snowflake', title: 'Musim Dingin', desc: 'Aktivitas koloni menurun', time: '2 bulan lalu' },
            { icon: 'leaf', title: 'Musim Semi', desc: 'Koloni mulai aktif kembali', time: '4 bulan lalu' },
            { icon: 'fire', title: 'Musim Panas', desc: 'Puncak produktivitas madu', time: '6 bulan lalu' },
            { icon: 'award', title: 'Rekor Produksi', desc: 'Produksi madu tertinggi', time: '11 bulan lalu' }
        ],
        temp: '35.1°C',
        humidity: '60%',
        co2: '1.1%',
        pollen: '88%'
    }
};

function createBarChart(containerId, data) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    const maxValue = Math.max(...data);
    const barWidth = (100 / data.length) - 2;
    
    data.forEach((value, index) => {
        const barHeight = (value / maxValue) * 100;
        const bar = document.createElement('div');
        bar.className = 'chart-bar';
        bar.style.height = `${barHeight}%`;
        bar.style.left = `${index * (100 / data.length)}%`;
        bar.style.width = `${barWidth}%`;
        bar.style.background = 'var(--gradient)';
        bar.style.animationDelay = `${index * 0.05}s`;
        container.appendChild(bar);
    });
}

function updateActivities(activities) {
    const container = document.getElementById('activityList');
    container.innerHTML = '';
    
    activities.forEach(activity => {
        const item = document.createElement('div');
        item.className = 'activity-item';
        item.innerHTML = `
            <div class="activity-icon">
                <i class="fas fa-${activity.icon}"></i>
            </div>
            <div class="activity-info">
                <div class="activity-title">${activity.title}</div>
                <div class="activity-desc">${activity.desc}</div>
            </div>
            <div class="activity-time">${activity.time}</div>
        `;
        container.appendChild(item);
    });
}

function updateDashboard(period) {
    const periodData = data[period];
                
    document.getElementById('colony-value').textContent = periodData.colony.value;
    document.getElementById('colony-change').textContent = periodData.colony.change;
    document.getElementById('honey-value').textContent = periodData.honey.value;
    document.getElementById('honey-change').textContent = periodData.honey.change;
    document.getElementById('health-value').textContent = periodData.health.value;
    document.getElementById('health-change').textContent = periodData.health.change;
    document.getElementById('forage-value').textContent = periodData.forage.value;
    document.getElementById('forage-change').textContent = periodData.forage.change;
                
    createBarChart('flightChart', periodData.flights);
                
    updateActivities(periodData.activities);
    
    document.getElementById('temp-value').textContent = periodData.temp;
    document.getElementById('humidity-value').textContent = periodData.humidity;
    document.getElementById('co2-value').textContent = periodData.co2;
    document.getElementById('pollen-value').textContent = periodData.pollen;
}

document.addEventListener('DOMContentLoaded', () => {
    updateDashboard('day');
    
    document.querySelectorAll('.filter-btn').forEach(button => {
        button.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            
            this.classList.add('active');
            
            const period = this.getAttribute('data-period');
            updateDashboard(period);
        });
    });
});