// Shared Header and Footer Component Injection
document.addEventListener("DOMContentLoaded", () => {
    const headerHTML = `
    <nav class="bg-white/90 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100 transition-all duration-300">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between h-20">
                <div class="flex items-center">
                    <a href="index.html" class="flex-shrink-0 flex items-center space-x-2">
                        <span class="text-2xl font-bold tracking-widest text-[#4A4A4A]">一家是<span class="text-brand">貓</span></span>
                    </a>
                </div>
                <div class="hidden sm:ml-6 sm:flex sm:items-center space-x-8">
                    <a href="knowledge.html" class="text-gray-500 hover:text-brand px-3 py-2 text-sm font-medium transition-colors">小嫩嫰區</a>
                    <a href="courses.html" class="text-gray-500 hover:text-brand px-3 py-2 text-sm font-medium transition-colors">達人學堂</a>
                    <a href="interaction.html" class="text-gray-500 hover:text-brand px-3 py-2 text-sm font-medium transition-colors">人貓情感區</a>
                    <a href="tools.html" class="text-gray-500 hover:text-brand px-3 py-2 text-sm font-medium transition-colors">互動工具</a>
                    <a href="shop.html" class="text-gray-500 hover:text-brand px-3 py-2 text-sm font-medium transition-colors">選物電商</a>
                </div>
                <!-- Mobile menu button -->
                <div class="flex items-center sm:hidden">
                    <button type="button" onclick="document.getElementById('mobile-menu').classList.toggle('hidden')" class="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-brand hover:bg-gray-50 focus:outline-none">
                        <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
        <!-- Mobile Menu -->
        <div class="sm:hidden hidden bg-white shadow-lg absolute w-full" id="mobile-menu">
            <div class="pt-2 pb-3 space-y-1">
                <a href="knowledge.html" class="block px-4 py-3 text-base font-medium text-gray-600 hover:text-brand hover:bg-gray-50">小嫩嫰區</a>
                <a href="courses.html" class="block px-4 py-3 text-base font-medium text-gray-600 hover:text-brand hover:bg-gray-50">達人學堂</a>
                <a href="interaction.html" class="block px-4 py-3 text-base font-medium text-gray-600 hover:text-brand hover:bg-gray-50">人貓情感區</a>
                <a href="tools.html" class="block px-4 py-3 text-base font-medium text-gray-600 hover:text-brand hover:bg-gray-50">互動工具</a>
                <a href="shop.html" class="block px-4 py-3 text-base font-medium text-gray-600 hover:text-brand hover:bg-gray-50">選物電商</a>
            </div>
        </div>
    </nav>
    `;

    const footerHTML = `
    <footer class="bg-white border-t border-gray-100 mt-24">
        <div class="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <div class="md:flex md:items-center md:justify-between">
                <div class="flex justify-center md:justify-start space-x-6 md:order-2">
                    <span class="text-gray-400 text-sm">&copy; 2026 一家是貓 Neko Co. All rights reserved.</span>
                </div>
                <div class="mt-8 md:mt-0 md:order-1">
                    <p class="text-center text-sm tracking-widest text-brand">
                        以貓為本・怪可愛美學
                    </p>
                </div>
            </div>
        </div>
    </footer>
    `;

    const headerEl = document.getElementById("layout-header");
    const footerEl = document.getElementById("layout-footer");

    if (headerEl) headerEl.innerHTML = headerHTML;
    if (footerEl) footerEl.innerHTML = footerHTML;
});

// Easter Egg Function for Homepage
function triggerEasterEgg() {
    const moods = [
        "今天主子心情極佳！適合給點心 😸", 
        "今天主子需要獨處空間 😼", 
        "今天主子想玩逗貓棒！ 🏃‍♂️", 
        "主子表示：朕餓了！快放飯！ 🐟",
        "今天適合奴才陪睡 💤"
    ];
    const randomMood = moods[Math.floor(Math.random() * moods.length)];
    const eggElement = document.getElementById('easter-egg-result');
    if(eggElement) {
        eggElement.textContent = randomMood;
        eggElement.classList.remove('hidden');
        eggElement.classList.add('animate-pulse');
        setTimeout(() => eggElement.classList.remove('animate-pulse'), 1000);
    } else {
        alert("🐾 今日貓主子心情：\n" + randomMood);
    }
}
