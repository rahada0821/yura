// 페이지가 로드되면, 각 타일들이 아래에서 위로 순차적으로 부드럽게 나타나도록 하는 코드입니다.

document.addEventListener('DOMContentLoaded', () => {
    const tiles = document.querySelectorAll('.tile');

    // IntersectionObserver: 타일이 화면 안에 들어오면 자동으로 나타나도록 감지합니다.
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // 한번 나타난 후에는 더 이상 감지하지 않습니다.
            }
        });
    }, {
        threshold: 0.1, // 타일이 10%만 화면에 보여도 나타나기 시작합니다.
        rootMargin: '0px 0px -30px 0px'
    });

    // 각 타일에 시간차(딜레이)를 주어 하나씩 차례로 나타나게 합니다.
    tiles.forEach((tile, index) => {
        tile.style.transitionDelay = `${index * 0.08}s`;
        observer.observe(tile);
    });
});
