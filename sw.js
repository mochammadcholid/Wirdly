document.addEventListener("DOMContentLoaded", () => {
    console.log("Wirdly script loaded successfully!");

    // Fungsi untuk memuat data JSON
    async function loadWirdData() {
        try {
            const response = await fetch('data.json');
            if (!response.ok) {
                throw new Error('Gagal memuat data JSON');
            }
            const data = await response.json();
            
            // Ubah judul aplikasi di HTML jika elemennya ada
            const titleElement = document.querySelector('title');
            if (titleElement) {
                titleElement.textContent = data.appName;
            }

            // Render data ke dalam elemen kontainer (jika ada di HTML)
            renderWirds(data.wirds);
        } catch (error) {
            console.error('Terjadi kesalahan:', error);
        }
    }

    // Fungsi untuk menampilkan daftar wirid ke DOM
    function renderWirds(wirds) {
        const container = document.getElementById('wird-container');
        if (!container) return; // Jika kontainer belum dibuat di HTML

        container.innerHTML = '';
        wirds.forEach(item => {
            const card = document.createElement('div');
            card.className = "bg-white p-4 rounded-xl shadow-soft mb-4 border border-gray-100";
            card.innerHTML = `
                <div class="flex justify-between items-center mb-2">
                    <span class="text-xs font-semibold px-2.5 py-1 bg-surface text-muted rounded-full">${item.type}</span>
                    <span class="text-xl font-arabic text-ink">${item.arabic}</span>
                </div>
                <h3 class="text-lg font-bold text-ink">${item.title}</h3>
                <p class="text-sm text-muted mb-2">${item.translation}</p>
                <p class="text-xs text-gray-500">${item.description}</p>
            `;
            container.appendChild(card);
        });
    }

    // Jalankan fungsi pemuatan data
    loadWirdData();
});
