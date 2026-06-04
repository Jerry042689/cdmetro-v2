document.addEventListener('DOMContentLoaded', () => {
    const progress = ((cumulativeToNow / ANNUAL_TARGET) * 100).toFixed(1);
    document.getElementById('cumulativeFlow').innerHTML = cumulativeToNow + ' <small>万人次</small>';
    document.getElementById('progressPercent').innerText = progress + '%';

    document.getElementById('yesterdayTotal').innerText = yesterdayData.total + ' 万';
    document.getElementById('yesterdayIntensity').innerText = yesterdayData.intensity + ' 万/公里';
    document.getElementById('yesterdayIn').innerText = yesterdayData.inFlow + ' 万';
    document.getElementById('yesterdayTransfer').innerText = yesterdayData.transfer + ' 万';
    document.getElementById('topLineName').innerText = yesterdayData.topLine.name;
    document.getElementById('topLineValue').innerText = yesterdayData.topLine.value + ' 万';
    document.getElementById('topStationName').innerText = yesterdayData.topStation.name;
    document.getElementById('topStationValue').innerText = yesterdayData.topStation.total + ' 万';

    populateSelectors();
    queryNetwork();
    showYesterdayLines();
    showYesterdayStations();
});

function populateSelectors() {
    const years = [2023, 2024, 2025];
    const months = Array.from({length:12}, (_,i) => i+1);
    const days = Array.from({length:31}, (_,i) => i+1);
    document.querySelectorAll('select').forEach(sel => {
        const id = sel.id;
        if (id.includes('Year')) {
            years.forEach(y => sel.add(new Option(y + '年', y)));
            sel.value = 2025;
        } else if (id.includes('Month')) {
            months.forEach(m => sel.add(new Option(m + '月', m)));
            sel.value = 5;
        } else if (id.includes('Day')) {
            days.forEach(d => sel.add(new Option(d + '日', d)));
            sel.value = 26;
        }
    });
    const lineSel = document.getElementById('lineSelect');
    LINE_NAMES.forEach(l => lineSel.add(new Option(l, l)));
    lineSel.value = '1号线';
    const stationSel = document.getElementById('stationSelect');
    stationList.forEach(s => stationSel.add(new Option(s, s)));
    stationSel.value = '春熙路';
}

function getDateString(y, m, d) {
    return `${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
}

function queryNetwork() {
    const y = +document.getElementById('netYear').value;
    const m = +document.getElementById('netMonth').value;
    const d = +document.getElementById('netDay').value;
    const cur = new Date(y, m-1, d);
    cur.setDate(cur.getDate() - 3);
    const dates = [], values = [];
    for (let i = 0; i < 7; i++) {
        const dt = new Date(cur); dt.setDate(dt.getDate() + i);
        const ds = dt.toISOString().split('T')[0];
        dates.push(ds.substring(5));
        values.push(historyData[ds]?.total || null);
    }
    renderChart('chartNetwork', networkTrendChart(values, dates));
}

function showYesterdayLines() {
    const lines = historyData[yesterdayStr]?.lines;
    if (lines) renderChart('chartLineHistory', lineBarChart(lines));
}

function queryLine() {
    const line = document.getElementById('lineSelect').value;
    const y = +document.getElementById('lineYear').value;
    const m = +document.getElementById('lineMonth').value;
    const daysInMonth = new Date(y, m, 0).getDate();
    const dates = [], values = [];
    for (let d = 1; d <= daysInMonth; d++) {
        const ds = getDateString(y, m, d);
        dates.push(ds.substring(5));
        values.push(historyData[ds]?.lines?.[line] || null);
    }
    renderChart('chartLineHistory', {
        tooltip: { trigger: 'axis' },
        grid: { left: '10%', right: '5%', top: 20, bottom: 30 },
        xAxis: { type: 'category', data: dates, axisLabel: { color: '#a0c4e6', rotate: 30 } },
        yAxis: { type: 'value', name: '万人次', axisLabel: { color: '#a0c4e6' } },
        series: [{
            name: line, type: 'line', data: values, smooth: true,
            lineStyle: { color: CD_LINE_COLORS[line] || '#00a0e9', width: 3 },
            areaStyle: { color: new echarts.graphic.LinearGradient(0,0,0,1, [{offset:0, color:'rgba(0,160,233,0.3)'},{offset:1, color:'rgba(0,160,233,0.02)'}]) }
        }]
    });
}

function showYesterdayStations() {
    const stations = historyData[yesterdayStr]?.stations;
    if (!stations) return;
    const sorted = Object.entries(stations).sort((a,b) => b[1] - a[1]).slice(0, 10);
    const top10 = sorted.map(([name, total]) => ({ name, total }));
    renderChart('chartStationHistory', stationBarChart(top10));
}

function queryStation() {
    const station = document.getElementById('stationSelect').value;
    const y = +document.getElementById('stationYear').value;
    const m = +document.getElementById('stationMonth').value;
    const daysInMonth = new Date(y, m, 0).getDate();
    const dates = [], values = [];
    for (let d = 1; d <= daysInMonth; d++) {
        const ds = getDateString(y, m, d);
        dates.push(ds.substring(5));
        values.push(historyData[ds]?.stations?.[station] || null);
    }
    renderChart('chartStationHistory', stationHistoryChart(values, dates, station));
}