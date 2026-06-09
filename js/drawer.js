// 右侧抽屉逻辑
var drawer = document.getElementById('drawer');
var drawerContent = document.getElementById('drawerContent');
var closeBtn = document.getElementById('closeDrawerBtn');

function openDrawer() {
    drawer.classList.add('open');
}

function closeDrawer() {
    drawer.classList.remove('close');
    drawer.classList.remove('open');
}

if (closeBtn) {
    closeBtn.addEventListener('click', closeDrawer);
}

// 生成时间线HTML
function generateTimelineHTML(time) {
    if (!time || time === '暂无时间信息') return '';
    return '<div class="detail-tag">📅 ' + time + '</div>';
}

// 生成参与方HTML
function generatePartnersHTML(partners) {
    if (!partners || partners === '暂无参与方信息') return '';
    var partnerList = partners.split('、');
    var tags = '';
    for (var i = 0; i < partnerList.length; i++) {
        tags += '<span class="partner-tag">' + partnerList[i].trim() + '</span>';
    }
    return '<div class="detail-section"><div class="section-title">🤝 参与方</div><div class="partner-tags">' + tags + '</div></div>';
}

// 显示模态框（弹窗）
function showModal(title, content) {
    // 检查是否已存在模态框
    var existingModal = document.getElementById('detailModal');
    if (existingModal) {
        existingModal.remove();
    }
    
    // 创建模态框
    var modal = document.createElement('div');
    modal.id = 'detailModal';
    modal.className = 'detail-modal';
    
    modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-container">
            <div class="modal-header">
                <h3>${title}</h3>
                <button class="modal-close-btn">✕</button>
            </div>
            <div class="modal-body">
                ${content}
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // 绑定关闭事件
    var closeBtnModal = modal.querySelector('.modal-close-btn');
    var overlay = modal.querySelector('.modal-overlay');
    
    closeBtnModal.addEventListener('click', function() {
        modal.remove();
    });
    
    overlay.addEventListener('click', function() {
        modal.remove();
    });
    
    // 按ESC键关闭
    document.addEventListener('keydown', function escHandler(e) {
        if (e.key === 'Escape') {
            if (document.getElementById('detailModal')) {
                document.getElementById('detailModal').remove();
            }
            document.removeEventListener('keydown', escHandler);
        }
    });
    
    modal.style.display = 'flex';
}

// 生成带查看详情按钮的详情区块
function generateDetailSection(title, icon, content, sectionKey) {
    if (!content || content === '暂无详细信息') return '';
    
    // 截取预览内容（前100字）
    var previewContent = content.length > 100 ? content.substring(0, 100) + '...' : content;
    
    var html = '<div class="detail-section" data-section="' + sectionKey + '">';
    html += '<div class="section-header">';
    html += '<div class="section-title">' + icon + ' ' + title + '</div>';
    html += '<button class="detail-view-btn" data-section="' + sectionKey + '" data-title="' + title + '" data-content="' + escapeHtml(content) + '">查看详情</button>';
    html += '</div>';
    html += '<div class="section-content preview">' + previewContent + '</div>';
    html += '</div>';
    
    return html;
}

// 辅助函数：转义HTML特殊字符
function escapeHtml(text) {
    if (!text) return '';
    return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// 生成详情页HTML
function generateDetailHTML(nodeName, time, partners) {
    var content = getDetailContent(nodeName);
    var timelineHtml = generateTimelineHTML(time);
    var partnersHtml = generatePartnersHTML(partners);
    
    var html = '<div class="detail-scroll-container">';
    html += '<div class="detail-header">';
    html += '<div class="detail-title">' + nodeName + '</div>';
    html += timelineHtml;
    html += '</div>';
    html += partnersHtml;
    
    // 使用带查看详情按钮的区块
    html += generateDetailSection('核心内涵', '📖', content.core, 'core');
    html += generateDetailSection('覆盖方面', '🌐', content.coverage, 'coverage');
    html += generateDetailSection('作用与影响', '⚡', content.effect, 'effect');
    
    html += '<div class="detail-footer">';
    html += '<span class="footer-badge">✨ 属于人类命运共同体框架</span>';
    html += '</div>';
    html += '</div>';
    
    return html;
}

// 获取节点详细数据（从treeData中查找）
function findNodeDetail(nodeName) {
    function search(node) {
        if (node.name === nodeName) {
            return node;
        }
        if (node.children) {
            for (var i = 0; i < node.children.length; i++) {
                var found = search(node.children[i]);
                if (found) return found;
            }
        }
        return null;
    }
    return search(treeData);
}

// 获取详情页结构化内容
function getDetailContent(nodeName) {
    var node = findNodeDetail(nodeName);
    if (!node) {
        return {
            core: '暂无详细信息',
            coverage: '暂无详细信息',
            effect: '暂无详细信息'
        };
    }
    
    if (node.detail && typeof node.detail === 'object') {
        return {
            core: node.detail.core || '暂无核心内涵信息',
            coverage: node.detail.coverage || '暂无覆盖方面信息',
            effect: node.detail.effect || '暂无作用与影响信息'
        };
    }
    
    var fullDetail = node.detail || node.desc || '';
    return {
        core: fullDetail || '暂无核心内涵信息',
        coverage: '暂无覆盖方面信息',
        effect: '暂无作用与影响信息'
    };
}

function updateDrawerContent(nodeName, desc, time, partners) {
    var html = generateDetailHTML(nodeName, time, partners);
    drawerContent.innerHTML = html;
    openDrawer();
    
    // 绑定查看详情按钮事件
    setTimeout(function() {
        var viewBtns = document.querySelectorAll('.detail-view-btn');
        viewBtns.forEach(function(btn) {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                var title = this.getAttribute('data-title');
                var content = this.getAttribute('data-content');
                // 解码HTML实体
                var textarea = document.createElement('textarea');
                textarea.innerHTML = content;
                var decodedContent = textarea.value;
                showModal(title + ' - 详细解读', decodedContent);
            });
        });
    }, 50);
}