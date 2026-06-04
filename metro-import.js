document.getElementById('importBtn').addEventListener('click', () => {
    document.getElementById('fileInput').click();
});

document.getElementById('fileInput').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(ev) {
        try {
            const wb = XLSX.read(new Uint8Array(ev.target.result), {type: 'array'});
            const data = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], {header: 1});
            const importedStations = {};
            for (let i = 1; i < data.length; i++) {
                const row = data[i];
                if (!row || !row[0]) continue;
                const name = String(row[0]).trim();
                const total = parseFloat(row[1]) || 0;
                if (name && total > 0) importedStations[name] = total;
            }
            if (Object.keys(importedStations).length > 0) {
                // 更新昨日车站数据（演示：直接覆盖最高车站信息）
                let maxName = '', maxVal = 0;
                for (let [k, v] of Object.entries(importedStations)) {
                    if (v > maxVal) { maxVal = v; maxName = k; }
                }
                yesterdayData.topStation = { name: maxName, total: maxVal };
                document.getElementById('topStationName').innerText = maxName;
                document.getElementById('topStationValue').innerText = maxVal.toFixed(1) + ' 万';
                alert('数据导入成功！已更新昨日最高车站');
            }
        } catch (err) {
            alert('文件解析失败，请检查格式');
        }
    };
    reader.readAsArrayBuffer(file);
});