// 多边合作机制页面
function renderMechanismPage() {
    var container = document.getElementById('page-mechanism');
    if (!container) return;
    
    container.innerHTML = `
        <div class="page-header">
            <h1>🤝 多边合作机制</h1>
            <p>覆盖全球的多边合作平台与机制</p>
        </div>
        
        <div class="mechanism-grid">
            <div class="mechanism-card">
                <div class="card-icon">🏛️</div>
                <div class="card-title">联合国体系</div>
                <div class="card-members">193个成员国</div>
                <div class="card-desc">坚定维护以联合国为核心的国际体系，参与全球规则制定、维和行动、发展援助。</div>
                <div class="card-features">
                    <span>安理会</span>
                    <span>联大</span>
                    <span>世卫组织</span>
                    <span>粮农组织</span>
                </div>
            </div>
            
            <div class="mechanism-card">
                <div class="card-icon">💰</div>
                <div class="card-title">多边金融机构</div>
                <div class="card-members">覆盖全球各大洲</div>
                <div class="card-desc">亚投行、新开发银行、丝路基金，为全球发展提供资金支持。</div>
                <div class="card-features">
                    <span>AIIB</span>
                    <span>NDB</span>
                    <span>丝路基金</span>
                </div>
            </div>
            
            <div class="mechanism-card">
                <div class="card-icon">🌐</div>
                <div class="card-title">G20 / WTO</div>
                <div class="card-members">全球主要经济体</div>
                <div class="card-desc">推动全球经济治理改革，完善多边贸易体系。</div>
                <div class="card-features">
                    <span>G20峰会</span>
                    <span>WTO改革</span>
                    <span>贸易便利化</span>
                </div>
            </div>
            
            <div class="mechanism-card">
                <div class="card-icon">💎</div>
                <div class="card-title">金砖国家</div>
                <div class="card-members">11个成员国</div>
                <div class="card-desc">新兴市场和发展中国家重要合作平台，推动全球经济治理改革。</div>
                <div class="card-features">
                    <span>金砖峰会</span>
                    <span>新开发银行</span>
                    <span>扩员</span>
                </div>
            </div>
            
            <div class="mechanism-card">
                <div class="card-icon">🤝</div>
                <div class="card-title">上合组织</div>
                <div class="card-members">10个成员国</div>
                <div class="card-desc">永久性政府间国际组织，推动政治互信、安全合作、经济融合。</div>
                <div class="card-features">
                    <span>反恐合作</span>
                    <span>经贸往来</span>
                    <span>人文交流</span>
                </div>
            </div>
            
            <div class="mechanism-card">
                <div class="card-icon">🌍</div>
                <div class="card-title">RCEP</div>
                <div class="card-members">15个成员国</div>
                <div class="card-desc">全球最大自贸协定，覆盖全球30%人口、30%GDP、30%贸易额。</div>
                <div class="card-features">
                    <span>零关税</span>
                    <span>原产地累积</span>
                    <span>服务贸易</span>
                </div>
            </div>
        </div>
        
        <div class="insight-section">
            <h2>📊 机制影响力</h2>
            <div class="insight-charts">
                <div class="insight-card">
                    <div class="insight-number">150+</div>
                    <div class="insight-label">一带一路参与国</div>
                </div>
                <div class="insight-card">
                    <div class="insight-number">109</div>
                    <div class="insight-label">亚投行成员</div>
                </div>
                <div class="insight-card">
                    <div class="insight-number">30%</div>
                    <div class="insight-label">RCEP占全球GDP</div>
                </div>
                <div class="insight-card">
                    <div class="insight-number">5万+</div>
                    <div class="insight-label">维和人员派出</div>
                </div>
            </div>
        </div>
    `;
}

window.renderMechanismPage = renderMechanismPage;