// 三安全知识库页面
function renderSecurityPage() {
    var container = document.getElementById('page-security');
    if (!container) {
        console.error('page-security 容器不存在');
        return;
    }
    
    container.innerHTML = `
        <div class="page-header">
            <h1>🛡️ 三安全知识库</h1>
            <p>发展安全 · 综合安全 · 合作安全</p>
        </div>
        
        <div class="security-container">
            <div class="security-grid">
                <div class="security-card gdi-card">
                    <div class="card-icon">📈</div>
                    <div class="card-title">发展安全</div>
                    <div class="card-subtitle">全球发展倡议 · 夯实安全根基</div>
                    <div class="card-desc">发展是解决一切问题的总钥匙。通过减贫、粮食安全、绿色发展、基础设施互联互通，消除不安全的根源。</div>
                    <div class="card-stats">
                        <div class="stat"><span class="num">100+</span><span class="label">国家支持</span></div>
                        <div class="stat"><span class="num">200+</span><span class="label">合作项目</span></div>
                    </div>
                    <div class="card-topics">
                        <span>减贫脱困</span>
                        <span>粮食安全</span>
                        <span>绿色能源</span>
                        <span>数字基建</span>
                    </div>
                </div>
                
                <div class="security-card gsi-card">
                    <div class="card-icon">🛡️</div>
                    <div class="card-title">综合安全</div>
                    <div class="card-subtitle">全球安全倡议 · 构建安全屏障</div>
                    <div class="card-desc">秉持共同、综合、合作、可持续的安全观，统筹传统与非传统安全，化解地缘冲突、反恐、网络安全等全球性风险。</div>
                    <div class="card-stats">
                        <div class="stat"><span class="num">80+</span><span class="label">国家支持</span></div>
                        <div class="stat"><span class="num">5万+</span><span class="label">维和人员</span></div>
                    </div>
                    <div class="card-topics">
                        <span>劝和促谈</span>
                        <span>反恐合作</span>
                        <span>网络安全</span>
                        <span>人道救援</span>
                    </div>
                </div>
                
                <div class="security-card gci-card">
                    <div class="card-icon">🎭</div>
                    <div class="card-title">合作安全</div>
                    <div class="card-subtitle">全球文明倡议 · 凝聚安全共识</div>
                    <div class="card-desc">以文明交流超越文明隔阂，通过人文交流、教育合作、文化遗产保护，从思想层面消除安全威胁。</div>
                    <div class="card-stats">
                        <div class="stat"><span class="num">100+</span><span class="label">国家支持</span></div>
                        <div class="stat"><span class="num">30+</span><span class="label">鲁班工坊</span></div>
                    </div>
                    <div class="card-topics">
                        <span>文明对话</span>
                        <span>人文交流</span>
                        <span>职业教育</span>
                        <span>遗产保护</span>
                    </div>
                </div>
            </div>
            
            <div class="security-section">
                <h2>🔐 安全合作案例</h2>
                <div class="case-list">
                    <div class="case-item">
                        <div class="case-icon">🤝</div>
                        <div class="case-info">
                            <div class="case-name">沙特伊朗复交</div>
                            <div class="case-desc">2023年3月，中国推动沙特与伊朗在北京对话，两国恢复外交关系，带动中东"和解潮"。</div>
                        </div>
                    </div>
                    <div class="case-item">
                        <div class="case-icon">🇺🇳</div>
                        <div class="case-info">
                            <div class="case-name">联合国维和行动</div>
                            <div class="case-desc">中国是安理会常任理事国中第一大维和出兵国，累计派出维和人员超5万人次。</div>
                        </div>
                    </div>
                    <div class="case-item">
                        <div class="case-icon">🌾</div>
                        <div class="case-info">
                            <div class="case-name">全球粮食安全合作</div>
                            <div class="case-desc">菌草技术已推广至100多个国家，杂交水稻海外种植面积超800万公顷。</div>
                        </div>
                    </div>
                    <div class="case-item">
                        <div class="case-icon">💻</div>
                        <div class="case-info">
                            <div class="case-name">全球数据安全倡议</div>
                            <div class="case-desc">倡导构建和平、安全、开放、合作的网络空间，反对网络攻击和网络犯罪。</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    console.log('三安全知识库页面已渲染');
}

// 确保函数挂载到全局
window.renderSecurityPage = renderSecurityPage;