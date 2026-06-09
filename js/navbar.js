// 顶部导航栏交互
(function() {
    var menuItems = document.querySelectorAll('.menu-item');
    var searchInput = document.querySelector('.search-input');
    var importFileInput = document.getElementById('importFileInput');
    var currentRole = null;
    
    // 获取当前角色
    function getCurrentRole() {
        if (typeof window.getCurrentRole === 'function') {
            return window.getCurrentRole();
        }
        return sessionStorage.getItem('userRole') || 'user';
    }
    
    // 导出数据
    function exportData(role) {
        // 收集所有需要导出的数据
        var exportData = {
            exportTime: new Date().toISOString(),
            role: role,
            version: '1.0',
            data: {
                treeData: typeof treeData !== 'undefined' ? treeData : null,
                // 可以添加更多需要导出的数据
                allPagesData: {
                    timeline: '发展历程数据',
                    security: '三安全知识库数据',
                    mechanism: '多边合作机制数据',
                    regional: '区域合作平台数据',
                    achievement: '全球治理成果数据'
                }
            }
        };
        
        // 生成文件名
        var now = new Date();
        var timestamp = now.getFullYear() + 
            String(now.getMonth() + 1).padStart(2, '0') + 
            String(now.getDate()).padStart(2, '0') + '_' +
            String(now.getHours()).padStart(2, '0') +
            String(now.getMinutes()).padStart(2, '0') +
            String(now.getSeconds()).padStart(2, '0');
        
        var filename = '';
        if (role === 'admin') {
            filename = '管理员_' + timestamp + '.json';
        } else {
            filename = '用户端备份_' + timestamp + '.json';
        }
        
        // 创建下载
        var dataStr = JSON.stringify(exportData, null, 2);
        var blob = new Blob([dataStr], {type: 'application/json'});
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        showMessage('导出成功！文件名：' + filename, 2000);
    }
    
    // 导入数据
    function importData(file, role) {
        var reader = new FileReader();
        reader.onload = function(e) {
            try {
                var importedData = JSON.parse(e.target.result);
                
                // 验证数据格式
                if (!importedData.data || !importedData.data.treeData) {
                    showMessage('导入失败：文件格式不正确', 2000);
                    return;
                }
                
                // 根据角色决定导入逻辑
                if (role === 'admin') {
                    // 管理员导入：覆盖所有数据
                    if (typeof treeData !== 'undefined' && importedData.data.treeData) {
                        // 更新全局 treeData
                        Object.assign(window.treeData, importedData.data.treeData);
                        // 重新渲染图谱
                        if (typeof initChart === 'function') {
                            var mindmap = document.getElementById('mindmap');
                            if (mindmap) mindmap.innerHTML = '';
                            initChart();
                        }
                        showMessage('导入成功！数据已覆盖', 2000);
                    }
                } else {
                    // 用户导入：用管理员导出的文件覆盖用户端
                    if (importedData.role === 'admin') {
                        if (typeof treeData !== 'undefined' && importedData.data.treeData) {
                            Object.assign(window.treeData, importedData.data.treeData);
                            if (typeof initChart === 'function') {
                                var mindmap = document.getElementById('mindmap');
                                if (mindmap) mindmap.innerHTML = '';
                                initChart();
                            }
                            showMessage('导入成功！已同步管理员数据', 2000);
                        }
                    } else {
                        showMessage('导入失败：请使用管理员导出的文件', 2000);
                    }
                }
                
            } catch (err) {
                showMessage('导入失败：文件解析错误', 2000);
                console.error(err);
            }
        };
        reader.readAsText(file);
    }
    
    // 显示消息提示
    function showMessage(msg, duration) {
        var msgDiv = document.getElementById('importMsg');
        if (!msgDiv) {
            msgDiv = document.createElement('div');
            msgDiv.id = 'importMsg';
            msgDiv.style.cssText = 'position:fixed; bottom:100px; left:50%; transform:translateX(-50%); background:rgba(0,0,0,0.85); color:#0ff; padding:10px 24px; border-radius:40px; font-size:14px; z-index:1000; border:1px solid #0ff; pointer-events:none; transition:opacity 0.3s;';
            document.body.appendChild(msgDiv);
        }
        msgDiv.innerHTML = msg;
        msgDiv.style.opacity = '1';
        setTimeout(function() {
            msgDiv.style.opacity = '0';
        }, duration);
    }
    
    // 处理搜索命令
    function handleCommand(inputValue) {
        var role = getCurrentRole();
        var command = inputValue.trim().toLowerCase();
        
        if (command === '导出') {
            exportData(role);
            return true;
        } else if (command === '导入') {
            if (importFileInput) {
                importFileInput.click();
                return true;
            }
        }
        return false;
    }
    
    // 监听导入文件选择
    if (importFileInput) {
        importFileInput.addEventListener('change', function(e) {
            if (e.target.files && e.target.files.length > 0) {
                var role = getCurrentRole();
                importData(e.target.files[0], role);
                e.target.value = '';
            }
        });
    }
    
    // 菜单点击切换
    function setActiveMenu(activeItem) {
        menuItems.forEach(function(item) {
            item.classList.remove('active');
        });
        activeItem.classList.add('active');
    }
    
    function handleMenuClick(event) {
        var item = event.currentTarget;
        var page = item.getAttribute('data-page');
        
        setActiveMenu(item);
        
        if (page !== 'knowledge') {
            if (page === 'timeline' && typeof renderTimelinePage === 'function') {
                renderTimelinePage();
            } else if (page === 'security' && typeof renderSecurityPage === 'function') {
                renderSecurityPage();
            } else if (page === 'mechanism' && typeof renderMechanismPage === 'function') {
                renderMechanismPage();
            } else if (page === 'regional' && typeof renderRegionalPage === 'function') {
                renderRegionalPage();
            } else if (page === 'achievement' && typeof renderAchievementPage === 'function') {
                renderAchievementPage();
            }
            if (typeof switchToPage === 'function') {
                switchToPage(page);
            }
        } else {
            if (typeof switchToPage === 'function') {
                switchToPage('knowledge');
            }
        }
        
        console.log('切换到模块: ' + page);
        item.style.transform = 'scale(0.96)';
        setTimeout(function() {
            item.style.transform = '';
        }, 150);
    }
    
    menuItems.forEach(function(item) {
        item.addEventListener('click', handleMenuClick);
    });
    
    // 搜索框功能
    if (searchInput) {
        // 输入时搜索节点
        searchInput.addEventListener('input', function(e) {
            var keyword = this.value.trim();
            if (typeof window.searchAndHighlight === 'function') {
                window.searchAndHighlight(keyword);
            }
        });
        
        // 回车处理命令
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                var value = this.value.trim();
                var isCommand = handleCommand(value);
                if (isCommand) {
                    // 如果是命令，清空搜索框
                    this.value = '';
                } else if (value && typeof window.searchAndHighlight === 'function') {
                    window.searchAndHighlight(value);
                }
            }
        });
    }
    
    // 快捷键 Ctrl+K / Cmd+K 聚焦搜索框
    document.addEventListener('keydown', function(e) {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            if (searchInput) {
                searchInput.focus();
                searchInput.select();
            }
        }
    });
    
    // 左上角 Logo 点击刷新图表
    var logoArea = document.querySelector('.navbar-logo');
    if (logoArea) {
        logoArea.style.cursor = 'pointer';
        logoArea.addEventListener('click', function() {
            var knowledgeMenu = document.querySelector('.menu-item[data-page="knowledge"]');
            if (knowledgeMenu) {
                document.querySelectorAll('.menu-item').forEach(function(item) {
                    item.classList.remove('active');
                });
                knowledgeMenu.classList.add('active');
            }
            
            if (typeof initChart === 'function') {
                var mindmap = document.getElementById('mindmap');
                if (mindmap) {
                    mindmap.innerHTML = '';
                }
                initChart();
            }
            
            var sidebar = document.getElementById('sidebar');
            var toggle = document.getElementById('sidebarToggle');
            if (sidebar) sidebar.classList.remove('collapsed');
            if (toggle) {
                toggle.classList.remove('collapsed');
                toggle.innerHTML = '◀';
            }
            
            if (typeof switchToPage === 'function') {
                switchToPage('knowledge');
            }
        });
    }
})();