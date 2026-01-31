/* js/main.js */

// 1. 보안 설정
document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('keydown', e => {
    if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && e.key === 'I') || (e.ctrlKey && e.key === 'U')) {
        e.preventDefault();
    }
});
document.addEventListener('dragstart', e => e.preventDefault());

// 2. 애니메이션
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            entry.target.style.opacity = '1';
        }
    });
}, { threshold: 0.1 });

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.animate-fade-in-up').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
});

// 3. 통합 슬라이더 (이미지 + HTML)
const galleryConfig = [
    // --- Project 1: Enterprise Platform ---
    { 
        key: 'platform_guide', 
        title: 'Enterprise Platform - APP/Skin 개발 가이드', 
        type: 'image',
        content: ['assets/platform_guide_01.jpg', 'assets/platform_guide_02.jpg'] 
    },
    { 
        key: 'platform_process', 
        title: 'Enterprise Platform - 앱 등록 심사 프로세스', 
        type: 'image',
        content: ['assets/platform_process.jpg'] 
    },
    { 
        // ★ HTML 콘텐츠로 변경된 항목 ★
        key: 'platform_hyundai', 
        title: 'SaaS 플랫폼을 이용한 서비스 구축 (현대샵/기아샵)', 
        type: 'html', 
        content: `
            <div class="p-10 text-left space-y-10 max-w-4xl mx-auto">
                <div class="border-b border-gray-700 pb-8">
                    <h3 class="text-3xl font-bold text-white mb-4">🛒 현대자동차/기아 공식 온라인몰 구축</h3>
                    <p class="text-gray-400 text-lg leading-relaxed">
                        보안이 엄격한 대기업(Enterprise) 환경에서 <span class="text-accent font-semibold">SaaS형 쇼핑몰 솔루션(Shopby)</span>을 도입하여, 
                        유연한 커머스 기능과 기존 레거시 시스템(멤버십/포인트)을 성공적으로 결합한 <span class="text-white font-semibold">Hybrid Commerce</span> 구축하였습니다.
                    </p>
                </div>

                <div>
                    <h4 class="text-xl font-bold text-accent mb-6"><i class="fas fa-network-wired mr-2"></i>System Architecture</h4>
                    
                    <div class="flex flex-col md:flex-row gap-6 items-stretch justify-center">
                        <div class="flex-1 bg-gray-800/50 rounded-2xl p-8 border border-gray-700 relative">
                            <div class="absolute -top-3 left-6 bg-blue-600 text-xs px-3 py-1 rounded-full text-white font-bold tracking-wide">LEGACY</div>
                            <h5 class="font-bold text-xl text-white mb-6">Hyundai/Kia Internal</h5>
                            <ul class="space-y-4 text-gray-400">
                                <li class="flex items-center"><i class="fas fa-check-circle text-blue-500 mr-3"></i>SSO 통합 로그인 연동</li>
                                <li class="flex items-center"><i class="fas fa-check-circle text-blue-500 mr-3"></i>블루/레드멤버스 포인트 연동</li>
                                <li class="flex items-center"><i class="fas fa-check-circle text-blue-500 mr-3"></i>차량 정보 시스템 연동</li>
                            </ul>
                        </div>

                        <div class="flex items-center justify-center">
                            <div class="bg-gray-800 rounded-full p-4 border border-gray-600 animate-pulse">
                                <i class="fas fa-exchange-alt text-accent text-2xl"></i>
                            </div>
                        </div>

                        <div class="flex-1 bg-gray-800/50 rounded-2xl p-8 border border-accent relative shadow-[0_0_30px_rgba(254,229,0,0.1)]">
                            <div class="absolute -top-3 left-6 bg-accent text-xs px-3 py-1 rounded-full text-black font-bold tracking-wide">NEW PLATFORM</div>
                            <h5 class="font-bold text-xl text-white mb-6">SaaS Commerce (Shopby)</h5>
                            <ul class="space-y-4 text-gray-400">
                                <li class="flex items-center"><i class="fas fa-bolt text-accent mr-3"></i>신규 쇼핑몰 구축</li>
                                <li class="flex items-center"><i class="fas fa-bolt text-accent mr-3"></i>회원 데이터 매핑</li>
                                <li class="flex items-center"><i class="fas fa-bolt text-accent mr-3"></i>파트너 판매자 입점 시스템 구축</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                    <div class="bg-gray-900 rounded-xl p-6 border border-gray-800 hover:border-gray-600 transition">
                        <h5 class="font-bold text-white mb-3 text-lg"><i class="fas fa-lock text-green-500 mr-2"></i>보안/인증 처리</h5>
                        <p class="text-sm text-gray-400 leading-relaxed">망분리 환경에서의 API 통신을 위해 전용 Gateway를 구축하고, 개인정보(PII) 암호화 전송 표준을 수립하여 보안 심의를 100% 통과했습니다.</p>
                    </div>
                    <div class="bg-gray-900 rounded-xl p-6 border border-gray-800 hover:border-gray-600 transition">
                        <h5 class="font-bold text-white mb-3 text-lg"><i class="fas fa-credit-card text-purple-500 mr-2"></i>복합 결제 프로세스</h5>
                        <p class="text-sm text-gray-400 leading-relaxed">기존 보유 포인트(블루/레드멤버스)와 PG사 결제(신용카드)를 복합적으로 사용할 수 있는 커스텀 결제 로직을 구현했습니다.</p>
                    </div>
                </div>
            </div>
        `
    },

    // --- Project 2: Global Tech ---
    { 
        key: 'global_fbe', 
        title: 'Global Tech - FBE 2.0 연동 Use Case', 
        type: 'image',
        content: ['assets/global_fbe.jpg'] 
    },
    { 
        key: 'global_google', 
        title: 'Global Tech - Google API 매핑 정의', 
        type: 'image',
        content: ['assets/global_google.jpg'] 
    },
    { 
        key: 'global_naver', 
        title: 'Global Tech - 네이버페이 클레임 정책', 
        type: 'image',
        content: ['assets/global_naver.jpg'] 
    },

    // --- Project 3: AI & Data ---
    { 
        key: 'data_logic', 
        title: 'AI & Data - 상품 자동 변경 로직', 
        type: 'image',
        content: ['assets/data_logic.jpg'] 
    },
    { 
        key: 'data_dashboard', 
        title: 'AI & Data - 마이닝 대시보드 UI', 
        type: 'image',
        content: ['assets/data_dashboard.jpg'] 
    },
    { 
        key: 'data_noti', 
        title: 'AI & Data - 클릭 알림 프로세스', 
        type: 'image',
        content: ['assets/data_noti.jpg'] 
    },

    // --- Project 4: Operation ---
    { 
        key: 'op_billing', 
        title: 'Operation - 정기결제 정책서', 
        type: 'image',
        content: ['assets/op_billing.jpg'] 
    },
    { 
        key: 'op_query', 
        title: 'Operation - 리포트 자동 생성 쿼리', 
        type: 'image',
        content: ['assets/op_query.jpg'] 
    },
    { 
        key: 'op_migration', 
        title: 'Operation - 마이그레이션 매핑 정의', 
        type: 'image',
        content: ['assets/op_migration.jpg'] 
    }
];

// 전체 리스트 평탄화 (Flatten) logic for mixed types
let fullPlaylist = [];
galleryConfig.forEach(item => {
    if (item.type === 'html') {
        fullPlaylist.push({
            key: item.key,
            title: item.title,
            type: 'html',
            content: item.content,
            url: null
        });
    } else {
        const imageUrls = Array.isArray(item.content) ? item.content : [item.content];
        imageUrls.forEach(url => {
            fullPlaylist.push({
                key: item.key,
                title: item.title,
                type: 'image',
                url: url,
                content: null
            });
        });
    }
});

// DOM 요소
const modal = document.getElementById('imageModal');
const modalTitle = document.getElementById('modalTitle');
const modalImage = document.getElementById('modalImage');
const modalSpinner = document.getElementById('modalSpinner');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const counter = document.getElementById('imageCounter');
const closeBtn = document.getElementById('closeModal');
const modalBody = document.querySelector('.modal-body'); // Body selection for appending HTML

let currentIndex = 0;
let currentBlob = null;

// 링크 클릭 이벤트
document.querySelectorAll('.deliverable-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.stopPropagation();
        const key = link.getAttribute('data-key');
        // Find index of the first item with this key
        const targetIndex = fullPlaylist.findIndex(item => item.key === key);
        if (targetIndex !== -1) {
            openModal(targetIndex);
        }
    });
});

function openModal(index) {
    currentIndex = index;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    if (fullPlaylist.length > 1) {
        prevBtn.classList.remove('hidden');
        nextBtn.classList.remove('hidden');
        counter.classList.remove('hidden');
    } else {
        prevBtn.classList.add('hidden');
        nextBtn.classList.add('hidden');
        counter.classList.add('hidden');
    }

    loadImage(currentIndex);
    document.addEventListener('keydown', handleKeyNav);
}

async function loadImage(index) {
    const currentItem = fullPlaylist[index];

    modalTitle.textContent = currentItem.title;

    // 카운터 계산
    const groupItems = fullPlaylist.filter(item => item.key === currentItem.key);
    // HTML 타입은 url이 없으므로 객체 비교, Image 타입은 url 비교
    const localIndex = groupItems.findIndex(item => 
        item.type === 'html' ? item === currentItem : item.url === currentItem.url
    );
    counter.innerText = `${localIndex + 1} / ${groupItems.length}`;

    // 초기화
    modalImage.style.display = 'none';
    modalSpinner.style.display = 'none';
    
    // 기존 HTML 컨테이너 제거
    const existingHtml = document.getElementById('modalHtmlContent');
    if(existingHtml) existingHtml.remove();

    if (currentBlob) URL.revokeObjectURL(currentBlob);

    // 타입별 분기
    if (currentItem.type === 'html') {
        const htmlContainer = document.createElement('div');
        htmlContainer.id = 'modalHtmlContent';
        htmlContainer.className = 'w-full h-full overflow-y-auto custom-scrollbar flex flex-col';
        htmlContainer.innerHTML = currentItem.content;
        modalBody.appendChild(htmlContainer);
    } else {
        modalSpinner.style.display = 'block';
        try {
            const res = await fetch(currentItem.url);
            if (!res.ok) throw new Error("Load Failed");
            const blob = await res.blob();
            currentBlob = URL.createObjectURL(blob);
            modalImage.src = currentBlob;
            modalImage.onload = () => {
                modalSpinner.style.display = 'none';
                modalImage.style.display = 'block';
            };
        } catch (err) {
            console.error(err);
            modalSpinner.innerHTML = "Image Load Error (Live Server Required)";
        }
    }
}

function moveSlide(step) {
    if (fullPlaylist.length <= 1) return;

    let nextIndex = currentIndex + step;
    if (nextIndex < 0) nextIndex = fullPlaylist.length - 1;
    if (nextIndex >= fullPlaylist.length) nextIndex = 0;

    const currentItem = fullPlaylist[currentIndex];
    const nextItem = fullPlaylist[nextIndex];

    // Confirm 로직
    if (currentItem.key !== nextItem.key) {
        const msg = step > 0 
            ? `다음 산출물 [${nextItem.title}] 로 이동하시겠습니까?`
            : `이전 산출물 [${nextItem.title}] 로 이동하시겠습니까?`;
        
        if (confirm(msg)) {
            currentIndex = nextIndex;
            loadImage(currentIndex);
        }
    } else {
        currentIndex = nextIndex;
        loadImage(currentIndex);
    }
}

function handleKeyNav(e) {
    if (!modal.classList.contains('active')) return;
    if (e.key === 'ArrowLeft') moveSlide(-1);
    if (e.key === 'ArrowRight') moveSlide(1);
    if (e.key === 'Escape') closeModal();
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    document.removeEventListener('keydown', handleKeyNav);
    if (currentBlob) URL.revokeObjectURL(currentBlob);
    
    // HTML 내용 정리
    const existingHtml = document.getElementById('modalHtmlContent');
    if(existingHtml) existingHtml.remove();
}

prevBtn.onclick = () => moveSlide(-1);
nextBtn.onclick = () => moveSlide(1);
closeBtn.onclick = closeModal;
modal.onclick = (e) => { if (e.target === modal) closeModal(); };

const navbar = document.querySelector('nav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('border-yellow-500/10');
        navbar.classList.remove('border-white/5');
    } else {
        navbar.classList.add('border-white/5');
        navbar.classList.remove('border-yellow-500/10');
    }
});