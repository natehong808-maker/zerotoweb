document.addEventListener('DOMContentLoaded', () => {
    // 모바일 메뉴
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // 계좌번호 복사
    const accountSpan = document.querySelector('.account span');
    if (accountSpan) {
        accountSpan.addEventListener('click', () => {
            const text = accountSpan.textContent.replace(/-/g, '');
            navigator.clipboard.writeText(text).then(() => {
                alert('계좌번호가 복사되었습니다: ' + text);
            });
        });
    }

    // 문의 폼
    const inquiryForm = document.querySelector('.inquiry-form');
    if (inquiryForm) {
        inquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = inquiryForm.querySelector('button');
            btn.textContent = '전송 중...';
            btn.disabled = true;

            setTimeout(() => {
                alert('문의가 정상적으로 접수되었습니다. 담당자가 확인 후 연락드리겠습니다.');
                inquiryForm.reset();
                btn.textContent = '문의 보내기';
                btn.disabled = false;
            }, 1000);
        });
    }

    // 히어로 이미지 패럴랙스
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroImg = document.querySelector('.hero-image img');
        if (heroImg) {
            heroImg.style.transform = `translateY(${scrolled * 0.2}px)`;
        }
    });

    // 스크롤 노출 애니메이션
    const reveal = () => {
        const reveals = document.querySelectorAll('.gallery-item, .about-text, .product-card');
        for (let i = 0; i < reveals.length; i++) {
            const windowHeight = window.innerHeight;
            const elementTop = reveals[i].getBoundingClientRect().top;
            const elementVisible = 100;
            if (elementTop < windowHeight - elementVisible) {
                reveals[i].style.opacity = '1';
                reveals[i].style.transform = 'translateY(0)';
            }
        }
    };

    document.querySelectorAll('.gallery-item, .about-text, .product-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
    });

    window.addEventListener('scroll', reveal);
    reveal();
});
