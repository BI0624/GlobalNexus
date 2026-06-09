// 入口文件：初始化所有模块（仅在主应用显示时调用）
function init() {
    if (typeof initPageContainers === 'function') {
        initPageContainers();
    }
    
    if (typeof initChart === 'function') {
        initChart();
    }
    
    console.log('全球治理知识图谱已启动');
}

// 等待 DOM 加载完成，但不自动初始化（由 auth.js 在登录后调用）
document.addEventListener('DOMContentLoaded', function() {
    // 不自动初始化，等待登录成功
    console.log('DOM 加载完成，等待登录');
});