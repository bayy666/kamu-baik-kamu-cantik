const express = require('express');
const app = express();
const path = require('path');

app.use(express.static(path.join(__dirname, 'public')));
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/index.html'));
});

const PORT = 3000;
const os = require('os');

// Fungsi untuk dapetin IP address lokal
function getLocalIP() {
    const interfaces = os.networkInterfaces();
    for (const name of Object.keys(interfaces)) {
        for (const iface of interfaces[name]) {
            // Skip internal dan non-ipv4
            if (iface.family === 'IPv4' && !iface.internal) {
                return iface.address;
            }
        }
    }
    return 'localhost';
}

app.listen(PORT, '0.0.0.0', () => {
    const localIP = getLocalIP();
    console.log(`\n===========================================`);
    console.log(`🌐 Bucinator berjalan di:`);
    console.log(`   Komputer ini: http://localhost:${PORT}`);
    console.log(`   Dari HP/Device lain: http://${localIP}:${PORT}`);
    console.log(`===========================================\n`);
    console.log(`📱 Cara buka di HP pacar bos:`);
    console.log(`   1. Pastikan HP connect WiFi yang sama`);
    console.log(`   2. Buka browser di HP`);
    console.log(`   3. Ketik: http://${localIP}:${PORT}`);
    console.log(`===========================================\n`);
});