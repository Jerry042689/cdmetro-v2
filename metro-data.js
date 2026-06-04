// ======================== 基础配置 ========================
const CD_LINE_COLORS = {
    '1号线':'#0033A0','2号线':'#D70232','3号线':'#F9A01B','4号线':'#5F259F',
    '5号线':'#C5003E','6号线':'#C7006F','7号线':'#6ECFF6','8号线':'#009B63',
    '9号线':'#EF7D00','10号线':'#004B93','13号线':'#FFD100','17号线':'#00A14B',
    '18号线':'#CE0058','19号线':'#CE0058','27号线':'#9B4F96','30号线':'#E31C79',
    '蓉2号线':'#6BC125','资阳线':'#7B3A96'
};

// 固定排序的线路列表
const LINE_ORDER = [
    '1号线','2号线','3号线','4号线','5号线','6号线','7号线','8号线',
    '9号线','10号线','13号线','17号线','18号线','19号线','27号线','30号线',
    '蓉2号线','资阳线'
];
const LINE_NAMES = LINE_ORDER; // 兼容旧代码

const ANNUAL_TARGET = 230000;
let cumulativeToNow = 102345;

const yesterdayStr = new Date(Date.now() - 86400000).toISOString().split('T')[0];

// 全线网站点（已移除蓉2号线独有车站，保留成都西站等换乘站）
const stationList = [
    // 1号线
    "韦家碾","升仙湖","火车北站","人民北路","文殊院","骡马市","天府广场","锦江宾馆",
    "华西坝","省体育馆","倪家桥","桐梓林","火车南站","高新","金融城","孵化园",
    "锦城广场","世纪城","天府三街","天府五街","华府大道","四河","广都","五根松",
    // 2号线
    "犀浦","天河路","百草路","金周路","金科北路","迎宾大道","茶店子客运站","羊犀立交",
    "一品天下","蜀汉路东","白果林","中医大省医院","通惠门","人民公园","春熙路",
    "东门大桥","牛王庙","牛市口","东大路","塔子山公园","成都东客站","成渝立交",
    "惠王陵","洪河","成都行政学院","大面铺","连山坡","界牌","书房","龙平路","龙泉驿",
    // 3号线
    "成都医学院","石油大学","钟楼","马超西路","团结新区","锦水河","三河场",
    "金华寺东路","植物园","军区总医院","熊猫大道","动物园","昭觉寺南路","驷马桥",
    "李家沱","前锋路","红星桥","市二医院","新南门","磨子桥","高升桥","红牌楼",
    "太平园","川藏立交","武侯立交","武青南路","双凤桥","龙桥路","航都大街",
    "迎春桥","东升","双流广场","三里坝","双流西站",
    // 4号线
    "万盛","杨柳河","凤溪河","南熏大道","光华公园","涌泉","凤凰大街","马厂坝",
    "非遗博览园","蔡桥","中坝","成都西站","清江西路","文化宫","西南财大","草堂北路",
    "宽窄巷子","骡马市","太升南路","市二医院","玉双路","双桥路",
    "万年场","槐树店","来龙","十陵","成都大学","明蜀王陵","西河",
    // 5号线
    "华桂路","柏水场","廖家湾","北部商贸城","幸福桥","九道堰","大丰","石犀公园",
    "皇花园","陆家桥","泉水路","洞子口","福宁路","五块石","赛云台","北站西二路",
    "西北桥","花牌坊","抚琴","青羊宫","省骨科医院","高升桥","科园",
    "九兴大道","神仙树","石羊立交","市一医院","交子大道","锦城大道","锦城湖",
    "大源","民乐","骑龙","警官学院","二江寺","南湖立交","怡心湖","龙马路","回龙",
    // 6号线
    "望丛祠","和平街","郫筒","蜀新大道","檬梓","尚锦路","红高路","天宇路",
    "犀浦","兴业北街","梓潼宫","侯家桥","兴盛","青杠","西华大道","金府",
    "星河","西南交大","沙湾","西北桥","人民北路","梁家巷","前锋路","建设北路",
    "新鸿路","玉双路","牛王庙","顺江路","三官堂","东光","琉璃场","琉三路",
    "金石路","金融城东","中和","张家寺","陆肖","观东","新通大道","新川路",
    "龙灯山","蒲草塘","万安","麓山大道","沈阳路","青岛路","昌公堰","杭州路",
    "天府商务区","西博城","秦皇寺","松林","芦角","钓鱼嘴","回龙","兰家沟",
    // 7号线
    "火车北站","驷马桥","府青路","八里庄","二仙桥","理工大学","崔家店","双店路",
    "槐树店","迎晖路","成都东客站","大观","狮子山","四川师大","琉璃场","三瓦窑",
    "火车南站","神仙树","高朋大道","武侯大道","龙爪堰","东坡路","文化宫",
    "金沙博物馆","一品天下","茶店子","花照壁","西南交大","九里堤","北站西二路",
    // 8号线
    "莲花","文星","川大江安校区","珠江路","顺风","三元","石羊","庆安","殷家林",
    "高朋大道","九兴大道","永丰","芳草街","川大望江校区","东湖公园",
    "东光","净居寺","东大路","双桥路","万年路","杉板桥","东郊记忆","理工大学",
    "十里店","圣灯公园","龙潭立交","龙潭寺","同乐","桂林","桂龙路",
    // 9号线
    "黄田坝","培风","机投桥","武青南路","簇桥","华兴","太平寺","三元",
    "锦城大道","孵化园","心岛","金融城东",
    // 10号线
    "太平园","簇锦","华兴","金花","双流机场1航站楼","双流机场2航站楼","双流西站",
    "应天寺","黄水","花源","新津站","花桥","五津","儒林路","刘家碾","新平",
    // 13号线
    "瓦窑滩","万家湾","培风","万寿桥","东坡路","光华村","杜甫草堂","青羊宫",
    "小南街","文翁石室","华西坝","新南门","九眼桥","三官堂","净居寺","四川师大",
    "娇子立交","幸福梅林","三圣花乡","龙华寺","龙安",
    // 17号线
    "机投桥","白佛桥","九江北","温泉大道","明光","市五医院","凤溪河","黄石",
    "金星","五桐庙","高洪","龙潭商务区","青龙","狮子山","航天路","威灵","人民塘",
    // 18号线
    "火车南站","孵化园","锦城广场东","世纪城","海昌路","西博城","兴隆","天府新站",
    "三岔","福田","天府机场北","天府机场1号2号航站楼","天府机场3号4号航站楼",
    // 19号线
    "金星","黄石","市五医院","凤溪河","温泉大道","明光","九江北","龙桥路",
    "双流机场2航站楼东","龙港","温家山","牧华路","怡心湖","正兴湾","红莲",
    "天府商务区","蓝家店","天府新站","合江",
    // 27号线
    "石佛","慈义","兴城大道","旃檀寺","石门坎","三圣寺","范家巷","鲤鱼湾",
    "白仁店","赖家店","韦家碾","双水碾","王贾桥","洞子口","沙河源","新桥",
    "金府","花照壁北","金牛公园","羊犀立交","黄忠","金沙滨河公园","蜀鑫路",
    // 30号线
    "双流机场2航站楼东","寺圣","星月","光明","谢家渡","珠江路","大同","石羊东",
    "新园大道","市一医院","益州大道","金融城北","府城桥","金石路","棬子树",
    "锦逸","娇子立交","海桐街","航天立交","惠王陵","玉石","分水","玉虹路","龙泉",
    // 资阳线
    "福田","芦葭","临空经济区","娇子大道","苌弘广场","宝台","资阳北站"
];

// ======================== 历史数据生成 ========================
function generateHistory(startYear, startMonth) {
    const history = {};
    const endDate = new Date();
    endDate.setDate(endDate.getDate() - 1);
    const curDate = new Date(startYear, startMonth - 1, 1);
    while (curDate <= endDate) {
        const dateStr = curDate.toISOString().split('T')[0];
        const dayOfWeek = curDate.getDay();
        const isWeekend = (dayOfWeek === 0 || dayOfWeek === 6);
        const month = curDate.getMonth() + 1;
        const year = curDate.getFullYear();
        const baseTotal = 580 + (year - 2023) * 30 + month * 3;
        const total = Math.round(baseTotal + (Math.random() * 40 - 20) - (isWeekend ? 30 : 0));
        const intensity = (total / 580).toFixed(2);

        const lines = {};
        LINE_NAMES.forEach(name => {
            const base = name === '1号线' ? 125 : name === '2号线' ? 118 : 60 + Math.random() * 40;
            lines[name] = Math.round(base * (total / 600) * (0.9 + Math.random() * 0.2));
        });

        const stations = {};
        stationList.forEach(name => {
            const base = name === '春熙路' ? 44 : name === '火车南站' ? 40 : 20 + Math.random() * 20;
            stations[name] = Math.round(base * (total / 680) * (0.8 + Math.random() * 0.4));
        });

        history[dateStr] = { total, intensity, lines, stations };
        curDate.setDate(curDate.getDate() + 1);
    }
    return history;
}

const historyData = generateHistory(2023, 1);

// 检查本地是否有导入数据
function getImportedData() {
    try {
        const stored = localStorage.getItem('cdmetro_import');
        return stored ? JSON.parse(stored) : null;
    } catch (e) {
        return null;
    }
}

// 尝试从导入数据中获取昨日信息
const imported = getImportedData();
let yesterdayData;

if (imported && imported.yesterdayTotal && imported.yesterdayLines && imported.yesterdayStations) {
    yesterdayData = {
        total: imported.yesterdayTotal,
        intensity: imported.yesterdayIntensity || 1.32,
        inFlow: imported.yesterdayInFlow || Math.round(imported.yesterdayTotal * 0.5),
        transfer: imported.yesterdayTransfer || Math.round(imported.yesterdayTotal * 0.23),
        topLine: imported.topLine || { name: '1号线', value: 130 },
        topStation: imported.topStation || { name: '春熙路', total: 44 }
    };
    // 也更新历史数据中的昨日记录
    if (!historyData[yesterdayStr]) {
        historyData[yesterdayStr] = {
            total: imported.yesterdayTotal,
            intensity: imported.yesterdayIntensity || 1.32,
            lines: imported.yesterdayLines,
            stations: imported.yesterdayStations
        };
    } else {
        historyData[yesterdayStr].total = imported.yesterdayTotal;
        historyData[yesterdayStr].intensity = imported.yesterdayIntensity || 1.32;
        historyData[yesterdayStr].lines = imported.yesterdayLines;
        historyData[yesterdayStr].stations = imported.yesterdayStations;
    }
} else {
    // 使用模拟数据
    yesterdayData = {
        total: historyData[yesterdayStr]?.total || 682,
        intensity: historyData[yesterdayStr]?.intensity || 1.32,
        inFlow: Math.round((historyData[yesterdayStr]?.total || 682) * 0.5),
        transfer: Math.round((historyData[yesterdayStr]?.total || 682) * 0.23),
        topLine: getTopLine(historyData[yesterdayStr]?.lines),
        topStation: getTopStation(historyData[yesterdayStr]?.stations)
    };
}

function getTopLine(lines) {
    let max = 0, name = '';
    for (let [k, v] of Object.entries(lines)) { if (v > max) { max = v; name = k; } }
    return { name: name || '1号线', value: max || 130 };
}
function getTopStation(stations) {
    let max = 0, name = '';
    for (let [k, v] of Object.entries(stations)) { if (v > max) { max = v; name = k; } }
    return { name: name || '春熙路', total: max || 44 };
}