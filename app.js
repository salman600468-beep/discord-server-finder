// بيانات السيرفرات
const servers = [
    {
        name: "Gaming Server",
        description: "سيرفر للألعاب والترفيه",
        inviteLink: "https://discord.gg/gaming123"
    },
    {
        name: "Programming Hub",
        description: "سيرفر لمحبي البرمجة والتطوير",
        inviteLink: "https://discord.gg/programming456"
    },
    {
        name: "Arabic Community",
        description: "مجتمع عربي للتواصل والنقاش",
        inviteLink: "https://discord.gg/arabic789"
    },
    {
        name: "Design Studio",
        description: "سيرفر متخصص في التصميم والفن",
        inviteLink: "https://discord.gg/design101"
    },
    {
        name: "Music Lovers",
        description: "سيرفر لعشاق الموسيقى والأغاني",
        inviteLink: "https://discord.gg/music202"
    },
    {
        name: "Business Network",
        description: "شبكة تجارية للمشاريع والأعمال",
        inviteLink: "https://discord.gg/business303"
    }
];

// العناصر
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const resultsDiv = document.getElementById('results');

// البحث عند الضغط على الزر
searchBtn.addEventListener('click', performSearch);

// البحث عند الضغط على Enter
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        performSearch();
    }
});

// دالة البحث
function performSearch() {
    const query = searchInput.value.trim().toLowerCase();
    
    if (!query) {
        resultsDiv.innerHTML = '<div class="error-message">⚠️ الرجاء كتابة اسم السيرفر!</div>';
        return;
    }

    // البحث عن السيرفرات
    const results = servers.filter(server => 
        server.name.toLowerCase().includes(query) ||
        server.description.toLowerCase().includes(query)
    );

    // عرض النتائج
    if (results.length === 0) {
        resultsDiv.innerHTML = '<div class="error-message">❌ لم يتم العثور على سيرفر بهذا الاسم</div>';
    } else {
        let html = `<div class="success-message">✅ تم العثور على ${results.length} سيرفر</div>`;
        results.forEach(server => {
            html += `
                <div class="server-card">
                    <div class="server-name">🎮 ${server.name}</div>
                    <div class="server-description">${server.description}</div>
                    <a href="${server.inviteLink}" target="_blank" class="server-link">
                        🔗 انضم الآن
                    </a>
                </div>
            `;
        });
        resultsDiv.innerHTML = html;
    }
}

// عرض رسالة ترحيب عند التحميل
window.addEventListener('load', () => {
    console.log('🎉 أداة البحث عن سيرفرات Discord جاهزة!');
});