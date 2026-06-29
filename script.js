document.addEventListener('DOMContentLoaded', () => {
    const cardPage = document.getElementById('cardPage');
    const resumePage = document.getElementById('resumePage');
    const toResumeBtn = document.getElementById('toResumeBtn');
    const toCardBtn = document.getElementById('toCardBtn');

    // 페이지 전환 함수
    function switchPage(fromPage, toPage) {
        fromPage.classList.add('exit');
        fromPage.classList.remove('active');

        setTimeout(() => {
            fromPage.classList.remove('exit');
            toPage.classList.add('active');

            // 이력서 페이지로 전환 시 스킬바 애니메이션 실행
            if (toPage === resumePage) {
                animateSkillBars();
            }
        }, 350);
    }

    // [이력서 보기] 버튼 클릭
    toResumeBtn.addEventListener('click', () => {
        switchPage(cardPage, resumePage);
    });

    // [명함으로 돌아가기] 버튼 클릭
    toCardBtn.addEventListener('click', () => {
        switchPage(resumePage, cardPage);
    });

    // 스킬바 게이지 애니메이션
    function animateSkillBars() {
        const fills = document.querySelectorAll('.skill-bar__fill');
        fills.forEach((fill, index) => {
            const targetWidth = fill.getAttribute('data-width');
            // 초기화 후 딜레이를 주어 순서대로 채워지는 효과
            fill.style.width = '0%';
            setTimeout(() => {
                fill.style.width = targetWidth + '%';
            }, 100 + index * 120);
        });
    }

    // 파티클 생성
    function createParticles() {
        const container = document.getElementById('particles');
        if (!container) return;

        const count = 20;
        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.width = (Math.random() * 3 + 2) + 'px';
            particle.style.height = particle.style.width;
            particle.style.animationDuration = (Math.random() * 4 + 4) + 's';
            particle.style.animationDelay = (Math.random() * 6) + 's';
            container.appendChild(particle);
        }
    }

    // 아바타 마우스/터치 틸트 효과
    function setupAvatarTilt() {
        const avatar = document.querySelector('.avatar');
        if (!avatar) return;

        avatar.addEventListener('mousemove', (e) => {
            const rect = avatar.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            avatar.style.transform = `perspective(200px) rotateY(${x * 15}deg) rotateX(${-y * 15}deg)`;
        });

        avatar.addEventListener('mouseleave', () => {
            avatar.style.transform = 'perspective(200px) rotateY(0) rotateX(0)';
            avatar.style.transition = 'transform 0.4s ease';
        });

        avatar.addEventListener('mouseenter', () => {
            avatar.style.transition = 'none';
        });
    }

    // 초기화
    createParticles();
    setupAvatarTilt();
});
