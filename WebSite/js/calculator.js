/**
 * Upgraded Calculator logic with High-end animations and more utility
 */

// Calorie Calculation RER and DER
function calculateCalories() {
    const weightInput = document.getElementById('cat-weight').value;
    const factorSelect = document.getElementById('activity-level').value;
    
    const weight = parseFloat(weightInput);
    const activityFactor = parseFloat(factorSelect);
    
    if (isNaN(weight) || weight <= 0) {
        alert("拜託輸入正確的體重啦！喵～");
        return;
    }
    
    // Formula: RER = 70 * (weight ^ 0.75)
    const rer = 70 * Math.pow(weight, 0.75);
    const der = rer * activityFactor;
    
    const rerEl = document.getElementById('rer-result');
    const derEl = document.getElementById('der-result');
    
    rerEl.textContent = rer.toFixed(1);
    derEl.textContent = der.toFixed(1);
    
    // Staggered Result Animation
    rerEl.classList.remove('animate-reveal');
    derEl.classList.remove('animate-reveal');
    void rerEl.offsetWidth; // force reflow
    rerEl.classList.add('animate-reveal');
    derEl.classList.add('animate-reveal');
}

// Water Intake Calculation
function calculateWater() {
    const weightInput = document.getElementById('water-weight').value;
    const dietType = document.getElementById('diet-type').value;
    
    const weight = parseFloat(weightInput);
    
    if (isNaN(weight) || weight <= 0) {
        alert("請輸入正確的體重！");
        return;
    }
    
    const waterMin = weight * 40;
    const waterMax = weight * 60;
    
    let recommendation = `💧 每日建議總飲水量： 約 ${waterMin.toFixed(0)} ~ ${waterMax.toFixed(0)} ml\n（此數值包含由食物攝取的水分）`;
    
    if (dietType === 'dry') {
        recommendation += "\n\n⚠️ 【注意】：乾糧含水量不到10%，貓咪需要額外攝取大量水分！建議多利用流動水盆、在罐罐加水等方式。";
        document.getElementById('water-bar').style.width = '20%';
    } else if (dietType === 'wet') {
        recommendation += "\n\n✨ 【非常棒】：主食罐/生食的含水量約為70%-80%，貓咪的大部分水分已隨食物無痛攝取，但日常仍需準備乾淨流動飲水喔！";
        document.getElementById('water-bar').style.width = '1000px'; // Overflow logic for fun
        document.getElementById('water-bar').style.width = '90%';
    } else {
        recommendation += "\n\n✔️ 【提醒】：半濕半乾飲食除了顧及水分外，注意乾糧與生食/罐頭應相隔一段時間餵食，保護腸胃健康！";
        document.getElementById('water-bar').style.width = '55%';
    }
    
    const waterResEl = document.getElementById('water-result');
    waterResEl.innerText = recommendation;
    waterResEl.animate([{opacity: 0, transform: 'translateX(-10px)'}, {opacity: 1, transform: 'translateX(0)'}], {duration: 500});
}

// Generate Transition Schedule (New Feature)
function generateSchedule() {
    const container = document.getElementById('schedule-container');
    const type = document.getElementById('transition-type').value;
    
    container.innerHTML = '';
    container.classList.remove('hidden');
    
    // Proportions [Old Food %, New Food %] for 7 days
    const schedule = [
        [75, 25], // Day 1-2
        [75, 25],
        [50, 50], // Day 3-4
        [50, 50],
        [25, 75], // Day 5-6
        [25, 75],
        [0, 100]  // Day 7
    ];
    
    schedule.forEach((day, index) => {
        const dayDiv = document.createElement('div');
        dayDiv.className = `bg-brand-light/20 p-4 rounded-2xl flex flex-col items-center animate-reveal stagger-${(index % 5) + 1}`;
        
        const oldBarWidth = day[0];
        const newBarWidth = day[1];
        
        dayDiv.innerHTML = `
            <span class="text-[10px] font-bold text-brand uppercase tracking-widest mb-3">Day ${index + 1}</span>
            <div class="w-full h-12 flex flex-col items-center justify-center space-y-1 mb-2">
                 <div class="w-full h-2 bg-gray-200 rounded-full overflow-hidden flex">
                    <div class="h-full bg-brand/30" style="width: ${oldBarWidth}%"></div>
                    <div class="h-full bg-brand" style="width: ${newBarWidth}%"></div>
                 </div>
                 <span class="text-[10px] text-gray-500 font-bold">${oldBarWidth}%舊 | ${newBarWidth}%新</span>
            </div>
        `;
        container.appendChild(dayDiv);
    });
    
    container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
