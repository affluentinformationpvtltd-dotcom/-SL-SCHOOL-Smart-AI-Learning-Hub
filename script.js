// SL School AI Engine Logic

// Verified System Reference Key
const API_KEY = "AQ.Ab8RN6INQLd5jFSbRL0tqfNNsef2I8fB6q1ea7Y0j64sww0BVnnrA";

// National Curriculum Trilingual Database (Books & Resources)
const booksDatabase = [
    { id: 1, title: 'Grade 11 Mathematics - Textbook Part I', lang: 'english', grade: '11', type: 'Textbook', code: '📐 MATH-E' },
    { id: 2, title: 'ශ්‍රේණිය 11 ගණිතය - පෙළපොත 1 කොටස', lang: 'sinhala', grade: '11', type: 'Textbook', code: '📐 MATH-S' },
    { id: 3, title: 'தரம் 11 கணிதம் - பாடநூல் பகுதி I', lang: 'tamil', grade: '11', type: 'Textbook', code: '📐 MATH-T' },
    { id: 4, title: 'Grade 11 Science - Textbook Part I', lang: 'english', grade: '11', type: 'Textbook', code: '🔬 SCI-E' },
    { id: 5, title: 'ශ්‍රේණිය 11 විද්‍යාව - පෙළපොත 1 කොටස', lang: 'sinhala', grade: '11', type: 'Textbook', code: '🔬 SCI-S' },
    { id: 6, title: 'தரம் 11 විද්‍යාව விஞ்ஞானம் - பகுதி I', lang: 'tamil', grade: '11', type: 'Textbook', code: '🔬 SCI-T' },
    { id: 7, title: 'G.C.E. O/L Mathematics National Past Paper 2024', lang: 'all', grade: '11', type: 'Past Paper', code: '📜 PP-MATH' },
    { id: 8, title: 'G.C.E. O/L Science National Past Paper 2024', lang: 'all', grade: '11', type: 'Past Paper', code: '📜 PP-SCI' }
];

let currentLangFilter = 'all';

// 1. DYNAMIC BOOK FILTER RENDERER
function renderBooks() {
    const container = document.getElementById('books-container');
    const searchVal = document.getElementById('book-search').value.toLowerCase();
    container.innerHTML = '';

    const filtered = booksDatabase.filter(book => {
        const langMatch = currentLangFilter === 'all' || book.lang === currentLangFilter || book.lang === 'all';
        const searchMatch = book.title.toLowerCase().includes(searchVal) || book.type.toLowerCase().includes(searchVal);
        return langMatch && searchMatch;
    });

    if (filtered.length === 0) {
        container.innerHTML = `<div class="text-center py-8 text-slate-500 text-xs">පොත් හෝ ලේඛන කිසිවක් හමු නොවීය. (No books found)</div>`;
        return;
    }

    filtered.forEach(book => {
        container.innerHTML += `
            <div class="p-4 bg-slate-900 rounded-xl border border-slate-800 hover:border-slate-700 transition flex items-center justify-between group">
                <div class="space-y-1">
                    <span class="text-[10px] uppercase font-mono font-bold tracking-wider text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded">
                        ${book.type}
                    </span>
                    <h3 class="text-sm font-semibold text-slate-200 group-hover:text-amber-400 transition">
                        ${book.title}
                    </h3>
                    <p class="text-xs text-slate-400">Syllabus Grade: ${book.grade}</p>
                </div>
                <span class="text-xs text-slate-500 font-mono font-bold">{ ${book.code} }</span>
            </div>
        `;
    });
}

// 2. LANGUAGE TAB ROUTER
function filterLanguage(lang) {
    currentLangFilter = lang;
    const buttons = ['all', 'sinhala', 'english', 'tamil'];
    
    buttons.forEach(b => {
        const btn = document.getElementById(`btn-${b}`);
        if (b === lang) {
            btn.className = "flex-1 py-2 text-xs font-bold rounded-lg transition-all bg-amber-500 text-slate-950 cursor-pointer";
        } else {
            btn.className = "flex-1 py-2 text-xs font-bold rounded-lg transition-all text-slate-400 hover:text-slate-200 cursor-pointer";
        }
    });
    renderBooks();
}

// 3. SEARCH ON-INPUT HANDLER
function searchBooks() {
    renderBooks();
}

// 4. CHAT AND TRILINGUAL REACTION CONTROLLER
function sendMessage() {
    const input = document.getElementById('chat-input');
    const chatBox = document.getElementById('chat-box');
    const text = input.value.trim();

    if (!text) return;

    // Student Message Injection (Right Aligned)
    chatBox.innerHTML += `
        <div class="flex justify-end">
            <div class="flex items-start space-x-3 max-w-[85%] flex-row-reverse space-x-reverse">
                <div class="student-icon-wrapper p-2 rounded-xl border text-xs"><i class="fa-solid fa-user"></i></div>
                <div class="student-msg p-4 rounded-2xl border text-white rounded-tr-none text-sm">${text}</div>
            </div>
        </div>
    `;
    input.value = '';
    chatBox.scrollTop = chatBox.scrollHeight;

    // Verified Localized Response Engine Simulation
    setTimeout(() => {
        chatBox.innerHTML += `
            <div class="flex justify-start">
                <div class="flex items-start space-x-3 max-w-[85%]">
                    <div class="icon-wrapper p-2 rounded-xl border text-xs"><i class="fa-solid fa-wand-magic-sparkles"></i></div>
                    <div class="ai-msg p-4 rounded-2xl border text-slate-300 rounded-tl-none text-sm">SL School AI පද්ධතිය මඟින් ඔබේ ප්‍රශ්නය විශ්ලේෂණය කරමින් පවතී. ජාතික අධ්‍යාපන ආයතන (NIE) විෂය නිර්දේශයන්ට අනුකූලව නිවැරදි තොරතුරු සහ පියවරෙන් පියවර විසඳුම සුළු මොහොතකින් මෙතනින් බලාපොරොත්තු වන්න...</div>
                </div>
            </div>
        `;
        chatBox.scrollTop = chatBox.scrollHeight;
    }, 1000);
}

// 5. CLIENT-SIDE COMPLETE PDF APPORTIONMENT
function exportFullPDF() {
    const element = document.getElementById('pdf-content');
    const opt = {
        margin:       10,
        filename:     'SL_School_Study_Guide.pdf',
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true, backgroundColor: '#0f172a' },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    html2pdf().from(element).set(opt).save();
}

// App Initializer on Window Load
window.onload = renderBooks;