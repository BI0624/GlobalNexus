// 发展历程页面 - 胶卷轮播版（全屏饱满设计）
function renderTimelinePage() {
    var container = document.getElementById('page-timeline');
    if (!container) return;
    
    container.innerHTML = `
        <div class="timeline-fullscreen">
            <!-- 左上角标题区 -->
            <div class="timeline-header-area">
                <div class="title-badge">HISTORY</div>
                <h1 class="main-title">发展历程</h1>
                <p class="sub-title">人类命运共同体 · 从中国倡议到全球共识</p>
                <div class="title-line"></div>
            </div>
            
            <!-- 右上角统计数据 -->
            <div class="timeline-stats-area">
                <div class="stat-card">
                    <div class="stat-value">2013</div>
                    <div class="stat-label">倡议起点</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value">9</div>
                    <div class="stat-label">重大里程碑</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value">193</div>
                    <div class="stat-label">国家认同</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value">152</div>
                    <div class="stat-label">一带一路参与国</div>
                </div>
            </div>
            
            <!-- 胶卷时间轴（中心） -->
            <div class="film-strip-container">
                <button class="film-nav prev" id="filmPrevBtn">‹</button>
                <div class="film-strip-wrapper">
                    <div class="film-strip" id="filmStrip">
                        <!-- 2013 -->
                        <div class="film-frame" data-year="2013">
                            <div class="frame-top">
                                <span class="frame-year">2013</span>
                                <span class="frame-icon">🚄</span>
                            </div>
                            <div class="frame-title">一带一路倡议</div>
                            <div class="frame-desc">共建"丝绸之路经济带"和"21世纪海上丝绸之路"</div>
                            <div class="frame-data">
                                <div class="data-item"><span>152</span> 国参与</div>
                                <div class="data-item"><span>32</span> 国际组织</div>
                            </div>
                            <div class="frame-status">全球最大国际合作平台</div>
                        </div>
                        <!-- 2015 -->
                        <div class="film-frame" data-year="2015">
                            <div class="frame-top">
                                <span class="frame-year">2015</span>
                                <span class="frame-icon">🏦</span>
                            </div>
                            <div class="frame-title">亚投行成立</div>
                            <div class="frame-desc">首个由中国倡议设立的多边金融机构</div>
                            <div class="frame-data">
                                <div class="data-item"><span>109</span> 成员</div>
                                <div class="data-item"><span>$400亿</span> 投资</div>
                            </div>
                            <div class="frame-status">完善全球金融治理</div>
                        </div>
                        <!-- 2017 -->
                        <div class="film-frame" data-year="2017">
                            <div class="frame-top">
                                <span class="frame-year">2017</span>
                                <span class="frame-icon">🇺🇳</span>
                            </div>
                            <div class="frame-title">写入联合国决议</div>
                            <div class="frame-desc">人类命运共同体成为国际共识</div>
                            <div class="frame-data">
                                <div class="data-item"><span>193</span> 国认同</div>
                                <div class="data-item"><span>多次</span> 写入决议</div>
                            </div>
                            <div class="frame-status">从中国主张走向世界行动</div>
                        </div>
                        <!-- 2019 -->
                        <div class="film-frame" data-year="2019">
                            <div class="frame-top">
                                <span class="frame-year">2019</span>
                                <span class="frame-icon">🎭</span>
                            </div>
                            <div class="frame-title">亚洲文明对话大会</div>
                            <div class="frame-desc">促进文明互鉴，深化人文交流</div>
                            <div class="frame-data">
                                <div class="data-item"><span>47</span> 国参与</div>
                                <div class="data-item"><span>5</span> 大洲嘉宾</div>
                            </div>
                            <div class="frame-status">发布北京共识</div>
                        </div>
                        <!-- 2021 -->
                        <div class="film-frame" data-year="2021">
                            <div class="frame-top">
                                <span class="frame-year">2021</span>
                                <span class="frame-icon">📈</span>
                            </div>
                            <div class="frame-title">全球发展倡议</div>
                            <div class="frame-desc">将发展置于全球宏观政策框架核心</div>
                            <div class="frame-data">
                                <div class="data-item"><span>100+</span> 国支持</div>
                                <div class="data-item"><span>200+</span> 项目</div>
                            </div>
                            <div class="frame-status">对接2030可持续发展议程</div>
                        </div>
                        <!-- 2022 -->
                        <div class="film-frame" data-year="2022">
                            <div class="frame-top">
                                <span class="frame-year">2022</span>
                                <span class="frame-icon">🛡️</span>
                            </div>
                            <div class="frame-title">全球安全倡议</div>
                            <div class="frame-desc">共同、综合、合作、可持续的安全观</div>
                            <div class="frame-data">
                                <div class="data-item"><span>80+</span> 国支持</div>
                                <div class="data-item"><span>沙伊复交</span> 成功</div>
                            </div>
                            <div class="frame-status">构建全球安全治理体系</div>
                        </div>
                        <!-- 2023 高亮 -->
                        <div class="film-frame highlight" data-year="2023">
                            <div class="frame-top">
                                <span class="frame-year">2023</span>
                                <span class="frame-icon">🤝</span>
                            </div>
                            <div class="frame-title">全球文明倡议 / 沙伊复交</div>
                            <div class="frame-desc">文明互鉴 + 中东历史性和解</div>
                            <div class="frame-data">
                                <div class="data-item"><span>100+</span> 国支持GCI</div>
                                <div class="data-item"><span>30</span> 国鲁班工坊</div>
                            </div>
                            <div class="frame-status">⭐ 三大倡议体系完整形成</div>
                        </div>
                        <!-- 2024 -->
                        <div class="film-frame" data-year="2024">
                            <div class="frame-top">
                                <span class="frame-year">2024</span>
                                <span class="frame-icon">💎</span>
                            </div>
                            <div class="frame-title">金砖历史性扩员</div>
                            <div class="frame-desc">从5国扩至11国</div>
                            <div class="frame-data">
                                <div class="data-item"><span>11</span> 成员国</div>
                                <div class="data-item"><span>50%</span> 全球人口</div>
                            </div>
                            <div class="frame-status">南南合作影响力提升</div>
                        </div>
                        <!-- 2025 未来 -->
                        <div class="film-frame future" data-year="2025">
                            <div class="frame-top">
                                <span class="frame-year">2025+</span>
                                <span class="frame-icon">🌐</span>
                            </div>
                            <div class="frame-title">全球治理新格局</div>
                            <div class="frame-desc">从理念走向行动</div>
                            <div class="frame-data">
                                <div class="data-item">三大倡议落地</div>
                                <div class="data-item">体系加速变革</div>
                            </div>
                            <div class="frame-status">构建更加公正合理的全球治理体系</div>
                        </div>
                    </div>
                </div>
                <button class="film-nav next" id="filmNextBtn">›</button>
            </div>
            
            <!-- 底部信息栏 -->
            <div class="timeline-footer-area">
                <div class="footer-quote">
                    <span class="quote-mark">"</span>人类命运共同体理念已经从中国主张成为世界行动<span class="quote-mark">"</span>
                </div>
                <div class="footer-author">—— 联合国秘书长 古特雷斯</div>
            </div>
            
            <!-- 左下角时间轴说明 -->
            <div class="timeline-legend">
                <div class="legend-dot past"></div>
                <span>已完成</span>
                <div class="legend-dot highlight"></div>
                <span>里程碑</span>
                <div class="legend-dot future"></div>
                <span>展望</span>
            </div>
            
            <!-- 右下角提示 -->
            <div class="timeline-hint">
                <span>← →</span> 拖拽或滚轮浏览
            </div>
        </div>
    `;
    
    setTimeout(function() { initFilmCarousel(); }, 50);
}

function initFilmCarousel() {
    var strip = document.getElementById('filmStrip');
    var prevBtn = document.getElementById('filmPrevBtn');
    var nextBtn = document.getElementById('filmNextBtn');
    var wrapper = document.querySelector('.film-strip-wrapper');
    
    if (!strip) return;
    
    var frames = document.querySelectorAll('.film-frame');
    var frameCount = frames.length;
    var currentIndex = 3;
    var frameWidth = 320;
    var gap = 25;
    var totalWidth = frameCount * (frameWidth + gap) - gap;
    var containerWidth = wrapper ? wrapper.clientWidth : 800;
    var maxScroll = Math.max(0, totalWidth - containerWidth);
    
    function goToSlide(index) {
        if (index < 0) index = 0;
        if (index >= frameCount) index = frameCount - 1;
        currentIndex = index;
        var scrollPosition = currentIndex * (frameWidth + gap);
        scrollPosition = Math.min(scrollPosition, maxScroll);
        scrollPosition = Math.max(scrollPosition, 0);
        strip.style.transform = 'translateX(-' + scrollPosition + 'px)';
        
        frames.forEach(function(frame, i) {
            if (i === currentIndex) frame.classList.add('active');
            else frame.classList.remove('active');
        });
    }
    
    function nextSlide() { if (currentIndex < frameCount - 1) goToSlide(currentIndex + 1); }
    function prevSlide() { if (currentIndex > 0) goToSlide(currentIndex - 1); }
    
    if (prevBtn) {
        prevBtn.onclick = function(e) { e.preventDefault(); prevSlide(); };
    }
    if (nextBtn) {
        nextBtn.onclick = function(e) { e.preventDefault(); nextSlide(); };
    }
    
    if (wrapper) {
        wrapper.onwheel = function(e) {
            e.preventDefault();
            if (e.deltaY > 0) nextSlide();
            else if (e.deltaY < 0) prevSlide();
        };
    }
    
    goToSlide(3);
}

window.renderTimelinePage = renderTimelinePage;