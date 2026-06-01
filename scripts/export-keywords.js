const fs = require('fs');
const path = require('path');

// 读取 keyword.ts 文件内容
const keywordTsPath = path.join(__dirname, '..', 'server', 'src', 'complete', 'keyword.ts');
const content = fs.readFileSync(keywordTsPath, 'utf-8');

// 简单解析 keyword.ts 中的数据
// 匹配每个关键字对象
const keywordRegex = /\{\s*label:\s*"([^"]+)",\s*detail:\s*"([^"]*)",\s*documentation:\s*`([^`]*)`/gms;

const keywords = [];
let match;
let id = 1;

while ((match = keywordRegex.exec(content)) !== null) {
  const label = match[1];
  const detail = match[2];
  const documentation = match[3].trim();
  
  // 分类逻辑
  let category = '其他';
  if (['HIGH', 'H', 'LOW', 'L', 'CLOSE', 'C', 'VOL', 'V', 'OPEN', 'O', 'AMOUNT', 'AMO', 'ADVANCE', 'DECLINE', 'ZSTJJ', 'VOLINSTK', 'QHJSJ', 'HKSHORTVOL'].includes(label)) {
    category = '行情数据';
  } else if (['DATE', 'TIME', 'TIME2', 'YEAR', 'MONTH', 'WEEKOFYEAR', 'WEEKDAY', 'DAY', 'HOUR', 'MINUTE', 'DAYSTOTODAY', 'FROMOPEN', 'TOTALFZNUM', 'MACHINEDATE', 'MACHINETIME', 'MACHINEWEEK'].includes(label)) {
    category = '时间函数';
  } else if (['MA', 'SMA', 'TMA', 'MEMA', 'EMA', 'EXPMA', 'EXPMEMA', 'WMA', 'DMA', 'AMA', 'XMA'].some(k => label.startsWith(k))) {
    category = '移动平均';
  } else if (['HHV', 'LLV', 'HHVBARS', 'LLVBARS', 'HHVLLV', 'HOD', 'LOD'].some(k => label.startsWith(k))) {
    category = '极值函数';
  } else if (['CROSS', 'LONGCROSS', 'UPNDAY', 'DOWNNDAY', 'NDAY', 'EXIST', 'EXISTR', 'EVERY', 'LAST', 'BARSLAST', 'BARSLASTS', 'BARSSINCEN', 'BARSSINCE', 'BARSCOUNT', 'CURRBARSCOUNT', 'TOTALBARSCOUNT', 'ISLASTBAR', 'BARSTATUS'].some(k => label.startsWith(k))) {
    category = '逻辑函数';
  } else if (['REF', 'REFX', 'REFV', 'REFXV', 'REFDATE', 'BACKSET', 'ALIGNRIGHT', 'BARSNEXT'].some(k => label.startsWith(k))) {
    category = '引用函数';
  } else if (['SUM', 'MULAR', 'SUMBARS', 'SUMBARSX', 'COUNT', 'BARSLASTCOUNT', 'AVEDEV', 'DEVSQ', 'FORCAST', 'SLOPE', 'STD', 'STDP', 'STDDEV', 'VAR', 'VARP', 'COVAR', 'RELATE', 'BETA', 'BETAEX'].some(k => label.startsWith(k))) {
    category = '统计函数';
  } else if (['ABS', 'ACOS', 'ASIN', 'ATAN', 'COS', 'SIN', 'TAN', 'EXP', 'LN', 'LOG', 'SQRT', 'CEILING', 'FLOOR', 'INTPART', 'FRACPART', 'ROUND', 'ROUND2', 'SIGN', 'MOD', 'POW', 'MAX', 'MIN', 'MAX6', 'MIN6', 'REVERSE', 'RANGE', 'BETWEEN', 'SGN'].some(k => label.startsWith(k))) {
    category = '数学函数';
  } else if (['STICKLINE', 'DRAWICON', 'DRAWTEXT', 'DRAWTEXT_FIX', 'DRAWNUMBER', 'DRAWNUMBER_FIX', 'DRAWKLINE', 'DRAWLINE', 'DRAWSL', 'PLOYLINE', 'RGB', 'DRAWBAND', 'DRAWBMP', 'DRAWGBK', 'DRAWGBK_DIV', 'DRAWRECTREL'].some(k => label.startsWith(k))) {
    category = '绘图函数';
  } else if (label.startsWith('FINANCE')) {
    category = '财务数据';
  } else if (label.startsWith('DYNAINFO')) {
    category = '动态行情';
  } else if (label.startsWith('INDEX') || label.startsWith('HY_INDEX')) {
    category = '大盘数据';
  } else if (['TR', 'SAR', 'SARTURN', 'ZIG', 'ZIGA', 'PEAK', 'PEAKBARS', 'TROUGH', 'TROUGHBARS', 'COST', 'WINNER', 'LWINNER', 'PWINNER', 'COSTEX', 'PPART', 'NewSAR', 'LFS'].some(k => label.startsWith(k))) {
    category = '成本分布';
  } else if (['IF', 'IFF', 'IFN', 'IFC', 'VALUEWHEN', 'TESTSKIP', 'NOT', 'CONST', 'TOPRANGE', 'LOWRANGE', 'FINDHIGH', 'FINDHIGHBARS', 'FINDLOW', 'FINDLOWBARS'].some(k => label.startsWith(k))) {
    category = '逻辑判断';
  } else if (['FILTER', 'FILTERX', 'TFILT', 'TFILTER', 'TTFILTER', 'CALCSTOCKINDEX', 'INBLOCK', 'NAMELIKE', 'CODELIKE', 'NAMEINCLUDE', 'GETNAMEOFCODE'].some(k => label.startsWith(k))) {
    category = '选股函数';
  } else if (['BLOCKSETNUM', 'HORCALC', 'INSORT', 'INSUM'].some(k => label.startsWith(k))) {
    category = '横向统计';
  } else if (['CON2STR', 'VAR2STR', 'STR2CON', 'STRLEN', 'STRCAT', 'STRSPACE', 'SUBSTR', 'VARCAT', 'STRCMP', 'FINDSTR'].some(k => label.startsWith(k))) {
    category = '字符串函数';
  } else if (['BUY', 'SELL', 'SELLSHORT', 'BUYSHORT', 'BUYSHORT_BUY', 'SELL_SELLSHORT', 'CLOSEALLD', 'CLOSEALLK', 'AUTOFILTER', 'ISLASTBUY', 'ISLASTSELL', 'ISLASTSELLSHORT', 'ISLASTBUYSHORT', 'LASTSIGNAL'].some(k => label.startsWith(k))) {
    category = '交易函数';
  } else if (['ORDERBUY', 'ORDERSELL', 'CANSELLGP', 'CANUSEMONEY', 'ISBUYORDER', 'BUYPRICE', 'SELLPRICE', 'SELLAVGPRICE', 'BUYAVGPRICE'].some(k => label.startsWith(k))) {
    category = '交易函数';
  } else if (['CODE', 'STKNAME', 'HYBLOCK', 'DYBLOCK', 'MOREHYBLOCK', 'MAINBUSINESS', 'GNBLOCK', 'FGBLOCK', 'ZSBLOCK', 'ZHBLOCK', 'ZDBLOCK'].some(k => label.startsWith(k))) {
    category = '板块函数';
  } else if (['TDXDLL', 'USERFUNC'].some(k => label.startsWith(k))) {
    category = 'DLL函数';
  } else if (['SETCODE', 'MINDIFF', 'MULTIPLIER', 'TQFLAG', 'USEDDATANUM', 'LOCALDAYNUM', 'TOTALCAPITAL', 'CAPITAL'].some(k => label.startsWith(k))) {
    category = '账户函数';
  }
  
  keywords.push({
    id: id++,
    label: label,
    detail: detail,
    documentation: documentation,
    category: category
  });
}

// 添加 FINANCE(N) 和 DYNAINFO(N) 的特殊处理
// 已经通过 startsWith 处理了

// 写入 JSON 文件
const outputPath = path.join(__dirname, '..', 'client', 'src', 'keywords.json');
fs.writeFileSync(
  outputPath,
  JSON.stringify(keywords, null, 2),
  'utf-8'
);

console.log(`已导出 ${keywords.length} 个关键字到 ${outputPath}`);
console.log('分类统计:');
const categories = {};
keywords.forEach(k => {
  categories[k.category] = (categories[k.category] || 0) + 1;
});
Object.keys(categories).sort().forEach(cat => {
  console.log(`  ${cat}: ${categories[cat]} 个`);
});
