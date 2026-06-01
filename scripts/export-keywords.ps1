# PowerShell 脚本：从 keyword.ts 提取关键字数据并输出为 JSON
$src = "c:\Users\Administrator\Desktop\tdx-indicator-formula\server\src\complete\keyword.ts"
$out = "c:\Users\Administrator\Desktop\tdx-indicator-formula\client\src\keywords.json"

$content = Get-Content $src -Raw

# 用正则表达式提取每个关键字对象
# 匹配 { label: "XXX", detail: "YYY", documentation: `ZZZ` }
$pattern = '(?s){\s*label:\s*"([^"]*)",\s*detail:\s*"([^"]*)",\s*documentation:\s*`([^`]*)`'

$matches = [regex]::Matches($content, $pattern)

$keywords = @()
$id = 1

foreach ($m in $matches) {
    $label = $m.Groups[1].Value
    $detail = $m.Groups[2].Value
    $doc = $m.Groups[3].Value.Trim() -replace '\\', '\\' -replace '"', '\"' -replace '[[:cntrl:]]', ''

    # 分类逻辑
    $category = "其他"
    $labelUpper = $label.ToUpper()
    
    $priceKeywords = @("HIGH","H","LOW","L","CLOSE","C","OPEN","O","VOL","V","AMOUNT","AMO","ADVANCE","DECLINE","ZSTJJ","VOLINSTK","QHJSJ","HKSHORTVOL")
    $timeKeywords = @("DATE","TIME","TIME2","YEAR","MONTH","WEEKOFYEAR","WEEKDAY","DAY","HOUR","MINUTE","DAYSTOTODAY","FROMOPEN","TOTALFZNUM","MACHINEDATE","MACHINETIME","MACHINEWEEK")
    $maKeywords = @("MA","SMA","TMA","MEMA","EMA","EXPMA","EXPMEMA","WMA","DMA","AMA","XMA")
    $extremeKeywords = @("HHV","LLV","HHVBARS","LLVBARS","HHVLLV","HOD","LOD")
    $logicKeywords = @("CROSS","LONGCROSS","UPNDAY","DOWNNDAY","NDAY","EXIST","EXISTR","EVERY","LAST","BARSLAST","BARSLASTS","BARSSINCEN","BARSSINCE","BARSCOUNT","CURRBARSCOUNT","TOTALBARSCOUNT","ISLASTBAR","BARSTATUS")
    $refKeywords = @("REF","REFX","REFV","REFXV","REFDATE","BACKSET","ALIGNRIGHT","BARSNEXT")
    $statKeywords = @("SUM","MULAR","SUMBARS","SUMBARSX","COUNT","BARSLASTCOUNT","AVEDEV","DEVSQ","FORCAST","SLOPE","STD","STDP","STDDEV","VAR","VARP","COVAR","RELATE","BETA","BETAEX")
    $mathKeywords = @("ABS","ACOS","ASIN","ATAN","COS","SIN","TAN","EXP","LN","LOG","SQRT","CEILING","FLOOR","INTPART","FRACPART","ROUND","ROUND2","SIGN","MOD","POW","MAX","MIN","MAX6","MIN6","REVERSE","RANGE","BETWEEN","SGN")
    $drawKeywords = @("STICKLINE","DRAWICON","DRAWTEXT","DRAWTEXT_FIX","DRAWNUMBER","DRAWNUMBER_FIX","DRAWKLINE","DRAWLINE","DRAWSL","POLYLINE","RGB","DRAWBAND","DRAWBMP","DRAWGBK","DRAWGBK_DIV","DRAWRECTREL")
    $costKeywords = @("TR","COST","WINNER","LWINNER","PWINNER","COSTEX","PPART","ZIG","ZIGA","PEAK","PEAKBARS","TROUGH","TROUGHBARS","SAR","SARTURN","NEWSAR","LFS")

    if ($priceKeywords -contains $labelUpper) { $category = "行情数据" }
    elseif ($timeKeywords -contains $labelUpper) { $category = "时间函数" }
    elseif ($maKeywords | Where-Object { $labelUpper.StartsWith($_) }) { $category = "移动平均" }
    elseif ($extremeKeywords | Where-Object { $labelUpper.StartsWith($_) }) { $category = "极值函数" }
    elseif ($logicKeywords | Where-Object { $labelUpper.StartsWith($_) }) { $category = "逻辑函数" }
    elseif ($refKeywords | Where-Object { $labelUpper.StartsWith($_) }) { $category = "引用函数" }
    elseif ($statKeywords | Where-Object { $labelUpper.StartsWith($_) }) { $category = "统计函数" }
    elseif ($mathKeywords | Where-Object { $labelUpper.StartsWith($_) }) { $category = "数学函数" }
    elseif ($drawKeywords | Where-Object { $labelUpper.StartsWith($_) }) { $category = "绘图函数" }
    elseif ($labelUpper.StartsWith("FINANCE")) { $category = "财务数据" }
    elseif ($labelUpper.StartsWith("DYNAINFO")) { $category = "动态行情" }
    elseif ($labelUpper.StartsWith("INDEX") -or $labelUpper.StartsWith("HY_INDEX")) { $category = "大盘数据" }
    elseif ($costKeywords | Where-Object { $labelUpper.StartsWith($_) }) { $category = "成本分布" }
    elseif ($labelUpper -in @("IF","IFF","IFN","IFC","VALUEWHEN","TESTSKIP","NOT","CONST","TOPRANGE","LOWRANGE","FINDHIGH","FINDHIGHBARS","FINDLOW","FINDLOWBARS")) { $category = "逻辑判断" }
    elseif ($labelUpper -in @("FILTER","FILTERX","TFILT","TFILTER","TTFILTER","CALCSTOCKINDEX","INBLOCK","NAMELIKE","CODELIKE","NAMEINCLUDE","GETNAMEOFCODE")) { $category = "选股函数" }
    elseif ($labelUpper.StartsWith("BLOCKSETNUM") -or $labelUpper.StartsWith("HORCALC") -or $labelUpper.StartsWith("INSORT") -or $labelUpper.StartsWith("INSUM")) { $category = "横向统计" }
    elseif (@("CON2STR","VAR2STR","STR2CON","STRLEN","STRCAT","STRSPACE","SUBSTR","VARCAT","STRCMP","FINDSTR") | Where-Object { $labelUpper.StartsWith($_) }) { $category = "字符串函数" }
    elseif ($labelUpper.StartsWith("TDXDLL") -or $labelUpper.StartsWith("USERFUNC")) { $category = "DLL函数" }

    $obj = [ordered]@{
        id = $id
        label = $label
        detail = $detail
        documentation = $doc
        category = $category
    }
    $keywords += $obj
    $id++
}

$json = $keywords | ConvertTo-Json -Depth 10
# 修复 PowerShell 转义问题
$json = $json -replace '\\u003c', '<' -replace '\\u003e', '>'
[System.IO.File]::WriteAllText($out, $json, [System.Text.Encoding]::UTF8)

Write-Host "已导出 $($keywords.Count) 个关键字到 $out"
Write-Host "分类统计:"
$keywords | Group-Object category | Sort-Object Name | ForEach-Object {
    Write-Host "  $($_.Name): $($_.Count) 个"
}
