document.addEventListener('DOMContentLoaded', () => {
    // 모바일 메뉴 토글
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // 메뉴 탭 전환
    const tabBtns = document.querySelectorAll('.tab-btn');
    const menuGrids = document.querySelectorAll('.menu-grid');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-tab');

            tabBtns.forEach(b => b.classList.remove('active'));
            menuGrids.forEach(g => g.classList.remove('active'));

            btn.classList.add('active');
            document.getElementById(target).classList.add('active');
        });
    });

    // 계좌번호 복사 기능
    const accountNumber = document.querySelector('.account-number span');
    if (accountNumber) {
        accountNumber.addEventListener('click', () => {
            const text = accountNumber.textContent.replace(/-/g, '');
            navigator.clipboard.writeText(text).then(() => {
                alert('계좌번호가 복사되었습니다: ' + text);
            });
        });
    }

    // 예약 폼 제출 (템플릿 데모용)
    const reservationForm = document.querySelector('.reservation-form');
    if (reservationForm) {
        reservationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('예약 신청이 완료되었습니다. 입금 확인 후 확정 안내 문자를 보내드립니다. 감사합니다!');
            reservationForm.reset();
        });
    }
});
