// 编辑器模块 - 管理员编辑功能
(function () {
    var currentEditType = null;
    var modal = null;

    // 创建编辑模态框
    function createModal(title, content, onSave) {
        if (modal) {
            modal.remove();
        }

        modal = document.createElement('div');
        modal.className = 'editor-modal';
        modal.innerHTML = `
            <div class="editor-modal-overlay"></div>
            <div class="editor-modal-container">
                <div class="editor-modal-header">
                    <h3>✏️ ${title}</h3>
                    <button class="editor-modal-close">✕</button>
                </div>
                <div class="editor-modal-body">
                    ${content}
                </div>
                <div class="editor-modal-footer">
                    <button class="editor-btn-cancel">取消</button>
                    <button class="editor-btn-save">保存修改</button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // 绑定事件
        modal.querySelector('.editor-modal-close').addEventListener('click', closeModal);
        modal.querySelector('.editor-btn-cancel').addEventListener('click', closeModal);
        modal.querySelector('.editor-modal-overlay').addEventListener('click', closeModal);
        modal.querySelector('.editor-btn-save').addEventListener('click', function () {
            if (onSave) onSave(modal);
            closeModal();
        });

        modal.style.display = 'flex';
    }

    function closeModal() {
        if (modal) {
            modal.remove();
            modal = null;
        }
    }

    // 显示消息提示
    function showMessage(msg, isError) {
        var msgDiv = document.getElementById('editorMsg');
        if (!msgDiv) {
            msgDiv = document.createElement('div');
            msgDiv.id = 'editorMsg';
            msgDiv.style.cssText = 'position:fixed; bottom:100px; left:50%; transform:translateX(-50%); background:rgba(0,0,0,0.85); color:#0ff; padding:10px 24px; border-radius:40px; font-size:14px; z-index:1000; border:1px solid #0ff; transition:opacity 0.3s;';
            document.body.appendChild(msgDiv);
        }
        msgDiv.innerHTML = msg;
        msgDiv.style.color = isError ? '#ff6666' : '#0ff';
        msgDiv.style.opacity = '1';
        setTimeout(function () {
            msgDiv.style.opacity = '0';
        }, 2500);
    }

    // ========== 1. 编辑节点内容 ==========
    function editNodeContent() {
        showMessage('请先点击图谱中的节点，然后编辑', false);

        // 监听节点点击
        var originalClickHandler = null;
        if (window.myChart) {
            originalClickHandler = window.myChart._handlers.click;

            window.myChart.off('click');
            window.myChart.on('click', function (params) {
                if (params && params.data) {
                    var node = params.data;
                    showNodeEditor(node);
                }
                // 恢复原有点击事件
                window.myChart.off('click');
                if (originalClickHandler) {
                    originalClickHandler.forEach(function (handler) {
                        window.myChart.on('click', handler);
                    });
                }
            });
        }
    }

    function showNodeEditor(node) {
        var nodeName = node.name;
        var nodeDesc = node.desc || '';
        var nodeTime = node.time || '';
        var nodePartners = node.partners || '';
        var nodeDetail = node.detail || {};

        var content = `
            <div class="editor-field">
                <label>节点名称</label>
                <input type="text" id="editNodeName" value="${escapeHtml(nodeName)}" class="editor-input">
            </div>
            <div class="editor-field">
                <label>时间信息</label>
                <input type="text" id="editNodeTime" value="${escapeHtml(nodeTime)}" class="editor-input">
            </div>
            <div class="editor-field">
                <label>参与方</label>
                <input type="text" id="editNodePartners" value="${escapeHtml(nodePartners)}" class="editor-input">
            </div>
            <div class="editor-field">
                <label>简要描述</label>
                <textarea id="editNodeDesc" rows="2" class="editor-textarea">${escapeHtml(nodeDesc)}</textarea>
            </div>
            <div class="editor-field">
                <label>核心内涵</label>
                <textarea id="editNodeCore" rows="3" class="editor-textarea">${escapeHtml(nodeDetail.core || '')}</textarea>
            </div>
            <div class="editor-field">
                <label>覆盖方面</label>
                <textarea id="editNodeCoverage" rows="2" class="editor-textarea">${escapeHtml(nodeDetail.coverage || '')}</textarea>
            </div>
            <div class="editor-field">
                <label>作用与影响</label>
                <textarea id="editNodeEffect" rows="2" class="editor-textarea">${escapeHtml(nodeDetail.effect || '')}</textarea>
            </div>
        `;

        createModal('编辑节点内容', content, function (modal) {
            // 保存修改
            node.desc = modal.querySelector('#editNodeDesc').value;
            node.time = modal.querySelector('#editNodeTime').value;
            node.partners = modal.querySelector('#editNodePartners').value;
            node.detail = node.detail || {};
            node.detail.core = modal.querySelector('#editNodeCore').value;
            node.detail.coverage = modal.querySelector('#editNodeCoverage').value;
            node.detail.effect = modal.querySelector('#editNodeEffect').value;

            // 重新渲染图谱
            if (typeof initChart === 'function') {
                var mindmap = document.getElementById('mindmap');
                if (mindmap) mindmap.innerHTML = '';
                initChart();
            }
            showMessage('节点内容已更新', false);
        });
    }

    // ========== 2. 编辑发展历程 ==========
    function editTimeline() {
        // 获取当前胶卷帧数据
        var frames = document.querySelectorAll('.film-frame');
        var framesData = [];

        frames.forEach(function (frame, index) {
            framesData.push({
                index: index,
                year: frame.querySelector('.frame-year')?.innerText || '',
                title: frame.querySelector('.frame-title')?.innerText || '',
                desc: frame.querySelector('.frame-desc')?.innerText || '',
                status: frame.querySelector('.frame-status')?.innerText || ''
            });
        });

        var content = '<div style="max-height:400px; overflow-y:auto;">';
        framesData.forEach(function (frame) {
            content += `
                <div class="editor-frame-item">
                    <div class="editor-frame-header">📅 ${frame.year}</div>
                    <div class="editor-field"><label>标题</label><input type="text" class="editor-input frame-title-${frame.index}" value="${escapeHtml(frame.title)}"></div>
                    <div class="editor-field"><label>描述</label><textarea rows="2" class="editor-textarea frame-desc-${frame.index}">${escapeHtml(frame.desc)}</textarea></div>
                    <div class="editor-field"><label>状态</label><input type="text" class="editor-input frame-status-${frame.index}" value="${escapeHtml(frame.status)}"></div>
                </div>
                <hr style="border-color:rgba(0,255,255,0.1); margin:15px 0;">
            `;
        });
        content += '</div>';

        createModal('编辑发展历程', content, function (modal) {
            frames.forEach(function (frame, index) {
                var newTitle = modal.querySelector(`.frame-title-${index}`)?.value;
                var newDesc = modal.querySelector(`.frame-desc-${index}`)?.value;
                var newStatus = modal.querySelector(`.frame-status-${index}`)?.value;

                if (newTitle) frame.querySelector('.frame-title').innerText = newTitle;
                if (newDesc) frame.querySelector('.frame-desc').innerText = newDesc;
                if (newStatus) frame.querySelector('.frame-status').innerText = newStatus;
            });
            showMessage('发展历程已更新', false);
        });
    }

    // ========== 3. 编辑三安全知识库 ==========
    function editSecurity() {
        var cards = document.querySelectorAll('.security-card');
        var content = '<div style="max-height:400px; overflow-y:auto;">';

        cards.forEach(function (card, index) {
            var title = card.querySelector('.card-title')?.innerText || '';
            var desc = card.querySelector('.card-desc')?.innerText || '';
            content += `
                <div class="editor-card-item">
                    <div class="editor-card-header">📋 ${title}</div>
                    <div class="editor-field"><label>描述</label><textarea rows="3" class="editor-textarea security-desc-${index}">${escapeHtml(desc)}</textarea></div>
                </div>
                <hr style="border-color:rgba(0,255,255,0.1); margin:15px 0;">
            `;
        });
        content += '</div>';

        createModal('编辑三安全知识库', content, function (modal) {
            cards.forEach(function (card, index) {
                var newDesc = modal.querySelector(`.security-desc-${index}`)?.value;
                if (newDesc && card.querySelector('.card-desc')) {
                    card.querySelector('.card-desc').innerText = newDesc;
                }
            });
            showMessage('三安全知识库已更新', false);
        });
    }

    // ========== 4. 编辑多边合作机制 ==========
    function editMechanism() {
        var cards = document.querySelectorAll('.mechanism-card');
        var content = '<div style="max-height:400px; overflow-y:auto;">';

        cards.forEach(function (card, index) {
            var title = card.querySelector('.card-title')?.innerText || '';
            var members = card.querySelector('.card-members')?.innerText || '';
            var desc = card.querySelector('.card-desc')?.innerText || '';
            content += `
                <div class="editor-card-item">
                    <div class="editor-card-header">🤝 ${title}</div>
                    <div class="editor-field"><label>成员信息</label><input type="text" class="editor-input mechanism-members-${index}" value="${escapeHtml(members)}"></div>
                    <div class="editor-field"><label>描述</label><textarea rows="2" class="editor-textarea mechanism-desc-${index}">${escapeHtml(desc)}</textarea></div>
                </div>
                <hr style="border-color:rgba(0,255,255,0.1); margin:15px 0;">
            `;
        });
        content += '</div>';

        createModal('编辑多边合作机制', content, function (modal) {
            cards.forEach(function (card, index) {
                var newMembers = modal.querySelector(`.mechanism-members-${index}`)?.value;
                var newDesc = modal.querySelector(`.mechanism-desc-${index}`)?.value;
                if (newMembers && card.querySelector('.card-members')) {
                    card.querySelector('.card-members').innerText = newMembers;
                }
                if (newDesc && card.querySelector('.card-desc')) {
                    card.querySelector('.card-desc').innerText = newDesc;
                }
            });
            showMessage('多边合作机制已更新', false);
        });
    }

    // ========== 5. 编辑区域合作平台 ==========
    function editRegional() {
        var cards = document.querySelectorAll('.regional-card');
        var content = '<div style="max-height:400px; overflow-y:auto;">';

        cards.forEach(function (card, index) {
            var regionName = card.querySelector('.region-name')?.innerText || '';
            var platforms = [];
            card.querySelectorAll('.platform strong').forEach(function (platform) {
                platforms.push(platform.innerText);
            });
            content += `
                <div class="editor-card-item">
                    <div class="editor-card-header">🌍 ${regionName}</div>
                    <div class="editor-field"><label>合作平台（用逗号分隔）</label><input type="text" class="editor-input regional-platforms-${index}" value="${escapeHtml(platforms.join(', '))}"></div>
                </div>
                <hr style="border-color:rgba(0,255,255,0.1); margin:15px 0;">
            `;
        });
        content += '</div>';

        createModal('编辑区域合作平台', content, function (modal) {
            cards.forEach(function (card, index) {
                var newPlatforms = modal.querySelector(`.regional-platforms-${index}`)?.value;
                if (newPlatforms) {
                    var platformList = newPlatforms.split(',').map(p => p.trim());
                    var platformContainer = card.querySelector('.region-platforms');
                    if (platformContainer) {
                        platformContainer.innerHTML = '';
                        platformList.forEach(function (p) {
                            platformContainer.innerHTML += `<div class="platform"><strong>${escapeHtml(p)}</strong><span>区域合作平台</span></div>`;
                        });
                    }
                }
            });
            showMessage('区域合作平台已更新', false);
        });
    }

    // ========== 6. 编辑全球治理成果 ==========
    function editAchievement() {
        var stats = document.querySelectorAll('.stat-block');
        var cards = document.querySelectorAll('.achievement-card');
        var content = '<div style="max-height:400px; overflow-y:auto;">';

        content += '<h4 style="color:#0ff; margin-bottom:10px;">📊 统计数据</h4>';
        stats.forEach(function (stat, index) {
            var number = stat.querySelector('.stat-number')?.innerText || '';
            var label = stat.querySelector('.stat-label')?.innerText || '';
            content += `
                <div class="editor-field"><label>${label}</label><input type="text" class="editor-input stat-${index}" value="${escapeHtml(number)}"></div>
            `;
        });

        content += '<h4 style="color:#0ff; margin:20px 0 10px;">🏆 成果卡片</h4>';
        cards.forEach(function (card, index) {
            var title = card.querySelector('.card-title')?.innerText || '';
            var items = [];
            card.querySelectorAll('.card-list li').forEach(function (li) {
                items.push(li.innerText);
            });
            content += `
                <div class="editor-card-item">
                    <div class="editor-card-header">${title}</div>
                    <div class="editor-field"><label>成果列表（每行一个）</label><textarea rows="4" class="editor-textarea achievement-items-${index}">${escapeHtml(items.join('\n'))}</textarea></div>
                </div>
                <hr style="border-color:rgba(0,255,255,0.1); margin:15px 0;">
            `;
        });
        content += '</div>';

        createModal('编辑全球治理成果', content, function (modal) {
            stats.forEach(function (stat, index) {
                var newNumber = modal.querySelector(`.stat-${index}`)?.value;
                if (newNumber && stat.querySelector('.stat-number')) {
                    stat.querySelector('.stat-number').innerText = newNumber;
                }
            });
            cards.forEach(function (card, index) {
                var newItems = modal.querySelector(`.achievement-items-${index}`)?.value;
                if (newItems && card.querySelector('.card-list')) {
                    var itemList = newItems.split('\n').filter(i => i.trim());
                    card.querySelector('.card-list').innerHTML = '';
                    itemList.forEach(function (item) {
                        card.querySelector('.card-list').innerHTML += `<li>${escapeHtml(item)}</li>`;
                    });
                }
            });
            showMessage('全球治理成果已更新', false);
        });
    }

    // ========== 7. 编辑侧边栏图例 ==========
    function editLegend() {
        var legendItems = document.querySelectorAll('.legend-item');
        var content = '<div style="max-height:400px; overflow-y:auto;">';

        legendItems.forEach(function (item, index) {
            var name = item.querySelector('span')?.innerText || '';
            var color = item.querySelector('.legend-color')?.style.background || '#0ff';
            content += `
                <div class="editor-field">
                    <label>图例 ${index + 1}</label>
                    <div style="display:flex; gap:10px;">
                        <input type="text" class="editor-input legend-name-${index}" value="${escapeHtml(name)}" style="flex:2;">
                        <input type="color" class="editor-input legend-color-${index}" value="${rgbToHex(color)}" style="width:60px;">
                    </div>
                </div>
            `;
        });
        content += '</div>';

        createModal('编辑侧边栏图例', content, function (modal) {
            legendItems.forEach(function (item, index) {
                var newName = modal.querySelector(`.legend-name-${index}`)?.value;
                var newColor = modal.querySelector(`.legend-color-${index}`)?.value;
                if (newName && item.querySelector('span')) {
                    item.querySelector('span').innerText = newName;
                }
                if (newColor && item.querySelector('.legend-color')) {
                    item.querySelector('.legend-color').style.background = newColor;
                    item.querySelector('.legend-color').style.boxShadow = `0 0 4px ${newColor}`;
                }
            });
            showMessage('图例已更新', false);
        });
    }

    // ========== 8. 编辑三大倡议 ==========
    function editInitiative() {
        var initiativeCards = document.querySelectorAll('.initiative-card');
        var content = '<div style="max-height:400px; overflow-y:auto;">';

        initiativeCards.forEach(function (card, index) {
            var name = card.querySelector('.initiative-name')?.innerText || '';
            var desc = card.querySelector('.initiative-desc')?.innerText || '';
            content += `
                <div class="editor-card-item">
                    <div class="editor-card-header">📜 ${name}</div>
                    <div class="editor-field"><label>名称</label><input type="text" class="editor-input initiative-name-${index}" value="${escapeHtml(name)}"></div>
                    <div class="editor-field"><label>描述</label><input type="text" class="editor-input initiative-desc-${index}" value="${escapeHtml(desc)}"></div>
                </div>
                <hr style="border-color:rgba(0,255,255,0.1); margin:15px 0;">
            `;
        });
        content += '</div>';

        createModal('编辑三大倡议', content, function (modal) {
            initiativeCards.forEach(function (card, index) {
                var newName = modal.querySelector(`.initiative-name-${index}`)?.value;
                var newDesc = modal.querySelector(`.initiative-desc-${index}`)?.value;
                if (newName && card.querySelector('.initiative-name')) {
                    card.querySelector('.initiative-name').innerText = newName;
                }
                if (newDesc && card.querySelector('.initiative-desc')) {
                    card.querySelector('.initiative-desc').innerText = newDesc;
                }
            });
            showMessage('三大倡议已更新', false);
        });
    }

    // 辅助函数
    function escapeHtml(str) {
        if (!str) return '';
        return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function rgbToHex(rgb) {
        if (!rgb) return '#0ff';
        var match = rgb.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
        if (match) {
            return '#' + ((1 << 24) + (parseInt(match[1]) << 16) + (parseInt(match[2]) << 8) + parseInt(match[3])).toString(16).slice(1);
        }
        return '#0ff';
    }

    // 添加编辑模态框样式
    function addEditorStyles() {
        if (document.getElementById('editorStyles')) return;
        var style = document.createElement('style');
        style.id = 'editorStyles';
        style.textContent = `
            .editor-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 2000;
                display: none;
                align-items: center;
                justify-content: center;
            }
            .editor-modal-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.7);
                backdrop-filter: blur(8px);
            }
            .editor-modal-container {
                position: relative;
                width: 550px;
                max-width: 90%;
                max-height: 85%;
                background: linear-gradient(145deg, rgba(10, 35, 50, 0.98), rgba(5, 20, 35, 0.98));
                border: 1px solid rgba(0, 255, 255, 0.4);
                border-radius: 20px;
                display: flex;
                flex-direction: column;
                overflow: hidden;
                z-index: 2001;
            }
            .editor-modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 16px 20px;
                border-bottom: 1px solid rgba(0, 255, 255, 0.3);
            }
            .editor-modal-header h3 {
                color: #0ff;
                font-size: 1.1rem;
                margin: 0;
            }
            .editor-modal-close {
                background: rgba(0, 255, 255, 0.1);
                border: 1px solid rgba(0, 255, 255, 0.3);
                border-radius: 50%;
                width: 30px;
                height: 30px;
                cursor: pointer;
                color: #0ff;
                font-size: 16px;
            }
            .editor-modal-body {
                flex: 1;
                padding: 20px;
                overflow-y: auto;
            }
            .editor-modal-footer {
                display: flex;
                justify-content: flex-end;
                gap: 12px;
                padding: 16px 20px;
                border-top: 1px solid rgba(0, 255, 255, 0.2);
            }
            .editor-btn-cancel, .editor-btn-save {
                padding: 8px 20px;
                border-radius: 30px;
                cursor: pointer;
                font-size: 0.8rem;
                transition: all 0.2s;
            }
            .editor-btn-cancel {
                background: transparent;
                border: 1px solid rgba(0, 255, 255, 0.3);
                color: #88aacc;
            }
            .editor-btn-save {
                background: linear-gradient(135deg, #0ff, #3b82f6);
                border: none;
                color: #0a1628;
                font-weight: bold;
            }
            .editor-field {
                margin-bottom: 16px;
            }
            .editor-field label {
                display: block;
                font-size: 0.75rem;
                color: #88aacc;
                margin-bottom: 6px;
            }
            .editor-input, .editor-textarea {
                width: 100%;
                background: rgba(0, 20, 40, 0.7);
                border: 1px solid rgba(0, 255, 255, 0.2);
                border-radius: 8px;
                padding: 8px 12px;
                color: #eef4ff;
                font-size: 0.8rem;
            }
            .editor-textarea {
                resize: vertical;
            }
            .editor-input:focus, .editor-textarea:focus {
                outline: none;
                border-color: #0ff;
            }
            .editor-card-item {
                margin-bottom: 10px;
            }
            .editor-card-header {
                font-size: 0.85rem;
                font-weight: bold;
                color: #0ff;
                margin-bottom: 10px;
            }
            .editor-frame-item {
                margin-bottom: 15px;
                padding: 10px;
                background: rgba(0, 30, 50, 0.3);
                border-radius: 10px;
            }
            .editor-frame-header {
                font-size: 0.85rem;
                font-weight: bold;
                color: #ffd700;
                margin-bottom: 10px;
            }
        `;
        document.head.appendChild(style);
    }

    // 初始化编辑器
    function initEditor() {
        addEditorStyles();

        // 绑定编辑模式按钮点击事件（点击显示/隐藏下拉菜单）
        var adminEditBtn = document.getElementById('adminEditBtn');
        if (adminEditBtn) {
            // 移除可能存在的旧事件
            var newBtn = adminEditBtn.cloneNode(true);
            adminEditBtn.parentNode.replaceChild(newBtn, adminEditBtn);
            adminEditBtn = newBtn;

            adminEditBtn.addEventListener('click', function (e) {
                e.preventDefault();
                e.stopPropagation();
                console.log('编辑按钮被点击');
                this.classList.toggle('active');
            });

            // 点击页面其他地方关闭下拉菜单
            document.addEventListener('click', function (e) {
                if (adminEditBtn && !adminEditBtn.contains(e.target)) {
                    adminEditBtn.classList.remove('active');
                }
            });
        } else {
            console.log('adminEditBtn 不存在');
        }

        // 绑定下拉菜单项
        var dropdownItems = document.querySelectorAll('.dropdown-item');
        console.log('找到下拉菜单项数量:', dropdownItems.length);

        dropdownItems.forEach(function (item) {
            // 移除可能存在的旧事件
            var newItem = item.cloneNode(true);
            item.parentNode.replaceChild(newItem, item);

            newItem.addEventListener('click', function (e) {
                e.preventDefault();
                e.stopPropagation();
                var editType = this.getAttribute('data-edit');
                console.log('点击编辑项:', editType);

                // 关闭下拉菜单
                if (adminEditBtn) adminEditBtn.classList.remove('active');

                switch (editType) {
                    case 'node': editNodeContent(); break;
                    case 'timeline': editTimeline(); break;
                    case 'security': editSecurity(); break;
                    case 'mechanism': editMechanism(); break;
                    case 'regional': editRegional(); break;
                    case 'achievement': editAchievement(); break;
                    case 'legend': editLegend(); break;
                    case 'initiative': editInitiative(); break;
                    default: showMessage('功能开发中...', false);
                }
            });
        });
    }

    // 页面加载后初始化
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initEditor);
    } else {
        initEditor();
    }
})();