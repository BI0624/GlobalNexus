// 登录认证模块
(function() {
    var currentRole = null;
    var isInitialized = false;  // 防止重复初始化
    
    // 账号配置
    var ACCOUNTS = {
        user: {
            username: 'user',
            password: '123456',
            role: 'user'
        },
        admin: {
            username: 'admin',
            password: 'jnzy123456',
            role: 'admin'
        }
    };
    
    // 获取DOM元素
    var loginPage = document.getElementById('loginPage');
    var mainApp = document.getElementById('mainApp');
    var loginBtn = document.getElementById('loginBtn');
    var loginUsername = document.getElementById('loginUsername');
    var loginPassword = document.getElementById('loginPassword');
    var logoutBtn = document.getElementById('logoutBtn');
    var adminEditBtn = document.getElementById('adminEditBtn');
    
    // 等待所有脚本加载完成后初始化
    function waitForScriptsAndInit(callback) {
        // 如果已经初始化过，直接调用回调
        if (isInitialized) {
            if (callback) callback();
            return;
        }
        
        var checkInterval = setInterval(function() {
            if (typeof initChart === 'function' && 
                typeof initPageContainers === 'function' &&
                typeof renderTimelinePage === 'function') {
                clearInterval(checkInterval);
                isInitialized = true;
                if (callback) callback();
            }
        }, 50);
        
        setTimeout(function() {
            clearInterval(checkInterval);
            if (!isInitialized) {
                isInitialized = true;
                if (callback) callback();
            }
        }, 3000);
    }
    
    // 重新初始化所有页面组件
    function reinitApp() {
        console.log('reinitApp 开始执行');
        
        // 清空图表容器
        var mindmap = document.getElementById('mindmap');
        if (mindmap) {
            mindmap.innerHTML = '';
        }
        
        // 重新初始化图表
        if (typeof initChart === 'function') {
            initChart();
        }
        
        // 重置侧边栏折叠状态
        var sidebar = document.getElementById('sidebar');
        var toggle = document.getElementById('sidebarToggle');
        if (sidebar) {
            sidebar.classList.remove('collapsed');
        }
        if (toggle) {
            toggle.classList.remove('collapsed');
            toggle.innerHTML = '◀';
        }
        
        console.log('应用已重新初始化');
    }
    
    // 首次完整初始化（登录成功后调用一次）
    function fullInit() {
        console.log('fullInit 开始执行');
        
        // 清理旧容器
        var oldContainers = document.querySelectorAll('.page-container');
        oldContainers.forEach(function(container) {
            if (container && container.parentNode) container.parentNode.removeChild(container);
        });
        
        // 初始化页面容器
        if (typeof initPageContainers === 'function') {
            initPageContainers();
        }
        
        // 渲染所有页面
        if (typeof renderTimelinePage === 'function') {
            renderTimelinePage();
        }
        if (typeof renderSecurityPage === 'function') {
            renderSecurityPage();
        }
        if (typeof renderMechanismPage === 'function') {
            renderMechanismPage();
        }
        if (typeof renderRegionalPage === 'function') {
            renderRegionalPage();
        }
        if (typeof renderAchievementPage === 'function') {
            renderAchievementPage();
        }
        
        // 初始化图表
        if (typeof initChart === 'function') {
            initChart();
        }
        
        console.log('完整初始化完成');
    }
    
    // 显示主应用
    function showMainApp() {
        loginPage.style.display = 'none';
        mainApp.style.display = 'block';
        
        // 显示/隐藏管理员编辑按钮
        if (adminEditBtn) {
            adminEditBtn.style.display = currentRole === 'admin' ? 'flex' : 'none';
        }
        
        // 存储登录状态
        sessionStorage.setItem('isLoggedIn', 'true');
        sessionStorage.setItem('userRole', currentRole);
        
        // 等待脚本加载后执行完整初始化（仅首次）
        waitForScriptsAndInit(function() {
            if (!window._fullInitDone) {
                window._fullInitDone = true;
                fullInit();
            } else {
                // 非首次登录只需要刷新图表
                reinitApp();
            }
        });
        
        console.log('登录成功，角色：' + currentRole);
    }
    
    // 登录逻辑
    function doLogin() {
        var username = loginUsername.value.trim();
        var password = loginPassword.value.trim();
        
        if (!username) {
            alert('请输入用户名');
            return;
        }
        if (!password) {
            alert('请输入密码');
            return;
        }
        
        var account = null;
        if (username === ACCOUNTS.user.username && password === ACCOUNTS.user.password) {
            account = ACCOUNTS.user;
        } else if (username === ACCOUNTS.admin.username && password === ACCOUNTS.admin.password) {
            account = ACCOUNTS.admin;
        }
        
        if (!account) {
            alert('用户名或密码错误！\n\n用户账号：user / 123456\n管理员：admin / jnzy123456');
            return;
        }
        
        currentRole = account.role;
        showMainApp();
    }
    
    // 退出登录
    function doLogout() {
        sessionStorage.clear();
        window._fullInitDone = false;
        isInitialized = false;
        
        var mindmap = document.getElementById('mindmap');
        if (mindmap) {
            mindmap.innerHTML = '';
        }
        
        loginPage.style.display = 'flex';
        mainApp.style.display = 'none';
        
        loginUsername.value = '';
        loginPassword.value = '';
        
        console.log('已退出登录');
    }
    
    // 检查自动登录（刷新页面后）
    function checkAutoLogin() {
        var isLoggedIn = sessionStorage.getItem('isLoggedIn');
        var savedRole = sessionStorage.getItem('userRole');
        
        if (isLoggedIn === 'true' && savedRole) {
            currentRole = savedRole;
            loginPage.style.display = 'none';
            mainApp.style.display = 'block';
            
            if (adminEditBtn) {
                adminEditBtn.style.display = currentRole === 'admin' ? 'flex' : 'none';
            }
            
            // 刷新后重新初始化
            waitForScriptsAndInit(function() {
                window._fullInitDone = false;
                fullInit();
                window._fullInitDone = true;
            });
        } else {
            loginPage.style.display = 'flex';
            mainApp.style.display = 'none';
        }
    }
    
    // 绑定事件
    if (loginBtn) loginBtn.addEventListener('click', doLogin);
    if (logoutBtn) logoutBtn.addEventListener('click', doLogout);
    
    if (loginPassword) {
        loginPassword.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') doLogin();
        });
    }
    if (loginUsername) {
        loginUsername.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') doLogin();
        });
    }
    
    // 自动登录检查
    checkAutoLogin();
    
    // 全局导出
    window.getCurrentRole = function() { return currentRole; };
    window.reinitApp = reinitApp;
})();