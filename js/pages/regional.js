// 区域合作平台页面
function renderRegionalPage() {
    var container = document.getElementById('page-regional');
    if (!container) return;
    
    container.innerHTML = `
        <div class="page-header">
            <h1>🌍 区域合作平台</h1>
            <p>覆盖全球各大洲的区域多边合作机制</p>
        </div>
        
        <div class="regional-grid">
            <div class="regional-card asia">
                <div class="region-name">🌏 亚洲</div>
                <div class="region-platforms">
                    <div class="platform">
                        <strong>中国-东盟</strong>
                        <span>战略伙伴关系，互为最大贸易伙伴</span>
                    </div>
                    <div class="platform">
                        <strong>澜湄合作</strong>
                        <span>中、柬、老、缅、泰、越六国</span>
                    </div>
                    <div class="platform">
                        <strong>中国+中亚五国</strong>
                        <span>C5+1合作机制</span>
                    </div>
                    <div class="platform">
                        <strong>中日韩合作</strong>
                        <span>经贸、环保、公共卫生</span>
                    </div>
                </div>
            </div>
            
            <div class="regional-card africa">
                <div class="region-name">🌍 非洲</div>
                <div class="region-platforms">
                    <div class="platform">
                        <strong>中非合作论坛</strong>
                        <span>54个非洲国家参与</span>
                    </div>
                    <div class="platform">
                        <strong>非洲疾控中心</strong>
                        <span>中国援建，提升公共卫生能力</span>
                    </div>
                </div>
            </div>
            
            <div class="regional-card arab">
                <div class="region-name">🕌 阿拉伯</div>
                <div class="region-platforms">
                    <div class="platform">
                        <strong>中阿合作论坛</strong>
                        <span>22个阿拉伯国家</span>
                    </div>
                    <div class="platform">
                        <strong>中阿峰会</strong>
                        <span>2022年首届峰会</span>
                    </div>
                </div>
            </div>
            
            <div class="regional-card latin">
                <div class="region-name">🌎 拉丁美洲</div>
                <div class="region-platforms">
                    <div class="platform">
                        <strong>中拉论坛</strong>
                        <span>33个拉美国家</span>
                    </div>
                    <div class="platform">
                        <strong>一带一路拉美延伸</strong>
                        <span>基础设施建设合作</span>
                    </div>
                </div>
            </div>
            
            <div class="regional-card europe">
                <div class="region-name">🇪🇺 欧洲</div>
                <div class="region-platforms">
                    <div class="platform">
                        <strong>中国-中东欧合作</strong>
                        <span>17+1合作机制</span>
                    </div>
                    <div class="platform">
                        <strong>中欧班列</strong>
                        <span>连接欧洲25国</span>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="map-section">
            <h2>🗺️ 全球合作网络</h2>
            <div class="map-stats">
                <div class="stat-item">
                    <span class="stat-value">150+</span>
                    <span class="stat-name">一带一路参与国</span>
                </div>
                <div class="stat-item">
                    <span class="stat-value">6大</span>
                    <span class="stat-name">洲际合作平台</span>
                </div>
                <div class="stat-item">
                    <span class="stat-value">100+</span>
                    <span class="stat-name">区域合作项目</span>
                </div>
            </div>
        </div>
    `;
}

window.renderRegionalPage = renderRegionalPage;