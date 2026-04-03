// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 初始化数字雨效果
    initMatrixEffect();
    
    // 平滑滚动
    initSmoothScroll();
    
    // 技能卡片动画
    initSkillCardsAnimation();
    
    // 项目卡片动画
    initProjectCardsAnimation();
    
    // 联系信息悬停效果
    initContactHoverEffects();
});

// 数字雨效果
function initMatrixEffect() {
    const canvas = document.createElement('canvas');
    canvas.id = 'matrix';
    document.body.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    
    // 设置画布大小
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // 字符集
    const characters = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    
    // 初始化雨滴位置
    const drops = [];
    for (let x = 0; x < columns; x++) {
        drops[x] = 1;
    }
    
    // 绘制数字雨
    function draw() {
        // 半透明黑色背景，产生轨迹效果
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#64b5f6';
        ctx.font = fontSize + 'px monospace';
        
        for (let i = 0; i < drops.length; i++) {
            // 随机字符
            const text = characters.charAt(Math.floor(Math.random() * characters.length));
            
            // 绘制字符
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            
            // 重置位置
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            
            // 下移
            drops[i]++;
        }
    }
    
    // 每33毫秒执行一次
    setInterval(draw, 33);
}

// 平滑滚动
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// 技能卡片动画
function initSkillCardsAnimation() {
    const skillCards = document.querySelectorAll('.skill-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    skillCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// 项目卡片动画
function initProjectCardsAnimation() {
    const projectCards = document.querySelectorAll('.project-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    projectCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// 联系信息悬停效果
function initContactHoverEffects() {
    const contactItems = document.querySelectorAll('.contact-item');
    
    contactItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// 滚动时的导航效果
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.hero');
    const speed = scrolled * 0.5;
    
    if (parallax) {
        parallax.style.transform = `translateY(${speed}px)`;
    }
});

// 粒子动画增强
function enhanceParticleAnimation() {
    const particles = document.querySelectorAll('.particle');
    
    particles.forEach(particle => {
        // 随机大小
        const size = Math.random() * 10 + 5;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // 随机颜色
        const colors = ['#64b5f6', '#4fc3f7', '#29b6f6', '#1e88e5'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        particle.style.background = color;
        
        // 随机动画持续时间
        const duration = Math.random() * 4 + 4;
        particle.style.animationDuration = `${duration}s`;
    });
}

// 初始化增强的粒子动画
enhanceParticleAnimation();

// 添加打字效果
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// 为标签行添加打字效果
const taglineElement = document.querySelector('.tagline');
if (taglineElement) {
    const taglineText = taglineElement.textContent;
    typeWriter(taglineElement, taglineText, 150);
}

// 添加鼠标跟随效果
function initMouseFollow() {
    const cursor = document.createElement('div');
    cursor.classList.add('cursor');
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', function(e) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
    
    // 为链接添加交互效果
    const links = document.querySelectorAll('a, .social-link, .contact-item');
    links.forEach(link => {
        link.addEventListener('mouseenter', function() {
            cursor.classList.add('cursor-hover');
        });
        
        link.addEventListener('mouseleave', function() {
            cursor.classList.remove('cursor-hover');
        });
    });
}

// 初始化鼠标跟随效果
initMouseFollow();

// 添加CSS样式
const style = document.createElement('style');
style.textContent = `
    .cursor {
        position: fixed;
        width: 20px;
        height: 20px;
        border: 2px solid #64b5f6;
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        transition: all 0.1s ease;
        mix-blend-mode: difference;
    }
    
    .cursor-hover {
        transform: scale(1.5);
        background: rgba(100, 181, 246, 0.3);
    }
`;
document.head.appendChild(style);