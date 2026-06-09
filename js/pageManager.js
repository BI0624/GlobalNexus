// 页面切换管理器
var currentPage = 'knowledge';

function switchToPage(pageName) {
    currentPage = pageName;
    
    if (pageName === 'knowledge') {
        location.reload();
        return;
    }
    
    // 隐藏图谱相关元素
    var chartContainer = document.querySelector('.chart-container');
    var sidebar = document.getElementById('sidebar');
    var sidebarToggle = document.getElementById('sidebarToggle');
    var drawer = document.getElementById('drawer');
    var hint = document.querySelector('.hint');
    
    if (chartContainer) chartContainer.style.display = 'none';
    if (sidebar) sidebar.style.display = 'none';
    if (sidebarToggle) sidebarToggle.style.display = 'none';
    if (drawer) drawer.style.display = 'none';
    if (hint) hint.style.display = 'none';
    
    // 先隐藏所有页面容器
    var containers = document.querySelectorAll('.page-container');
    containers.forEach(function(container) {
        container.style.display = 'none';
    });
    
    // 显示当前页面容器
    var activeContainer = document.getElementById('page-' + pageName);
    if (activeContainer) {
        activeContainer.style.display = 'block';
    }
    
    // 根据页面名称渲染对应内容
    if (pageName === 'timeline' && typeof renderTimelinePage === 'function') {
        renderTimelinePage();
    } else if (pageName === 'security' && typeof renderSecurityPage === 'function') {
        renderSecurityPage();
    } else if (pageName === 'mechanism' && typeof renderMechanismPage === 'function') {
        renderMechanismPage();
    } else if (pageName === 'regional' && typeof renderRegionalPage === 'function') {
        renderRegionalPage();
    } else if (pageName === 'achievement' && typeof renderAchievementPage === 'function') {
        renderAchievementPage();
    }
    
    console.log('切换到页面: ' + pageName);
}

// 初始化页面容器
function initPageContainers() {
    var mainContainer = document.querySelector('.main-container');
    if (!mainContainer) return;
    
    var pages = ['timeline', 'security', 'mechanism', 'regional', 'achievement'];
    pages.forEach(function(page) {
        if (!document.getElementById('page-' + page)) {
            var container = document.createElement('div');
            container.id = 'page-' + page;
            container.className = 'page-container';
            container.style.display = 'none';
            mainContainer.appendChild(container);
        }
    });
    
    console.log('页面容器初始化完成');
}

// 暴露全局函数
window.switchToPage = switchToPage;
window.initPageContainers = initPageContainers;