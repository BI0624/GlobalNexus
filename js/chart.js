// ECharts 图表渲染配置
var myChart = null;
var chartDom = document.getElementById('mindmap');

// 层级下钻历史栈
var drillHistory = [];
var currentRootData = null;

function initChart() {
    if (myChart && myChart.dispose) myChart.dispose();
    if (!chartDom) return;
    
    myChart = echarts.init(chartDom);
    
    // 设置初始根数据（使用预览版）
    currentRootData = window.previewTreeData || treeData;
    renderChart(currentRootData);
}

// 渲染图表（根据当前根节点）
function renderChart(rootData) {
    if (!myChart) return;
    
    var option = {
        tooltip: {
            trigger: 'item',
            triggerOn: 'mousemove',
            backgroundColor: 'rgba(0, 10, 20, 0.95)',
            borderColor: '#0ff',
            borderWidth: 1,
            textStyle: { color: '#0ff', fontSize: 11, fontFamily: 'monospace' },
            confine: true,
            extraCssText: 'max-width:280px; white-space:normal; word-wrap:break-word;',
            formatter: function(params) {
                if (params && params.data) {
                    var name = params.name;
                    var time = params.data.time || '暂无时间信息';
                    var partners = params.data.partners || '暂无参与方信息';
                    var shortDesc = params.data.desc || '暂无描述';
                    
                    var html = '<div style="max-width:260px; word-wrap:break-word; white-space:normal;">';
                    html += '<strong style="font-size:13px; color:#0ff; display:block; margin-bottom:6px;">' + name + '</strong>';
                    html += '<hr style="border-color:rgba(0,255,255,0.3); margin:4px 0;">';
                    html += '<div style="color:#88aacc; font-size:11px;">📅 ' + time + '</div>';
                    html += '<div style="color:#88aacc; font-size:11px; margin-top:2px;">🤝 ' + partners + '</div>';
                    html += '<hr style="border-color:rgba(0,255,255,0.2); margin:6px 0;">';
                    html += '<div style="color:#cceeff; font-size:10px; line-height:1.5;">' + shortDesc + '</div>';
                    html += '</div>';
                    return html;
                }
                return params.name;
            }
        },
        series: [{
            type: 'tree',
            data: [rootData],
            layout: 'radial',
            symbol: 'circle',
            symbolSize: function(val, params) {
                var depth = params.treePathInfo ? params.treePathInfo.length : 0;
                if (depth === 1) return 32;
                if (depth === 2) return 26;
                if (depth === 3) return 20;
                return 14;
            },
            nodePadding: 40,
            initialTreeDepth: 2,
            roam: true,
            expandAndCollapse: false,
            label: {
                position: 'left',
                fontSize: 11,
                color: '#cceeff',
                offset: [8, 0],
                rotate: 0,
                fontWeight: 'normal',
                fontFamily: 'Microsoft YaHei, Segoe UI'
            },
            lineStyle: {
                color: 'rgba(0, 200, 255, 0.5)',
                width: 1.5,
                curveness: 0.5,
                type: 'solid'
            },
            emphasis: { scale: false },
            itemStyle: {
                borderColor: '#0ff',
                borderWidth: 1.2
            },
            edgeShape: 'curve',
            leaves: { label: { position: 'right', offset: [8, 0], fontSize: 10 } }
        }]
    };
    
    myChart.setOption(option, true);
    
    // 绑定事件
    bindChartEvents();
}

// 绑定图表事件
var clickTimer = null;
var pendingClickParams = null;

function bindChartEvents() {
    if (!myChart) return;
    
    // 单击节点：延迟执行，等待可能的双击
    myChart.off('click');
    myChart.on('click', function(params) {
        if (params && params.data) {
            // 清除之前的定时器
            if (clickTimer) {
                clearTimeout(clickTimer);
                clickTimer = null;
            }
            
            // 保存参数，延迟执行
            pendingClickParams = params;
            clickTimer = setTimeout(function() {
                // 延迟后执行打开详情抽屉
                if (pendingClickParams && pendingClickParams.data) {
                    updateDrawerContent(
                        pendingClickParams.name, 
                        pendingClickParams.data.desc, 
                        pendingClickParams.data.time, 
                        pendingClickParams.data.partners
                    );
                }
                pendingClickParams = null;
                clickTimer = null;
            }, 200);
        }
    });
    
    // 双击节点：取消单击的延迟执行，执行展开/下钻
    myChart.off('dblclick');
    myChart.on('dblclick', function(params) {
        // 清除单击的定时器，阻止打开详情抽屉
        if (clickTimer) {
            clearTimeout(clickTimer);
            clickTimer = null;
            pendingClickParams = null;
        }
        
        // 执行展开/下钻
        if (params && params.data) {
            expandNode(params.data);
        }
    });
}

// 展开节点（显示完整子节点）
function expandNode(nodeData) {
    var nodeName = nodeData.name;
    
    // 特殊处理：双击"核心理论支撑"时，加载带详细子节点的版本
    if (nodeName === "核心理论支撑" && window.detailedTheoryData) {
        drillHistory.push({
            root: currentRootData,
            nodeName: currentRootData.name
        });
        currentRootData = window.detailedTheoryData;
        renderChart(currentRootData);
        showMessage('已展开三大倡议详细子节点', 1500);
        showBackButtonHint();
        return;
    }
    
    // 处理普通二级节点：检查是否有完整版数据
    if (window.fullSecondLevelData && window.fullSecondLevelData[nodeName]) {
        var fullNode = JSON.parse(JSON.stringify(window.fullSecondLevelData[nodeName]));
        
        drillHistory.push({
            root: currentRootData,
            nodeName: currentRootData.name
        });
        
        // 以该二级节点为根，显示完整子节点
        var newRoot = {
            name: fullNode.name,
            symbolSize: fullNode.symbolSize,
            itemStyle: fullNode.itemStyle,
            time: fullNode.time,
            partners: fullNode.partners,
            desc: fullNode.desc,
            detail: fullNode.detail,
            children: fullNode.children
        };
        
        currentRootData = newRoot;
        renderChart(currentRootData);
        showMessage('展开: ' + nodeName + ' 完整内容', 1500);
        showBackButtonHint();
        return;
    }
    
    // 如果节点没有子节点
    if (!nodeData.children || nodeData.children.length === 0) {
        showMessage('该节点没有更多内容可展开', 1500);
        return;
    }
    
    // 普通下钻（节点本身有子节点）
    drillHistory.push({
        root: currentRootData,
        nodeName: currentRootData.name
    });
    
    var newRoot = JSON.parse(JSON.stringify(nodeData));
    currentRootData = newRoot;
    renderChart(currentRootData);
    showMessage('进入: ' + nodeData.name, 1500);
    showBackButtonHint();
}

// 返回上一层级
function drillUp() {
    if (drillHistory.length === 0) {
        showMessage('已在最顶层，无法返回', 1500);
        return;
    }
    
    var previous = drillHistory.pop();
    currentRootData = previous.root;
    renderChart(currentRootData);
    
    if (drillHistory.length === 0) {
        hideBackButtonHint();
    }
}

// 重置到顶层（预览模式）
function resetToTop() {
    drillHistory = [];
    currentRootData = window.previewTreeData || treeData;
    renderChart(currentRootData);
    hideBackButtonHint();
    showMessage('已返回知识图谱首页', 1500);
}

function showMessage(msg, duration) {
    var msgDiv = document.getElementById('drillMessage');
    if (!msgDiv) {
        msgDiv = document.createElement('div');
        msgDiv.id = 'drillMessage';
        msgDiv.style.cssText = 'position:fixed; bottom:100px; left:50%; transform:translateX(-50%); background:rgba(0,0,0,0.8); color:#0ff; padding:8px 20px; border-radius:40px; font-size:13px; z-index:300; border:1px solid #0ff; pointer-events:none; transition:opacity 0.3s;';
        document.body.appendChild(msgDiv);
    }
    msgDiv.innerHTML = msg;
    msgDiv.style.opacity = '1';
    setTimeout(function() {
        msgDiv.style.opacity = '0';
    }, duration);
}

function showBackButtonHint() {
    var backBtn = document.getElementById('drillBackBtn');
    if (!backBtn) {
        backBtn = document.createElement('button');
        backBtn.id = 'drillBackBtn';
        backBtn.innerHTML = '⬅ 返回上一级';
        backBtn.style.cssText = 'position:fixed; bottom:30px; left:30px; background:rgba(0,0,0,0.7); color:#0ff; border:1px solid #0ff; border-radius:30px; padding:8px 20px; cursor:pointer; z-index:300; font-size:13px; font-family:inherit; transition:all 0.2s;';
        backBtn.onmouseenter = function() { this.style.background = 'rgba(0,255,255,0.2)'; };
        backBtn.onmouseleave = function() { this.style.background = 'rgba(0,0,0,0.7)'; };
        backBtn.onclick = function() { drillUp(); };
        document.body.appendChild(backBtn);
    }
    backBtn.style.display = 'block';
}

function hideBackButtonHint() {
    var backBtn = document.getElementById('drillBackBtn');
    if (backBtn) {
        backBtn.style.display = 'none';
    }
}

// 搜索高亮功能
function searchAndHighlight(keyword) {
    if (!myChart) return;
    
    if (!keyword || keyword.trim() === '') {
        myChart.dispatchAction({
            type: 'downplay',
            seriesIndex: 0
        });
        return;
    }
    
    var keywordLower = keyword.toLowerCase().trim();
    var matchedNames = [];
    
    function findMatchingNodes(node) {
        if (node.name && node.name.toLowerCase().includes(keywordLower)) {
            matchedNames.push(node.name);
        }
        if (node.children) {
            for (var i = 0; i < node.children.length; i++) {
                findMatchingNodes(node.children[i]);
            }
        }
    }
    
    findMatchingNodes(currentRootData);
    
    if (matchedNames.length > 0) {
        console.log('找到匹配节点: ' + matchedNames.join(', '));
        showSearchResult(matchedNames);
    } else {
        showSearchResult([]);
    }
}

function showSearchResult(matchedNames) {
    var resultDiv = document.getElementById('searchResultTip');
    if (!resultDiv) {
        resultDiv = document.createElement('div');
        resultDiv.id = 'searchResultTip';
        resultDiv.style.cssText = 'position:fixed; top:80px; right:20px; background:rgba(0,0,0,0.8); color:#0ff; padding:8px 16px; border-radius:8px; border-left:3px solid #0ff; font-size:12px; z-index:300; transition:opacity 0.5s;';
        document.body.appendChild(resultDiv);
    }
    if (matchedNames.length > 0) {
        resultDiv.innerHTML = '🔍 找到 ' + matchedNames.length + ' 个匹配节点<br><span style="font-size:10px; color:#88aacc;">' + matchedNames.slice(0, 3).join(', ') + (matchedNames.length > 3 ? '...' : '') + '</span>';
    } else {
        resultDiv.innerHTML = '🔍 未找到匹配节点';
    }
    resultDiv.style.opacity = '1';
    setTimeout(function() {
        resultDiv.style.opacity = '0';
    }, 3000);
}

// 导出全局函数
window.searchAndHighlight = searchAndHighlight;
window.resetToTop = resetToTop;
window.drillUp = drillUp;

// 窗口适配
window.addEventListener('resize', function() {
    if (myChart) setTimeout(function() { myChart.resize(); }, 100);
});

// 启动
initChart();