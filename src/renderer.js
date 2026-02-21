let data = JSON.parse(localStorage.getItem('netWorthData')) || {
    assets: [{ name: 'Hotovost', value: 20000, rate: 0 }, { name: 'Bankovní účet', value: 240000, rate: 0 }],
    liabilities: [{ name: 'Kreditka', value: 0, rate: 0 }]
};

function render() {
    renderCategory('assetsList', data.assets, 'asset');
    renderCategory('liabilitiesList', data.liabilities, 'liability');
    calculateTotal();
    updateChart();
}

function renderCategory(elementId, items, type) {
    const container = document.getElementById(elementId);
    container.innerHTML = '';
    items.forEach((item, index) => {
        // Záchrana pro stará data, která ještě nemají rate
        const rateValue = item.rate || 0;

        const row = document.createElement('div');
        row.className = 'input-row';
        row.innerHTML = `
            <input type="text" value="${item.name}" placeholder="Název" oninput="updateName('${type}', ${index}, this.value)">
            <input type="number" class="val-input" value="${item.value}" placeholder="Částka" oninput="updateValue('${type}', ${index}, this.value)">
            
            <div class="rate-wrapper" title="Roční zhodnocení (p.a.)">
                <input type="number" class="rate-input" step="0.1" value="${rateValue}" oninput="updateRate('${type}', ${index}, this.value)">
                <span class="rate-symbol">%</span>
            </div>

            <button class="btn-del" onclick="removeField('${type}', ${index})"><span>&times;</span></button>
        `;
        container.appendChild(row);
    });
}

function calculateTotal() {
    let totalAssets = 0;
    let totalLiabs = 0;
    let monthlyGain = 0;

    for (let item of data.assets) {
        const val = Number(item.value) || 0;
        const rate = Number(item.rate) || 0;

        totalAssets = totalAssets + val;
        monthlyGain = monthlyGain + (val * (rate / 100) / 12 * 0.85);
    }

    for (let item of data.liabilities) {
        const val = Number(item.value) || 0;
        const rate = Number(item.rate) || 0;

        totalLiabs = totalLiabs + val;
        monthlyGain = monthlyGain - (val * (rate / 100) / 12);
    }

    // výpočet čistého jmění
    const netWorth = totalAssets - totalLiabs;
    document.getElementById('netWorthValue').innerText = netWorth.toLocaleString('cs-CZ') + ' Kč';

    // Zápis měsíčního zisku/ztráty
    const gainEl = document.getElementById('monthlyGainValue');
    const roundedGain = Math.round(monthlyGain);

    if (roundedGain > 0) {
        gainEl.innerText = `+ ${roundedGain.toLocaleString()} Kč / měsíc`;
        gainEl.className = 'monthly-gain positive';
    } else if (roundedGain < 0) {
        // Minus se přidá samo díky zápornému číslu
        gainEl.innerText = `${roundedGain.toLocaleString()} Kč / měsíc`;
        gainEl.className = 'monthly-gain negative';
    } else {
        gainEl.innerText = `0 Kč / měsíc`;
        gainEl.className = 'monthly-gain neutral';
    }
}

function updateValue(type, index, value) {
    if (type === 'asset') data.assets[index].value = value;
    else data.liabilities[index].value = value;
    calculateTotal();
    updateChart();
}

function updateName(type, index, name) {
    if (type === 'asset') data.assets[index].name = name;
    else data.liabilities[index].name = name;
}

function updateChart() {
    const pieBtn = document.getElementById('pieBtn');
    const isPieActive = pieBtn.classList.contains('active');

    if (isPieActive) {
        renderPieChart(pieBtn);
    } else {
        const lineBtn = document.querySelector('.sub-tab-btn:not(#pieBtn)');
        renderLineChart(lineBtn);
    }
}

function updateRate(type, index, rate) {
    if (type === 'asset') data.assets[index].rate = rate;
    else data.liabilities[index].rate = rate;
    calculateTotal();
}

function addNewField(type) {
    data[type === 'asset' ? 'assets' : 'liabilities'].push({ name: '', value: 0, rate: 0 });
    render();
}

function removeField(type, index) {
    data[type === 'asset' ? 'assets' : 'liabilities'].splice(index, 1);
    render();
}

function saveData() {
    localStorage.setItem('netWorthData', JSON.stringify(data));
    const btn = document.querySelector('.btn-save');
    btn.classList.add('saved-flash');
    setTimeout(() => btn.classList.remove('saved-flash'), 400);
}

let myChart = null;

function renderPieChart(btn) {
    updateSubTabs(btn);
    const ctx = document.getElementById('myChart').getContext('2d');

    if (myChart) myChart.destroy();

    // Data pro graf
    const labels = data.assets.map(a => a.name);
    const values = data.assets.map(a => a.value);

    myChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: values,
                backgroundColor: [
                    'rgba(59, 130, 246, 0.8)',  // Apple Blue
                    'rgba(16, 185, 129, 0.8)',  // Emerald Green
                    'rgba(99, 102, 241, 0.8)',  // Indigo
                    'rgba(245, 158, 11, 0.8)',  // Amber
                    'rgba(236, 72, 153, 0.8)'   // Pink
                ],
                borderColor: '#ffffff',
                borderWidth: 2,
                hoverOffset: 15
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '70%',
            layout: {
                padding: 20
            },
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: '#374151',
                        usePointStyle: true,
                        padding: 25,
                        font: {
                            size: 13,
                            family: "'Inter', sans-serif"
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    titleColor: '#111827',
                    bodyColor: '#374151',
                    borderColor: 'rgba(0, 0, 0, 0.1)',
                    borderWidth: 1,
                    padding: 12,
                    boxPadding: 6,
                    usePointStyle: true,
                    callbacks: {
                        // Přidá Kč za číslo v tooltipu
                        label: function(context) {
                            let label = context.label || '';
                            if (label) {
                                label += ': ';
                            }
                            if (context.parsed !== null) {
                                label += context.parsed.toLocaleString() + ' Kč';
                            }
                            return label;
                        }
                    }
                }
            },
            animation: {
                animateScale: true,
                animateRotate: true
            }
        }
    });
}

function renderLineChart(btn) {
    updateSubTabs(btn);
    const ctx = document.getElementById('myChart').getContext('2d');
    if (myChart) myChart.destroy();

    myChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Září', 'Říjen', 'Listopad', 'Prosinec', 'Leden', 'Únor'],
            datasets: [{
                label: 'Čisté jmění',
                data: [180000, 210000, 195000, 230000, 255000, calculateNetWorth()],
                borderColor: '#007aff',
                borderWidth: 4,
                pointBackgroundColor: '#ffffff',
                pointBorderColor: '#007aff',
                pointRadius: 6,
                backgroundColor: (context) => {
                    const chart = context.chart;
                    const {ctx, chartArea} = chart;
                    if (!chartArea) return null;
                    const gradient = ctx.createLinearGradient(0, chartArea.bottom, 0, chartArea.top);
                    gradient.addColorStop(0, 'rgba(0, 122, 255, 0)');
                    gradient.addColorStop(1, 'rgba(0, 122, 255, 0.15)');
                    return gradient;
                },
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    display: true,
                    grid: { display: true, color: 'rgba(0,0,0,0.03)' },
                    ticks: { color: '#86868b' }
                },
                x: {
                    display: true,
                    grid: { display: false },
                    ticks: { color: '#86868b' }
                }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });
}

function updateSubTabs(btn) {
    document.querySelectorAll('.sub-tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}

function calculateNetWorth() {
    let sumAssets = 0;
    let sumLiabilities = 0;

    for (let i = 0; i < data.assets.length; i++) {
        sumAssets += Number(data.assets[i].value) || 0;
    }

    for (let i = 0; i < data.liabilities.length; i++) {
        sumLiabilities += Number(data.liabilities[i].value) || 0;
    }

    return sumAssets - sumLiabilities;
}

function updateDateLabel() {
    const now = new Date();
    const date = now.toLocaleDateString('cs-CZ', { month: 'long', year: 'numeric' });
    document.getElementById('currentDateLabel').innerText = date.charAt(0).toUpperCase() + date.slice(1);
}

updateDateLabel();
render();