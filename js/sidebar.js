// 统计节点数量
function countNodes(node, typeCount) {
    if (!typeCount) typeCount = { initiatives: 0, mechanisms: 0, projects: 0 };
    
    // 统计倡议节点（三大倡议）
    if (node.name === "全球发展倡议 (GDI)" || 
        node.name === "全球安全倡议 (GSI)" || 
        node.name === "全球文明倡议 (GCI)") {
        typeCount.initiatives++;
    }
    // 统计机制节点（有子节点的非叶子节点，排除根节点和倡议节点）
    else if (node.children && node.children.length > 0 && 
             node.name !== "人类命运共同体" &&
             node.name !== "全球发展倡议 (GDI)" &&
             node.name !== "全球安全倡议 (GSI)" &&
             node.name !== "全球文明倡议 (GCI)") {
        typeCount.mechanisms++;
    }
    // 统计项目节点（叶子节点，无子节点）
    else if (node.name && !node.children && 
             node.name !== "人类命运共同体") {
        typeCount.projects++;
    }
    
    if (node.children) {
        node.children.forEach(function(c) {
            countNodes(c, typeCount);
        });
    }
    return typeCount;
}

// 更新统计数据
function updateStats() {
    var counts = countNodes(treeData);
    var statInitiatives = document.getElementById('statInitiatives');
    var statMechanisms = document.getElementById('statMechanisms');
    var statProjects = document.getElementById('statProjects');
    
    if (statInitiatives) statInitiatives.innerText = counts.initiatives;
    if (statMechanisms) statMechanisms.innerText = counts.mechanisms;
    if (statProjects) statProjects.innerText = counts.projects;
    
    console.log('统计数据: 倡议=' + counts.initiatives + ', 机制=' + counts.mechanisms + ', 项目=' + counts.projects);
}

// 图例数据（与图谱二级节点完全对应）
var legendData = [
    { name: "人类命运共同体", color: "#ffd700", desc: "核心理念" },
    { name: "中国多边合作实践", color: "#f97316", desc: "合作实践" },
    { name: "核心理念与治理原则", color: "#3b82f6", desc: "底层逻辑支撑" },
    { name: "核心理论支撑", color: "#10b981", desc: "三大全球倡议" },
    { name: "全球性多边机制依托", color: "#8b5cf6", desc: "制度保障" },
    { name: "实体落地载体", color: "#ec4898", desc: "实操抓手" },
    { name: "实践成果与全球价值", color: "#06b6d4", desc: "成果总结" }
];

// 更新图例
function updateLegend() {
    var legendContainer = document.querySelector('.legend-list');
    if (!legendContainer) return;
    
    // 清空现有图例
    legendContainer.innerHTML = '';
    
    // 重新生成图例
    legendData.forEach(function(item) {
        var legendItem = document.createElement('div');
        legendItem.className = 'legend-item';
        legendItem.innerHTML = '<div class="legend-color" style="background:' + item.color + '; box-shadow:0 0 4px ' + item.color + ';"></div><span>' + item.name + '</span>';
        legendContainer.appendChild(legendItem);
    });
}

// 侧边栏折叠功能
function initSidebar() {
    var sidebar = document.getElementById('sidebar');
    var toggle = document.getElementById('sidebarToggle');
    
    if (!sidebar || !toggle) return;
    
    // 移除旧的监听器，重新绑定（防止重复绑定）
    var newToggle = toggle.cloneNode(true);
    toggle.parentNode.replaceChild(newToggle, toggle);
    
    newToggle.addEventListener('click', function() {
        var sidebarEl = document.getElementById('sidebar');
        if (sidebarEl) {
            sidebarEl.classList.toggle('collapsed');
            this.classList.toggle('collapsed');
            this.innerHTML = sidebarEl.classList.contains('collapsed') ? '▶' : '◀';
        }
    });
    
    // 更新全局引用
    window.sidebarToggle = newToggle;
}

// 初始化所有
updateStats();
updateLegend();
initSidebar();