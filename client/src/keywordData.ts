// 从 server/src/complete/keyword.ts 导出的关键字数据（含分类）
// 由 scripts/export-keywords.ts 自动生成，请勿手动编辑

export interface KeywordItem {
  id: number;
  label: string;
  detail: string;
  documentation: string;
  category: string;
}

export const keywords: KeywordItem[] = [
  // ===== 行情数据 =====
  { id: 1, label: "HIGH", detail: "最高价", documentation: "返回该周期最高价.\n用法:\nHIGH", category: "行情数据" },
  { id: 2, label: "H", detail: "最高价", documentation: "返回该周期最高价.\n用法:\n同HIGH", category: "行情数据" },
  { id: 3, label: "LOW", detail: "最低价", documentation: "返回该周期最低价.\n用法:\nLOW", category: "行情数据" },
  { id: 4, label: "L", detail: "最低价", documentation: "返回该周期最低价.\n用法:\n同LOW", category: "行情数据" },
  { id: 5, label: "CLOSE", detail: "收盘价", documentation: "返回该周期收盘价.\n用法:\nCLOSE\n如果是复权状态,序列行情数据为复权后的数据;\n对于A股,若复权时需要当时的真实均价,可以用AMO/(VOL*100)来替代", category: "行情数据" },
  { id: 6, label: "C", detail: "收盘价", documentation: "返回该周期收盘价.\n用法:\n同CLOSE", category: "行情数据" },
  { id: 7, label: "VOL", detail: "成交量(手)", documentation: "返回该周期成交量.\n用法:\nVOL", category: "行情数据" },
  { id: 8, label: "V", detail: "成交量(手)", documentation: "返回该周期成交量.\n用法:\n同VOL", category: "行情数据" },
  { id: 9, label: "OPEN", detail: "开盘价", documentation: "返回该周期开盘价.\n用法:\nOPEN", category: "行情数据" },
  { id: 10, label: "O", detail: "开盘价", documentation: "返回该周期开盘价.\n用法:\n同OPEN", category: "行情数据" },
  { id: 11, label: "ADVANCE", detail: "上涨家数", documentation: "返回该周期上涨家数.\n用法:\nADVANCE(本函数仅对沪深京指数有效),若为880005/880006等指数,则为涨幅在0-3%的家数", category: "行情数据" },
  { id: 12, label: "DECLINE", detail: "下跌家数", documentation: "返回该周期下跌家数.\n用法:\nDECLINE(本函数仅对沪深京指数有效),若为880005/880006等指数,则为涨幅在-3%-0的家数", category: "行情数据" },
  { id: 13, label: "AMOUNT", detail: "成交额(元)", documentation: "返回该周期成交额.期货和期权无成交金额,返回持仓量\n用法:\nAMOUNT", category: "行情数据" },
  { id: 14, label: "AMO", detail: "成交额(元)", documentation: "返回该周期成交额.期货和期权无成交金额,返回持仓量\n用法:\nAMO", category: "行情数据" },
  { id: 15, label: "ZSTJJ", detail: "分时图均价", documentation: "返回该周期的分时图均价线,对于分时图周期指标有效.\n用法:\nZSTJJ", category: "行情数据" },
  { id: 16, label: "VOLINSTK", detail: "持仓量", documentation: "返回该周期持仓量,对于期货和期权有意义.\n用法:\nVOLINSTK", category: "行情数据" },
  { id: 17, label: "QHJSJ", detail: "结算价", documentation: "返回该周期结算价,对于期货和期权有意义.\n用法:\nQHJSJ", category: "行情数据" },
  { id: 18, label: "HKSHORTVOL", detail: "抛空量", documentation: "返回该周期抛空量,对于港股有意义.\n用法:\nHKSHORTVOL", category: "行情数据" },
  // ===== 时间函数 =====
  { id: 19, label: "DATE", detail: "日期", documentation: "取得该周期从1900以来的的年月日.\n用法:\nDATE\n例如函数返回1000101,表示2000年1月1日,DATE+19000000后才是真正的日期值,公式内容中请不要直接写8位长的日期数字", category: "时间函数" },
  { id: 20, label: "TIME", detail: "时间(时分)", documentation: "取得该周期的时分,适用于日线以下周期\n用法: \nTIME\n函数返回有效值范围为(0000-2359)", category: "时间函数" },
  { id: 21, label: "TIME2", detail: "时间(时分秒)", documentation: "取得该周期的时分秒,适用于日线以下周期.\n用法: \nTIME2\n函数返回有效值范围为(000000-235959)", category: "时间函数" },
  { id: 22, label: "YEAR", detail: "年份", documentation: "取得该周期的年份.\n用法:\nYEAR\n注:YEAR关键字也可用于跨周期年线引用", category: "时间函数" },
  { id: 23, label: "MONTH", detail: "月份", documentation: "取得该周期的月份.\n用法:\nMONTH\n函数返回有效值范围为(1-12)\n注:MONTH关键字也可用于跨周期月线引用", category: "时间函数" },
  { id: 24, label: "WEEKOFYEAR", detail: "年内星期", documentation: "取得该周是年内第几个周.\n用法:\nWEEKOFYEAR", category: "时间函数" },
  { id: 25, label: "WEEKDAY", detail: "星期", documentation: "取得该周期的星期数.\n用法:\nWEEKDAY\n函数返回有效值范围为(1,2,3,4,5,6,0)", category: "时间函数" },
  { id: 26, label: "DAY", detail: "日", documentation: "取得该周期的日期.\n用法:\nDAY\n函数返回有效值范围为(1-31)\n注:DAY关键字也可用于跨周期日线引用", category: "时间函数" },
  { id: 27, label: "HOUR", detail: "小时", documentation: "取得该周期的小时数.\n用法:\nHOUR\n函数返回有效值范围为(0-23),对于日线及更长的分析周期值为0", category: "时间函数" },
  { id: 28, label: "MINUTE", detail: "分钟", documentation: "取得该周期的分钟数.\n用法:\nMINUTE\n函数返回有效值范围为(0-59),对于日线及更长的分析周期值为0", category: "时间函数" },
  { id: 29, label: "FROMOPEN", detail: "当前离开盘分钟数", documentation: "求该品种当前时刻已开盘有多少分钟.\n用法:\nFROMOPEN\nFROMOPEN.返回当前时刻距开盘有多少分钟(开市期间的相对时间).", category: "时间函数" },
  { id: 30, label: "TOTALFZNUM", detail: "总分钟数", documentation: "求该品种的每天的总交易分钟数.\n用法:\nTOTALFZNUM\nTOTALFZNUM.返回当前品种的每天的总交易分钟数,单位为分钟.", category: "时间函数" },
  { id: 31, label: "MACHINEDATE", detail: "当前系统的日期", documentation: "取得当前客户端机器从1900以来的的年月日,比如2016年10月1日为:01161001,MACHINEDATE+19000000后才是真正的日期值,公式内容中请不要直接写8位长的日期数字", category: "时间函数" },
  { id: 32, label: "MACHINETIME", detail: "当前系统的时间", documentation: "取得当前客户端机器的时间,比如11:01:15时为110115", category: "时间函数" },
  { id: 33, label: "MACHINEWEEK", detail: "当前系统的星期", documentation: "取得当前客户端机器为星期几(1,2,3,4,5,6,0)", category: "时间函数" },
  // ===== 逻辑函数 =====
  { id: 34, label: "CROSS", detail: "上穿", documentation: "两条线交叉.\n用法:\nCROSS(A,B)表示当A从下方向上穿过B时返回1,否则返回0\n例如:\nCROSS(MA(CLOSE,5),MA(CLOSE,10))表示5日均线与10日均线交金叉", category: "逻辑函数" },
  { id: 35, label: "LONGCROSS", detail: "持续周期后上穿", documentation: "两条线维持一定周期后交叉.\n用法:LONGCROSS(A,B,N)表示A在N周期内都小于B,本周期从下方向上穿过B时返回1,否则返回0", category: "逻辑函数" },
  { id: 36, label: "UPNDAY", detail: "连涨", documentation: "返回周期数内是否连涨.\n用法:\nUPNDAY(CLOSE,M)\n表示连涨M个周期,M为常量", category: "逻辑函数" },
  { id: 37, label: "DOWNNDAY", detail: "连跌", documentation: "返回周期数内是否连跌.\n用法:\nDOWNNDAY(CLOSE,M)\n表示连跌M个周期,M为常量", category: "逻辑函数" },
  { id: 38, label: "NDAY", detail: "连大", documentation: "返回是否持续存在X>Y\n用法:\nNDAY(CLOSE,OPEN,3)\n表示连续3日收阳线", category: "逻辑函数" },
  { id: 39, label: "EXIST", detail: "存在", documentation: "是否存在.\n例如:\nEXIST(CLOSE>OPEN,10)\n表示10日内存在着阳线,第2个参数为常量", category: "逻辑函数" },
  { id: 40, label: "EVERY", detail: "一直存在", documentation: "一直存在.\n例如:\nEVERY(CLOSE>OPEN,N)\n表示N日内一直阳线(N应大于0,小于总周期数,N支持变量)", category: "逻辑函数" },
  { id: 41, label: "NOT", detail: "取反", documentation: "求逻辑非.\n用法:\nNOT(X)返回非X,即当X=0时返回1,否则返回0\n例如:\nNOT(ISUP)表示平盘或收阴", category: "逻辑函数" },
  { id: 42, label: "IF", detail: "条件判断", documentation: "根据条件求不同的值.\n用法:\nIF(X,A,B)若X不为0则返回A,否则返回B\n例如:\nIF(CLOSE>OPEN,HIGH,LOW)表示该周期收阳则返回最高值,否则返回最低值", category: "逻辑函数" },
  { id: 43, label: "IFF", detail: "条件判断", documentation: "用法同IF一样", category: "逻辑函数" },
  { id: 44, label: "IFN", detail: "条件反判断", documentation: "根据条件求不同的值,同IF判断相反.\n用法:\nIFN(X,A,B)若X不为0则返回B,否则返回A\n例如:\nIFN(CLOSE>OPEN,HIGH,LOW)表示该周期收阴则返回最高值,否则返回最低值", category: "逻辑函数" },
  // ===== 引用函数 =====
  { id: 45, label: "REF", detail: "日前的", documentation: "引用若干周期前的数据.\n用法:\nREF(X,A),引用A周期前的X值.A可以是变量.\n例如:\nREF(CLOSE,BARSCOUNT(C)-1)表示第二根K线的收盘价.", category: "引用函数" },
  { id: 46, label: "REFDATE", detail: "日", documentation: "引用自1900年以来指定日期的数据.\n用法:\nREFDATE(X,A),引用A日期的X值.\n例如:\nREFDATE(CLOSE,1011208)表示2001年12月08日的收盘价", category: "引用函数" },
  // ===== 移动平均 =====
  { id: 47, label: "MA", detail: "简单移动平均", documentation: "返回简单移动平均\n用法:\nMA(X,N):X的N日简单移动平均,算法(X1+X2+X3+...+Xn)/N,N支持变量", category: "移动平均" },
  { id: 48, label: "SMA", detail: "移动平均", documentation: "返回移动平均\n用法:\nSMA(X,N,M):X的N日移动平均,M为权重,如Y=(X*M+Y'*(N-M))/N", category: "移动平均" },
  { id: 49, label: "EMA", detail: "指数移动平均", documentation: "返回指数移动平均\n用法:\nEMA(X,N):X的N日指数移动平均.算法:Y=(X*2+Y'*(N-1))/(N+1)\nEMA(X,N)相当于SMA(X,N+1,2),N支持变量", category: "移动平均" },
  { id: 50, label: "MEMA", detail: "平滑移动平均", documentation: "返回平滑移动平均\n用法:\nMEMA(X,N):X的N日平滑移动平均,如Y=(X+Y'*(N-1))/N\nMEMA(X,N)相当于SMA(X,N,1)", category: "移动平均" },
  { id: 51, label: "WMA", detail: "加权移动平均", documentation: "返回加权移动平均\n用法:\nWMA(X,N):X的N日加权移动平均.算法:Yn=(1*X1+2*X2+...+n*Xn)/(1+2+...+n)", category: "移动平均" },
  { id: 52, label: "DMA", detail: "动态移动平均", documentation: "求动态移动平均.\n用法:\nDMA(X,A),求X的动态移动平均.\n算法:Y=A*X+(1-A)*Y',其中Y'表示上一周期Y值,A必须大于0且小于1.A支持变量.\n例如:\nDMA(CLOSE,VOL/CAPITAL)表示求以换手率作平滑因子的平均价", category: "移动平均" },
  // ===== 极值函数 =====
  { id: 53, label: "HHV", detail: "最高值", documentation: "求最高值.\n用法:\nHHV(X,N),求N周期内X最高值,N=0则从第一个有效值开始.\n例如:\nHHV(HIGH,30)表示求30日最高价", category: "极值函数" },
  { id: 54, label: "LLV", detail: "最低值", documentation: "求最低值.\n用法:\nLLV(X,N),求N周期内X最低值,N=0则从第一个有效值开始.\n例如:\nLLV(LOW,0)表示求历史最低价", category: "极值函数" },
  { id: 55, label: "HHVBARS", detail: "上一高点位置", documentation: "求上一高点到当前的周期数.\n用法:\nHHVBARS(X,N):求N周期内X最高值到当前周期数,N=0表示从第一个有效值开始统计\n例如:\nHHVBARS(HIGH,0)求得历史新高到到当前的周期数", category: "极值函数" },
  { id: 56, label: "LLVBARS", detail: "上一低点位置", documentation: "求上一低点到当前的周期数.\n用法:\nLLVBARS(X,N):求N周期内X最低值到当前周期数,N=0表示从第一个有效值开始统计\n例如:\nLLVBARS(HIGH,20)求得20日最低点到当前的周期数", category: "极值函数" },
  // ===== 数学函数 =====
  { id: 57, label: "ABS", detail: "绝对值", documentation: "求绝对值.\n用法:\nABS(X)返回X的绝对值\n例如:\nABS(-34)返回34", category: "数学函数" },
  { id: 58, label: "MAX", detail: "较大值", documentation: "求最大值.\n用法:\nMAX(A,B)返回A和B中的较大值\n例如:\nMAX(CLOSE-OPEN,0)表示若收盘价大于开盘价返回它们的差值,否则返回0", category: "数学函数" },
  { id: 59, label: "MIN", detail: "较小值", documentation: "求最小值.\n用法:\nMIN(A,B)返回A和B中的较小值\n例如:\nMIN(CLOSE,OPEN)返回开盘价和收盘价中的较小值", category: "数学函数" },
  { id: 60, label: "SQRT", detail: "开方", documentation: "开平方.\n用法:\nSQRT(X)为X的平方根\n例如:\nSQRT(CLOSE)收盘价的平方根", category: "数学函数" },
  { id: 61, label: "POW", detail: "乘幂", documentation: "乘幂.\n用法:\nPOW(A,B)返回A的B次幂\n例如:\nPOW(CLOSE,3)求得收盘价的3次方", category: "数学函数" },
  { id: 62, label: "LN", detail: "自然对数", documentation: "求自然对数.\n用法:\nLN(X)以e为底的对数\n例如:\nLN(CLOSE)求收盘价的对数", category: "数学函数" },
  { id: 63, label: "LOG", detail: "对数", documentation: "求10为底的对数.\n用法:\nLOG(X)取得X的对数\n例如:\nLOG(100)等于2", category: "数学函数" },
  { id: 64, label: "SIN", detail: "正弦", documentation: "正弦值.\n用法:\nSIN(X)返回X的正弦值", category: "数学函数" },
  { id: 65, label: "COS", detail: "余弦", documentation: "余弦值.\n用法:\nCOS(X)返回X的余弦值", category: "数学函数" },
  { id: 66, label: "TAN", detail: "正切", documentation: "正切值.\n用法:\nTAN(X)返回X的正切值", category: "数学函数" },
  // ===== 统计函数 =====
  { id: 67, label: "SUM", detail: "累和", documentation: "求总和.\n用法:\nSUM(X,N),统计N周期中X的总和,N=0则从第一个有效值开始.\n例如:\nSUM(VOL,0)表示统计从上市第一天以来的成交量总和", category: "统计函数" },
  { id: 68, label: "COUNT", detail: "统计", documentation: "统计满足条件的周期数.\n用法:\nCOUNT(X,N),统计N周期中满足X条件的周期数,若N<0则从第一个有效值开始.\n例如:\nCOUNT(CLOSE>OPEN,20)表示统计20周期内收阳的周期数", category: "统计函数" },
  { id: 69, label: "STD", detail: "估算标准差", documentation: "STD(X,N) 返回估算标准差,N支持变量", category: "统计函数" },
  { id: 70, label: "VAR", detail: "估算样本方差", documentation: "VAR(X,N) 返回估算样本方差,N支持变量", category: "统计函数" },
  { id: 71, label: "SLOPE", detail: "线性回归斜率", documentation: "SLOPE(X,N) 返回线性回归斜率,N支持变量", category: "统计函数" },
  { id: 72, label: "FORCAST", detail: "线性回归预测值", documentation: "FORCAST(X,N) 返回线性回归预测值,N支持变量", category: "统计函数" },
  // ===== 绘图函数 =====
  { id: 73, label: "STICKLINE", detail: "柱状线", documentation: "绘制柱线.\n用法:\nSTICKLINE(COND,PRICE1,PRICE2,WIDTH,EMPTY),当COND条件满足时,在PRICE1和PRICE2位置之间画柱状线,宽度为WIDTH(4为标准间距),EMPTY为0画实心柱,-1画虚线空心柱,1画实线空心柱,2从中间向上下画实线柱(满占,PRICE1无用),3从中间向上下画实线柱(半满占,PRICE1无用).\n例如:\nSTICKLINE(CLOSE>OPEN,CLOSE,OPEN,0.8,1)表示画K线中阳线的空心柱体部分.", category: "绘图函数" },
  { id: 74, label: "DRAWICON", detail: "图标", documentation: "绘制小图标.\n用法:\nDRAWICON(COND,PRICE,TYPE),当COND条件满足时,在PRICE位置画TYPE号图标(TYPE为1--46).\n例如:\nDRAWICON(CLOSE>OPEN,LOW,1)表示当收阳时在最低价位置画1号图标.", category: "绘图函数" },
  { id: 75, label: "DRAWTEXT", detail: "文字", documentation: "1.显示文字;2.在指标排序中显示字符串栏目.\n用法:\nDRAWTEXT(COND,PRICE,TEXT),当COND条件满足时,在PRICE位置书写文字TEXT.\n例如:\nDRAWTEXT(CLOSE/OPEN>1.08,LOW,'大阳线')表示当日实体阳线大于8%时在最低价位置显示'大阳线'字样.若文字中含有&,则进行折行.最多只能显示250个字符", category: "绘图函数" },
  { id: 76, label: "DRAWTEXT_FIX", detail: "定点文字", documentation: "1.固定位置显示文字;2.在指标排序中显示字符串栏目.\n用法:\nDRAWTEXT_FIX(COND,X,Y,TYPE,TEXT),COND中一般需要加ISLASTBAR,当COND条件满足时,在当前指标窗口内(X,Y)位置书写文字TEXT,X,Y为书写点在窗口中相对于左上角的百分比,TYPE:0为左对齐,1为右对齐.\n例如:\nDRAWTEXT_FIX(ISLASTBAR AND CLOSE/OPEN>1.08,0.5,0.5,0,'大阳线')表示最后一个交易日实体阳线大于8%时在窗口中间位置显示'大阳线'字样.", category: "绘图函数" },
  { id: 77, label: "DRAWKLINE", detail: "K线", documentation: "DRAWKLINE(HIGH,OPEN,LOW,CLOSE).\n用法:\n以HIGH为最高价,OPEN为开盘价,LOW为最低,CLOSE收盘画K线", category: "绘图函数" },
  { id: 78, label: "POLYLINE", detail: "折线段", documentation: "绘制折线段.\n用法:\nPOLYLINE(COND,PRICE),当COND条件满足时,以PRICE位置为顶点画折线连接.\n例如:\nPOLYLINE(HIGH>=HHV(HIGH,20),HIGH)表示在创20天新高点之间画折线", category: "绘图函数" },
  // ===== 财务数据 =====
  { id: 79, label: "FINANCE(1)", detail: "总股本(股)", documentation: "FINANCE(1) 总股本(随时间可能有变化)", category: "财务数据" },
  { id: 80, label: "FINANCE(7)", detail: "流通股本(股)", documentation: "FINANCE(7) 流通股本(随时间可能有变化)", category: "财务数据" },
  { id: 81, label: "FINANCE(10)", detail: "总资产", documentation: "FINANCE(10) 总资产,上市公司最近一期财报数据", category: "财务数据" },
  { id: 82, label: "FINANCE(20)", detail: "营业收入", documentation: "FINANCE(20) 营业收入,上市公司最近一期财报数据", category: "财务数据" },
  { id: 83, label: "FINANCE(30)", detail: "归母净利润", documentation: "FINANCE(30) 归母净利润,上市公司最近一期财报数据", category: "财务数据" },
  { id: 84, label: "FINANCE(33)", detail: "每股收益(全年折算)", documentation: "FINANCE(33) 每股收益(折算为全年收益),对于沪深京品种有效", category: "财务数据" },
  { id: 85, label: "FINANCE(34)", detail: "每股净资产", documentation: "FINANCE(34) 每股净资产,上市公司最近一期财报数据", category: "财务数据" },
  // ===== 动态行情 =====
  { id: 86, label: "DYNAINFO(3)", detail: "昨收盘价", documentation: "DYNAINFO(3) 昨收盘价 即时行情数据 期货和期权品种为昨结算价", category: "动态行情" },
  { id: 87, label: "DYNAINFO(4)", detail: "开盘价", documentation: "DYNAINFO(4) 开盘价 即时行情数据 在开盘前,值为0,在使用时需要判断(否则分时指标时会影响纵坐标轴)", category: "动态行情" },
  { id: 88, label: "DYNAINFO(5)", detail: "最高价", documentation: "DYNAINFO(5) 最高价 即时行情数据 在开盘前,值为0,在使用时需要判断(否则分时指标时会影响纵坐标轴)", category: "动态行情" },
  { id: 89, label: "DYNAINFO(6)", detail: "最低价", documentation: "DYNAINFO(6) 最低价 即时行情数据 在开盘前,值为0,在使用时需要判断(否则分时指标时会影响纵坐标轴)", category: "动态行情" },
  { id: 90, label: "DYNAINFO(7)", detail: "现价", documentation: "DYNAINFO(7) 现价 即时行情数据 在开盘前,值为0,在使用时需要判断(否则分时指标时会影响纵坐标轴)", category: "动态行情" },
  { id: 91, label: "DYNAINFO(8)", detail: "总量", documentation: "DYNAINFO(8) 总量 即时行情数据", category: "动态行情" },
  { id: 92, label: "DYNAINFO(14)", detail: "涨幅", documentation: "DYNAINFO(14) 涨幅 即时行情数据(沪深京早盘竞价期间使用匹配价的涨幅) 转换成幅度需要乘100", category: "动态行情" },
  { id: 93, label: "DYNAINFO(37)", detail: "换手率", documentation: "DYNAINFO(37) 换手率(序列数据,每个周期的数据不同,使用的流通股本为最近数据) 转换成幅度需要乘100 比如DYNAINFO(37)>0.1表示换手超过10%", category: "动态行情" },
  // ===== 成本分布 =====
  { id: 94, label: "COST", detail: "成本分布", documentation: "成本分布情况.\n用法:\nCOST(10),表示10%获利盘的价格是多少,即有10%的持仓量在该价格以下,其余90%在该价格以上,为套牢盘\n该函数仅对日线分析周期有效", category: "成本分布" },
  { id: 95, label: "WINNER", detail: "获利盘比例", documentation: "获利盘比例.\n用法:\nWINNER(CLOSE),表示以当前收市价卖出的获利盘比例,例如返回0.1表示10%获利盘;WINNER(10.5)表示10.5元价格的获利盘比例\n该函数仅对日线分析周期有效", category: "成本分布" },
  // ===== 板块函数 =====
  { id: 96, label: "INBLOCK", detail: "是否属于某板块", documentation: "返回品种是否属于某板块.\n用法:\nif(INBLOCK('沪深300'),x,y);\n板块名称支持系统板块(上证Ａ股,深证Ａ股,沪深Ａ股/全部Ａ股,创业板,科创板,自选股,板块指数等),地区,行业(按系统设置的通达信二级或研究二级),概念,风格,指数,组合和自定义板块,注意名称要准确(HY.和GN.和MY.开头就直接找行业和概念和自定义板块)", category: "板块函数" },
  { id: 97, label: "NAMELIKE", detail: "模糊匹配品种名称", documentation: "品种名称是否以参数开头.\n用法:\nif(NAMELIKE('ST'),x,y);", category: "板块函数" },
  { id: 98, label: "CODELIKE", detail: "模糊匹配品种代码", documentation: "品种代码是否以参数开头.\n用法:\nif(CODELIKE('600'),x,y);", category: "板块函数" },
  { id: 99, label: "CODE", detail: "品种代码", documentation: "返回品种代码.\n用法:\nDRAWTEXT_FIX(ISLASTBAR,0,0,0,CODE);在屏幕左上角显示品种代码", category: "板块函数" },
  { id: 100, label: "STKNAME", detail: "品种名称", documentation: "返回品种名称.\n用法:\nDRAWTEXT_FIX(ISLASTBAR,0,0,0,STKNAME);在屏幕左上角显示品种名称", category: "板块函数" },
  // ===== 字符串函数 =====
  { id: 101, label: "CON2STR", detail: "取值转为字符串", documentation: "CON2STR(A,N):取A最后的值(非序列值)转为字符串,小数位数N.\n用法:\nCON2STR(FINANCE(20),3)表示取营业收入,以3位小数转为字符串", category: "字符串函数" },
  { id: 102, label: "STR2CON", detail: "字符串转为数字", documentation: "STR2CON(S):将字符串S转化为数字.\n用法:\nSTR2CON('2365.02')表示将字符串'2365.02'转化为数字2365.02", category: "字符串函数" },
  { id: 103, label: "STRLEN", detail: "得到字符串的长度", documentation: "STRLEN(S):得到字符串S(非序列值)的长度.\n用法:\nSTRLEN('通达信')表示字符串'通达信'为6", category: "字符串函数" },
  { id: 104, label: "SUBSTR", detail: "字符串中取一部分", documentation: "SUBSTR(S,A,N):取字符串S中从位置A取N长的子字符串,A从1开始", category: "字符串函数" },
  // ===== 横向统计 =====
  { id: 105, label: "HORCALC", detail: "板块统计", documentation: "HORCALC.横向统计\n用法:\nHORCALC(板块名称,数据项,计算方式,权重),\n数据项:\n100-HIGH,101-OPEN,102-LOW,103-CLOSE,104-VOL,105-涨幅,106-成交额\n计算方式:\n0-累加,1-排名次,2-平均值\n平均值权重:\n0-总股本,1-流通股本,2-等同权重,3-流通市值,4-总市值.", category: "横向统计" },
  { id: 106, label: "INSORT", detail: "板块指标排序", documentation: "INSORT.横向统计\n用法:INSORT(板块名称,指标名称,指标输出,升降序),\n返回该股在板块成份股中某项指标输出数值的排序序号\n例如:\nINSORT('房地产','KDJ',3,0)表示该股的KDJ指标第三个输出即J之值在房地产板块中的排名,\n最后一个参数为0表示降序排名.", category: "横向统计" },
  // ===== 未来函数 =====
  { id: 107, label: "BACKSET", detail: "向前赋值(未来函数)", documentation: "属于未来函数,将当前位置到若干周期前的数据设为1.\n用法:\nBACKSET(X,N),若X非0,则将当前位置到N周期前的数值设为1.\n例如:\nBACKSET(CLOSE>OPEN,2)若收阳则将该周期及前一周期数值设为1,否则为0", category: "未来函数" },
  { id: 108, label: "REFX", detail: "日后的(未来函数)", documentation: "属于未来函数,引用若干周期后的数据.\n用法:\nREFX(X,A),引用A周期后的X值.A可以是变量.\n例如:\nTT:=IF(C>O,1,2);\nREFX(CLOSE,TT);表示阳线引用下一周期的收盘价,阴线引用日后第二周期的收盘价.", category: "未来函数" },
  { id: 109, label: "XMA", detail: "偏移移动平均(未来函数)", documentation: "属于未来函数,返回偏移移动平均\n用法:\nXMA(X,N):X的N日偏移移动平均,用到了当日以后N/2日的数据,N支持变量,只供内部测试使用", category: "未来函数" },
  { id: 110, label: "ZIG", detail: "之字转向(未来函数)", documentation: "属于未来函数,之字转向.\n用法:\nZIG(K,N),当价格变化量超过N%时转向,K表示0:开盘价,1:最高价,2:最低价,3:收盘价,其余:数组信息\n例如:\nZIG(3,5)表示收盘价的5%的ZIG转向", category: "未来函数" },
  // ===== 其他 =====
  { id: 111, label: "SAR", detail: "抛物转向", documentation: "抛物转向.\n用法:\nSAR(N,S,M),N为计算周期,S为步长,M为极值\n例如:\nSAR(10,2,20)表示计算10日抛物转向,步长为2%,极限值为20%", category: "其他" },
  { id: 112, label: "BARSLAST", detail: "上一条件成立位置", documentation: "上一次条件成立到当前的周期数.\n用法:\nBARSLAST(X):上一次X不为0到现在的周期数\n例如:\nBARSLAST(CLOSE/REF(CLOSE,1)>=1.1)表示上一个涨停板到当前的周期数", category: "逻辑函数" },
  { id: 113, label: "BARSLASTCOUNT", detail: "条件连续成立次数", documentation: "统计连续满足条件的周期数.\n用法:\nBARSLASTCOUNT(X),统计连续满足X条件的周期数.\n例如:\nBARSLASTCOUNT(CLOSE>OPEN)表示统计连续收阳的周期数", category: "逻辑函数" },
  { id: 114, label: "FILTER", detail: "过滤", documentation: "过滤连续出现的信号.\n用法:FILTER(X,N):X满足条件后,将其后N周期内的数据置为0,N为常量.\n例如:\nFILTER(CLOSE>OPEN,5)查找阳线,5天内再次出现的阳线不被记录在内", category: "逻辑函数" },
  { id: 115, label: "CALCSTOCKINDEX", detail: "指标引用", documentation: "指标引用.\n用法:CALCSTOCKINDEX(品种代码,指标名称,指标输出),返回该指标相应输出的计算值.\n例如:\nCALCSTOCKINDEX('SH600000','KDJ',3)表示上证600000的KDJ指标第3个输出即J之值,第一个参数可在前面加SZ(深市),SH(沪市),BJ(京市),或市场_,", category: "引用函数" },
];
