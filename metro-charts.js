let chartInstances = {};

function renderChart(domId, option) {
    if (chartInstances[domId]) chartInstances[domId].dispose();
    const dom = document.getElementById(domId);
    if (!dom) return;
    chartInstances[domId] = echarts.init(dom);
    chartInstances[domId].setOption(option);
}

function networkTrendChart(dataList, dateList) {
    return {
        tooltip: { trigger: 'axis' },
        grid: { left: '10%', right: '5%', top: 20, bottom: 30 },
        xAxis: { type: 'category', data: dateList, axisLabel: { color: '#a0c4e6', rotate: 30 } },
        yAxis: { type: 'value', name: '万人次', axisLabel: { color: '#a0c4e6' } },
        series: [{
            data: dataList, type: 'line', smooth: true,
            lineStyle: { color: '#00a0e9', width: 3 },
            areaStyle: { color: new echarts.graphic.LinearGradient(0,0,0,1, [{offset:0, color:'rgba(0,160,233,0.5)'},{offset:1, color:'rgba(0,160,233,0.02)'}]) },
            symbol: 'circle', symbolSize: 6, itemStyle: { color: '#f5a623' }
        }]
    };
}

function lineBarChart(data) {
    // 按固定顺序排列
    const ordered = LINE_ORDER.map(name => ({ name, value: data[name] || 0 }));
    return {
        tooltip: { trigger: 'axis' },
        grid: { left: '25%', right: '8%', top: 10, bottom: 20 },
        xAxis: { type: 'value', axisLabel: { color: '#a0c4e6' } },
        yAxis: {
            type: 'category',
            data: ordered.map(d => d.name),
            axisLabel: { color: '#fff', interval: 0, fontSize: 10 }
        },
        series: [{
            type: 'bar', barWidth: '55%',
            data: ordered.map(d => ({
                value: d.value,
                itemStyle: { color: CD_LINE_COLORS[d.name] || '#00a0e9' }
            })),
            label: { show: true, position: 'right', color: '#fff', fontSize: 10 }
        }]
    };
}

function stationBarChart(data) {
    const rev = [...data].reverse();
    return {
        tooltip: {},
        grid: { left: '30%', right: '8%', top: 10, bottom: 20 },
        xAxis: { type: 'value', axisLabel: { color: '#a0c4e6' } },
        yAxis: { type: 'category', data: rev.map(s => s.name), axisLabel: { color: '#fff', interval: 0, fontSize: 10 } },
        series: [{
            type: 'bar', barWidth: '60%',
            data: rev.map(s => s.total),
            itemStyle: { color: new echarts.graphic.LinearGradient(1,0,0,0, [{offset:0, color:'#e63946'},{offset:1, color:'#f5a623'}]), borderRadius: [0,10,10,0] },
            label: { show: true, position: 'right', color: '#fff', fontSize: 10 }
        }]
    };
}

function stationHistoryChart(dataList, dateList, stationName) {
    return {
        tooltip: { trigger: 'axis' },
        grid: { left: '10%', right: '5%', top: 20, bottom: 30 },
        xAxis: { type: 'category', data: dateList, axisLabel: { color: '#a0c4e6', rotate: 30 } },
        yAxis: { type: 'value', name: '万人次', axisLabel: { color: '#a0c4e6' } },
        series: [{
            name: stationName,
            data: dataList, type: 'line', smooth: true,
            lineStyle: { color: '#f5a623', width: 3 },
            areaStyle: { color: new echarts.graphic.LinearGradient(0,0,0,1, [{offset:0, color:'rgba(245,166,35,0.4)'},{offset:1, color:'rgba(245,166,35,0.02)'}]) },
            symbol: 'circle', symbolSize: 6
        }]
    };
}