// 侧边栏导航激活状态管理
document.addEventListener('DOMContentLoaded', function() {
    const sidebarLinks = document.querySelectorAll('.sidebar-menu a');
    const sections = document.querySelectorAll('.section');
    
    // 点击侧边栏链接时更新激活状态
    sidebarLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // 移除所有激活状态
            sidebarLinks.forEach(l => l.classList.remove('active'));
            
            // 添加当前链接的激活状态
            this.classList.add('active');
            
            // 获取目标section的id
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                // 平滑滚动到目标区域
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // 滚动时自动更新侧边栏激活状态
    window.addEventListener('scroll', function() {
        let currentSection = null;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop - 150) {
                currentSection = section;
            }
        });
        
        if (currentSection) {
            const id = currentSection.getAttribute('id');
            sidebarLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
    
    // 代码块复制功能
    const codeBlocks = document.querySelectorAll('pre');
    codeBlocks.forEach(codeBlock => {
        // 创建复制按钮
        const copyButton = document.createElement('button');
        copyButton.className = 'copy-button';
        copyButton.textContent = '📋 复制';
        copyButton.style.cssText = `
            position: relative;
            float: right;
            margin-bottom: 10px;
            padding: 5px 10px;
            background-color: #667eea;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-size: 0.9rem;
            transition: background-color 0.3s;
        `;
        
        copyButton.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#764ba2';
        });
        
        copyButton.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '#667eea';
        });
        
        copyButton.addEventListener('click', function() {
            const code = codeBlock.querySelector('code');
            if (code) {
                navigator.clipboard.writeText(code.textContent).then(() => {
                    const originalText = copyButton.textContent;
                    copyButton.textContent = '✓ 已复制';
                    setTimeout(() => {
                        copyButton.textContent = originalText;
                    }, 2000);
                }).catch(err => {
                    console.error('复制失败:', err);
                    copyButton.textContent = '✗ 失败';
                    setTimeout(() => {
                        copyButton.textContent = '📋 复制';
                    }, 2000);
                });
            }
        });
        
        // 将复制按钮插入到pre元素中
        const firstChild = codeBlock.firstChild;
        if (firstChild) {
            codeBlock.insertBefore(copyButton, firstChild);
        } else {
            codeBlock.appendChild(copyButton);
        }
    });
    
    // 顶部导航链接点击事件
    const navLinks = document.querySelectorAll('.top-nav .nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
});

// 页面加载完成后的提示
window.addEventListener('load', function() {
    console.log('PyTorch 教程页面已加载完成！');
    console.log('功能包括：');
    console.log('- 侧边栏导航');
    console.log('- 平滑滚动');
    console.log('- 代码高亮');
    console.log('- 代码复制功能');
    console.log('- 响应式设计');
});
