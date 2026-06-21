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

    // 견적 문의 폼 제출
    const quoteForm = document.querySelector('.quote-form');
    if (quoteForm) {
        quoteForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = quoteForm.querySelector('button');
            const originalText = btn.textContent;
            
            btn.disabled = true;
            btn.textContent = '전송 중...';

            setTimeout(() => {
                alert('감사합니다! 견적 문의가 접수되었습니다. 확인 후 2시간 이내에 연락드리겠습니다.');
                quoteForm.reset();
                btn.disabled = false;
                btn.textContent = originalText;
            }, 1000);
        });
    }

    // 스크롤 애니메이션
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.service-card, .why-content, .testimonial-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });

    window.addEventListener('scroll', () => {
        document.querySelectorAll('.visible').forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        });
    });
});
