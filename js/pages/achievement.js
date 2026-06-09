// 全球治理成果页面
function renderAchievementPage() {
    var container = document.getElementById('page-achievement');
    if (!container) return;
    
    container.innerHTML = `
        <div class="page-header">
            <h1>🏆 全球治理成果</h1>
            <p>从中国主张到世界行动 · 理念转化的丰硕成果</p>
        </div>
        
        <div class="achievement-stats">
            <div class="stat-block">
                <div class="stat-number">193</div>
                <div class="stat-label">联合国成员国<br>支持人类命运共同体</div>
            </div>
            <div class="stat-block">
                <div class="stat-number">100+</div>
                <div class="stat-label">国家支持<br>全球发展倡议</div>
            </div>
            <div class="stat-block">
                <div class="stat-number">80+</div>
                <div class="stat-label">国家支持<br>全球安全倡议</div>
            </div>
            <div class="stat-block">
                <div class="stat-number">150+</div>
                <div class="stat-label">国家参与<br>一带一路</div>
            </div>
        </div>
        
        <div class="achievement-grid">
            <div class="achievement-card">
                <div class="card-icon">📜</div>
                <div class="card-title">理念写入国际文件</div>
                <div class="card-list">
                    <li>联合国安理会决议</li>
                    <li>联合国人权理事会决议</li>
                    <li>金砖国家宣言</li>
                    <li>上海合作组织宣言</li>
                </div>
            </div>
            
            <div class="achievement-card">
                <div class="card-icon">🤝</div>
                <div class="card-title">双边命运共同体</div>
                <div class="card-list">
                    <li>巴基斯坦 · 全天候战略伙伴</li>
                    <li>老挝 · 社会主义友好伙伴</li>
                    <li>柬埔寨 · 铁杆朋友</li>
                    <li>印度尼西亚 · 命运共同体</li>
                    <li>哈萨克斯坦 · 永久全面战略伙伴</li>
                </div>
            </div>
            
            <div class="achievement-card">
                <div class="card-icon">🏗️</div>
                <div class="card-title">旗舰项目成果</div>
                <div class="card-list">
                    <li>中老铁路 · 通车运营</li>
                    <li>雅万高铁 · 全线开通</li>
                    <li>比雷埃夫斯港 · 地中海第一大港</li>
                    <li>中欧班列 · 超7万列</li>
                </div>
            </div>
            
            <div class="achievement-card">
                <div class="card-icon">🌐</div>
                <div class="card-title">全球治理改革</div>
                <div class="card-list">
                    <li>IMF份额改革 · 提升发展中国家话语权</li>
                    <li>世界银行增资 · 支持发展中国家</li>
                    <li>WTO改革 · 推动多边贸易规则完善</li>
                </div>
            </div>
        </div>
        
        <div class="quote-section">
            <div class="quote-text">
                "人类命运共同体理念已经从中国主张成为世界行动，为全球治理提供了全新范式。"
            </div>
            <div class="quote-author">—— 联合国秘书长 古特雷斯</div>
        </div>
    `;
}

window.renderAchievementPage = renderAchievementPage;