/* js/main.js - 최종 안전 버전 */

document.addEventListener('DOMContentLoaded', () => {
    console.log("Portfolio Script Loaded Successfully."); 

    // ----------------------------------------------------
    // 1. 설정 및 데이터
    // ----------------------------------------------------
    const galleryConfig = [
        // --- Project 1: Enterprise Platform ---
        { 
            key: 'platform_hyundai', 
            title: 'SaaS 플랫폼을 이용한 서비스 구축 (현대샵/기아샵)', 
            type: 'html', 
            content: `
                <div class="p-10 text-left space-y-10 max-w-4xl mx-auto">
                    <div class="border-b border-gray-700 pb-8">
                        <h3 class="text-3xl font-bold text-white mb-3">🛒 현대자동차/기아 공식 온라인몰 구축</h3>
                        <div class="flex items-center gap-3 mb-6">
                            <span class="bg-gray-700 border border-gray-600 text-white text-xs px-2 py-1 rounded font-bold uppercase tracking-wider">Role</span>
                            <span class="text-accent font-bold text-base">수행사 구축 PM (Project Manager)</span>
                        </div>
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
                        <h5 class="font-bold text-white mb-3 text-lg"><i class="fas fa-lock text-green-500 mr-2"></i>목표 일정 내 구축 완료</h5>
                        <p class="text-sm text-gray-400 leading-relaxed">착수 후 3개월 내 현대샵 쇼핑몰 1차 구축을 완료하고, 기아샵 2차 구축까지 완료했습니다.</p>
                    </div>
                    <div class="bg-gray-900 rounded-xl p-6 border border-gray-800 hover:border-gray-600 transition">
                        <h5 class="font-bold text-white mb-3 text-lg"><i class="fas fa-credit-card text-purple-500 mr-2"></i>복합 결제 프로세스</h5>
                        <p class="text-sm text-gray-400 leading-relaxed">기존 보유 포인트(블루/레드멤버스)와 현대샵/기아샵 전용 PG(신용카드)를 복합적으로 사용할 수 있도록 결제 로직을 구현했습니다.</p>
                    </div>
                </div>
            `
        },
        { 
            key: 'platform_guide', 
            title: 'Enterprise Platform - 워크스페이스 & 생태계 구축', 
            type: 'html', 
            content: `
                <div class="p-10 text-left space-y-10 max-w-4xl mx-auto">
                    <div class="border-b border-gray-700 pb-8">
                        <h3 class="text-3xl font-bold text-white mb-3">🛠️ 워크스페이스 (Workspace) 플랫폼</h3>
                        <div class="flex items-center gap-3 mb-6">
                            <span class="bg-gray-700 border border-gray-600 text-white text-xs px-2 py-1 rounded font-bold uppercase tracking-wider">
                                Role
                            </span>
                            <span class="text-accent font-bold text-base">
                                생태계(EcoSystem) 구축 PM
                            </span>
                        </div>

                        <p class="text-gray-400 text-lg leading-relaxed">
                            쇼핑몰 운영자가 필요한 기능을 탐색하고, 개발사 및 에이전시가 기능(APP)과 디자인(Skin)을 판매할 수 있는
                            <span class="text-white font-semibold">커머스 확장 생태계(Platform Ecosystem)</span>를 구축하였습니다.
                        </p>
                    </div>

                    <div>
                        <h4 class="text-xl font-bold text-accent mb-6"><i class="fas fa-project-diagram mr-2"></i>Ecosystem Architecture</h4>
                        
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                            <div class="bg-gray-800/50 border border-gray-700 p-6 rounded-xl flex flex-col items-center justify-center">
                                <div class="w-12 h-12 bg-blue-900/50 rounded-full flex items-center justify-center mb-4 text-blue-400 text-xl">
                                    <i class="fas fa-code"></i>
                                </div>
                                <h5 class="text-white font-bold mb-2">Developers / Agency</h5>
                                <p class="text-xs text-gray-400">기능 개발 및 디자인 제작<br>(Seller Admin)</p>
                            </div>

                            <div class="bg-gray-800 border border-accent p-6 rounded-xl flex flex-col items-center justify-center shadow-[0_0_15px_rgba(254,229,0,0.1)] relative">
                                <div class="absolute -top-3 bg-accent text-black text-[10px] font-bold px-2 py-0.5 rounded">CONNECT</div>
                                <div class="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mb-4 text-accent text-xl">
                                    <i class="fas fa-layer-group"></i>
                                </div>
                                <h5 class="text-white font-bold mb-2">NHN COMMERCE Workspace</h5>
                                <p class="text-xs text-gray-400">API 가이드 & 앱 기능 심사<br>(Gateway)</p>
                            </div>

                            <div class="bg-gray-800/50 border border-gray-700 p-6 rounded-xl flex flex-col items-center justify-center">
                                <div class="w-12 h-12 bg-green-900/50 rounded-full flex items-center justify-center mb-4 text-green-400 text-xl">
                                    <i class="fas fa-users"></i>
                                </div>
                                <h5 class="text-white font-bold mb-2">Shop Operators</h5>
                                <p class="text-xs text-gray-400">기능 탐색 및 설치/구독<br>(App Store)</p>
                            </div>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                        <div class="bg-gray-900 rounded-xl p-6 border border-gray-800 hover:border-gray-600 transition">
                            <h5 class="font-bold text-white mb-4 text-lg border-b border-gray-700 pb-2">
                                <i class="fas fa-book-open text-pink-500 mr-2"></i>주요 구축 내용
                            </h5>
                            <ul class="space-y-3 text-sm text-gray-400">
                                <li class="flex items-start">
                                    <i class="fas fa-check text-gray-600 mt-1 mr-2"></i>
                                    <span>APP/SKIN 개발 표준 가이드 및 정책 수립</span>
                                </li>
                                <li class="flex items-start">
                                    <i class="fas fa-check text-gray-600 mt-1 mr-2"></i>
                                    <span>Swagger를 활용한 Shopby API 문서화 및 오픈</span>
                                </li>
                                <li class="flex items-start">
                                    <i class="fas fa-check text-gray-600 mt-1 mr-2"></i>
                                    <span>개발자 전용 판매 관리자(Seller Admin) 구축</span>
                                </li>
                            </ul>
                        </div>

                        <div class="bg-gray-900 rounded-xl p-6 border border-gray-800 hover:border-gray-600 transition">
                            <h5 class="font-bold text-white mb-4 text-lg border-b border-gray-700 pb-2">
                                <i class="fas fa-chart-line text-accent mr-2"></i>성공 성과
                            </h5>
                            <ul class="space-y-3 text-sm text-gray-400">
                                <li class="flex items-center">
                                    <span class="w-2 h-2 bg-accent rounded-full mr-2"></span>
                                    <span>워크스페이스 플랫폼 성공적 런칭</span>
                                </li>
                                <li class="flex items-center">
                                    <span class="w-2 h-2 bg-accent rounded-full mr-2"></span>
                                    <span>APP STORE 오픈 후 <strong class="text-white">200여 개 APP</strong>판매 달성</span>
                                </li>
                                <li class="flex items-center">
                                    <span class="w-2 h-2 bg-accent rounded-full mr-2"></span>
                                    <span>외부 개발사 및 에이전시 3rd Party 생태계 활성화</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            `
        },
        { 
            key: 'platform_ai', 
            title: 'Enterprise Platform - 에코시스템 고도화(with.AI)', 
            type: 'image',
            content: ['assets/platform_ai.jpg'] 
        },
        // --- Project 2: Global Tech ---
        /* js/main.js 수정 위치: galleryConfig 배열 내부 */

// ... (이전 Enterprise Platform 항목들) ...

        // --- Project 2: Global Tech Partnerships ---
        { 
            key: 'global_kakao', 
            title: 'Global Tech - 카카오 비즈니스 (Kakao Sync & Talk)', 
            type: 'html', 
            content: `
                <div class="p-10 text-left space-y-10 max-w-4xl mx-auto">
                    <div class="border-b border-gray-700 pb-8">
                        <h3 class="text-3xl font-bold text-white mb-3">💬 카카오 비즈니스 (Kakao Business)</h3>
                        <div class="flex items-center gap-3 mb-6">
                            <span class="bg-gray-700 border border-gray-600 text-white text-xs px-2 py-1 rounded font-bold uppercase tracking-wider">Role</span>
                            <span class="text-accent font-bold text-base">PO · 기획 - 필수 운영 도구 구현</span>
                        </div>
                        <p class="text-gray-400 text-lg leading-relaxed">
                            쇼핑몰 운영의 필수 요소인 <strong>'회원'과 '고객 알림'</strong> 기능을 쇼핑몰에서 <span class="text-accent font-semibold">별도 개발 없이 즉시 사용할 수 있도록 솔루션에 내재화</span> 하였습니다.
                            <br>복잡한 가입을 대체하는 '싱크', 문자(SMS)를 대체하는 '알림톡', 마케팅 메시지 도구인 '친구톡'까지 지원하여 <span class="text-white font-semibold">가입부터 마케팅까지 쉽게 셀러가 진행</span>할 수 있도록 하였습니다.
                        </p>
                    </div>

                    <div class="mt-6">
                        <h4 class="text-xl font-bold text-accent mb-4"><i class="fas fa-bullseye mr-2"></i>Key Achievements</h4>
                        <ul class="space-y-4 text-gray-400">
                            <li class="flex items-start">
                                <i class="fas fa-check-circle text-yellow-500 mt-1 mr-3"></i>
                                <span><strong>카카오 싱크/친구톡 추가:</strong> 간편 가입 및 타겟 마케팅 기능 신규 기획 및 런칭(PM)</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-check-circle text-yellow-500 mt-1 mr-3"></i>
                                <span><strong>알림톡 기능 표준화:</strong> 고도몰과 샵바이 내 동일한 발송 템플릿 추가 및 비즈엠, 클라우드, 블룸에이아이 연동 확장(PM/기획)</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-check-circle text-yellow-500 mt-1 mr-3"></i>
                                <span><strong>모먼트 연동:</strong> 주문완료 알림톡 내 카카오모먼트 픽셀 코드 삽입 처리로 셀러의 광고효율 높임(PM)</span>
                            </li>
                        </ul>
                    </div>
                </div>
            `
        },
        { 
            key: 'global_naver', 
            title: 'Global Tech - 네이버페이 (Naver Pay)', 
            type: 'html', 
            content: `
                <div class="p-10 text-left space-y-10 max-w-4xl mx-auto">
                    <div class="border-b border-gray-700 pb-8">
                        <h3 class="text-3xl font-bold text-white mb-3">💚 네이버페이 (Naver Pay)</h3>
                        <div class="flex items-center gap-3 mb-6">
                            <span class="bg-gray-700 border border-gray-600 text-white text-xs px-2 py-1 rounded font-bold uppercase tracking-wider">Role</span>
                            <span class="text-accent font-bold text-base">PM · 기획 - 필수 결제 기능 추가</span>
                        </div>
                        <p class="text-gray-400 text-lg leading-relaxed">
                            국내 이커머스 환경에서 매출 발생을 위해 선택이 아닌 <strong>필수 조건인 '네이버페이'</strong>를 셀러들이  <span class="text-white font-semibold">쉽고 빠르게 도입할 수 있도록 솔루션 내 설정</span>을 제공하였습니다.
                        </p>
                    </div>

                    <div class="mt-6">
                        <h4 class="text-xl font-bold text-accent mb-4"><i class="fas fa-bullseye mr-2"></i>Key Achievements</h4>
                        <ul class="space-y-4 text-gray-400">
                            <li class="flex items-start">
                                <i class="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                                <span><strong>부가서비스 활성화:</strong> NHN커머스 고도몰, 샵바이 솔루션 내 기능으로 적용 완료(PM/기획)</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                                <span><strong>네이버페이 제휴 호스팅사 등록 :</strong> 고도몰/샵바이 모두 제휴 호스팅사 등록 완료(PM)</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                                <span><strong>운영 리스크 제거:</strong> 복잡한 주문형 클레임(취소/반품/교환) 정책을 솔루션에 정책에 매핑(기획)</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                                <span><strong>국내 최초 성과분석 적용:</strong> 네이버페이(주문형)에 대한 광고성과를 웹로그 분석 최초 적용(PM/기획)</span>
                            </li>
                        </ul>
                    </div>
                </div>
            `
        },
        { 
            key: 'global_meta', 
            title: 'Meta FBE 2.0 연동 (Facebook Business Extension)', 
            type: 'html', 
            content: `
                <div class="p-10 text-left space-y-10 max-w-4xl mx-auto">
                    <div class="border-b border-gray-700 pb-8">
                        <h3 class="text-3xl font-bold text-white mb-3">📘 Meta FBE 2.0 (Facebook Business Extension)</h3>
                        <div class="flex items-center gap-3 mb-6">
                            <span class="bg-gray-700 border border-gray-600 text-white text-xs px-2 py-1 rounded font-bold uppercase tracking-wider">Role</span>
                            <span class="text-accent font-bold text-base">PM/기획 - 페이스북 픽셀 온보딩 기능 추가</span>
                        </div>
                        <p class="text-gray-400 text-lg leading-relaxed">
                            페이스북 아.태 지역 담당자와 적극적이며 빠르게 커뮤니케이션하여  <span class="text-white font-semibold">빠르게 FBE v2 온보딩 기능을 배포</span>하였습니다.
                            고도몰 기능을 통해 페이스북에 상품을 자동으로 업로드하고, 광고 성과를 트래킹할 수 있도록 기능을 통합하였습니다.
                        </p>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <h4 class="text-xl font-bold text-white mb-4"><i class="fas fa-exclamation-triangle text-yellow-500 mr-2"></i>배경 및 문제점</h4>
                            <ul class="space-y-3 text-gray-400 text-sm">
                                <li><strong>연결 계기:</strong> 자동 상품 등록 부재로 인한 셀러들의 광고 손실 발생</li>
                                <li><strong>데이터 불일치:</strong> 고도몰 상품 속성과 페이스북 스키마 간 차이 <br>(대표 카테고리, 성별, 연령 등).</li>
                                <li><strong>인증 복잡성:</strong> OAuth 2.0 토큰 관리 및 재인증 플로우 설계 난이도</li>
                                <li><strong>협력 부재:</strong> 기술 연동 일정 및 테스트 기준 미흡</li>
                            </ul>
                        </div>
                        <div>
                            <h4 class="text-xl font-bold text-white mb-4"><i class="fas fa-tools text-blue-500 mr-2"></i>해결 및 수행 과정</h4>
                            <ul class="space-y-3 text-gray-400 text-sm">
                                <li><strong>파트너 온보딩:</strong> 페이스북 담당자와 주 2회 미팅으로 인증 플로우 및 승인 기준 협의</li>
                                <li><strong>초단기 일정:</strong> 기획 5일 + 개발 1개월 내 런칭 목표 달성</li>
                                <li><strong>데이터 매핑:</strong> 스키마 차이 극복을 위한 상품 세부 정책 정의</li>
                            </ul>
                        </div>
                    </div>

                    <div class="bg-gray-800/50 rounded-2xl p-8 border border-accent relative shadow-[0_0_20px_rgba(254,229,0,0.1)]">
                        <div class="absolute -top-3 left-6 bg-accent text-black text-xs px-3 py-1 rounded-full font-bold">ACHIEVEMENT</div>
                        <h5 class="text-xl font-bold text-white mb-4">🏆 주요 성과</h5>
                        <ul class="space-y-3 text-gray-300">
                            <li class="flex items-start">
                                <i class="fas fa-check-circle text-accent mt-1 mr-3"></i>
                                <span>계약 사항 완벽 이행으로 <strong>파트너 리워드 보상금(메타) $30,000</strong> 획득</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-check-circle text-accent mt-1 mr-3"></i>
                                <span>페이스북 광고 진행 쇼핑몰의 <strong>이벤트 매칭 품질 지수 상승</strong>으로 광고 기여 및 성과 향상</span>
                            </li>
                        </ul>
                    </div>
                </div>
            `
        },
        { 
            key: 'global_google', 
            title: 'Google 스마트 쇼핑 광고 (Smart Shopping)', 
            type: 'html', 
            content: `
                <div class="p-10 text-left space-y-10 max-w-4xl mx-auto">
                    <div class="border-b border-gray-700 pb-8">
                        <h3 class="text-3xl font-bold text-white mb-3">🔎 Google 스마트 쇼핑 광고 (In-house)</h3>
                        <div class="flex items-center gap-3 mb-6">
                            <span class="bg-gray-700 border border-gray-600 text-white text-xs px-2 py-1 rounded font-bold uppercase tracking-wider">Role</span>
                            <span class="text-accent font-bold text-base">PM/기획 - 구글 광고 자동화 구현</span>
                        </div>
                        <p class="text-gray-400 text-lg leading-relaxed">
                            샵바이 셀러가 인하우스 구글 쇼핑 광고를 진행할 수 있도록 연동 기능을 기획하고, 구글 담당자와의 긴밀한 협업을 통해 <span class="text-accent font-semibold">인증 및 테스트 과정을 최소화</span> 하였습니다.
                            구글 머천트 센터와 애즈 서비스의 복잡한 연결 절차 자동화하여 <span class="text-white font-semibold">즉시 광고 집행이 가능한 기능을 구현</span>하였습니다.
                        </p>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <h4 class="text-xl font-bold text-white mb-4"><i class="fas fa-exclamation-triangle text-yellow-500 mr-2"></i>배경 및 문제점</h4>
                            <ul class="space-y-3 text-gray-400 text-sm">
                                <li><strong>연결 계기:</strong> 구글 광고 플랫폼에 대한 높은 진입장벽 및 자동화 니즈</li>
                                <li><strong>데이터 불일치:</strong> 구글 스키마와 고도몰 상품 속성 간의 매핑 난이도</li>
                                <li><strong>인증 복잡성:</strong> 구글 머천트센터와 애즈 연결에 필요한 권한 관리 이슈</li>
                            </ul>
                        </div>
                        <div>
                            <h4 class="text-xl font-bold text-white mb-4"><i class="fas fa-tools text-blue-500 mr-2"></i>해결 및 수행 과정</h4>
                            <ul class="space-y-3 text-gray-400 text-sm">
                                <li><strong>파트너 온보딩:</strong> 구글 담당자와 다이렉트 소통을 통해 진행 방향 및 테스트  환경 및 기준 확립</li>
                                <li><strong>인증 설계:</strong> 토큰 관리 및 재인증 플로우의 안정적 구현</li>
                            </ul>
                        </div>
                    </div>

                    <div class="bg-gray-800/50 rounded-2xl p-8 border border-accent relative shadow-[0_0_20px_rgba(254,229,0,0.1)]">
                        <div class="absolute -top-3 left-6 bg-accent text-black text-xs px-3 py-1 rounded-full font-bold">ACHIEVEMENT</div>
                        <h5 class="text-xl font-bold text-white mb-4">🏆 주요 성과</h5>
                        <ul class="space-y-3 text-gray-300">
                            <li class="flex items-start">
                                <i class="fas fa-check-circle text-accent mt-1 mr-3"></i>
                                <span>솔루션 호스팅 3사 중 <strong>최초 기능 적용</strong> (First Mover)</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-check-circle text-accent mt-1 mr-3"></i>
                                <span>금액(예산)만 입력하면 진행되는 <strong>원클릭 광고 자동화</strong> 구현</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-check-circle text-accent mt-1 mr-3"></i>
                                <span>추가 설정 없이 쇼핑 광고 <strong>결과 리포트 자동 확인</strong> 기능 제공</span>
                            </li>
                        </ul>
                    </div>
                </div>
            `
        },
        // --- Project 3: AI & Data ---
        /* js/main.js - data_logic 부분 교체 */

    { 
        key: 'data_logic', 
        title: 'Data 기반의 서비스 - 오토디피 (AutoDP) 자동 진열 서비스 구축', 
        type: 'html', 
        content: `
            <div class="p-10 text-left space-y-10 max-w-5xl mx-auto">
                <div class="border-b border-gray-700 pb-8">
                    <h3 class="text-3xl font-bold text-white mb-3">🤖 오토디피 (AutoDP) : 24시간 자동 진열 서비스</h3>
                    <div class="flex items-center gap-3 mb-6">
                        <span class="bg-gray-700 border border-gray-600 text-white text-xs px-2 py-1 rounded font-bold uppercase tracking-wider">Role</span>
                        <span class="text-accent font-bold text-base">PM · 기획 - 상품진열 자동화</span>
                    </div>
                    <p class="text-gray-400 text-lg leading-relaxed">
                        쇼핑몰 관리자가 퇴근한 후에도 <strong>24시간 멈추지 않고 데이터를 분석하여 <span class="text-accent font-semibold">상품 진열을 관리하는 자동화 시스템</span></strong>입니다.
                        실시간 매출/클릭 데이터를 기반으로 '진열 효과가 없는 상품'을 식별하고, 사전에 설정된 조건에 따라 즉시 <strong>대체 상품으로 자동 변경(Swap)</strong>합니다.
                    </p>
                </div>

                <div>
                    <h4 class="text-xl font-bold text-accent mb-6"><i class="fas fa-cogs mr-2"></i>System Logic & Process</h4>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                        
                        <div class="bg-gray-800/30 p-4 rounded-xl border border-gray-700 hover:border-accent transition group">
                            <h5 class="text-white font-bold mb-2 flex items-center">
                                <span class="bg-accent text-black text-xs font-bold px-2 py-0.5 rounded mr-2">Step 1</span>
                                자동 진열 서비스 개념
                            </h5>
                            <div class="overflow-hidden rounded-lg mb-3 border border-gray-600">
                                <img src="assets/autodp_intro.jpg" class="w-full h-48 object-cover object-top group-hover:scale-105 transition duration-500" alt="서비스 안내">
                            </div>
                            <p class="text-sm text-gray-400">
                                관리자가 진열하는 상품의 우선순위를 지정하고, 메인/카테고리/기획전 등 모든 영역의 진열을 대행하는 시스템 구조 설계
                            </p>
                        </div>

                        <div class="bg-gray-800/30 p-4 rounded-xl border border-gray-700 hover:border-accent transition group">
                            <h5 class="text-white font-bold mb-2 flex items-center">
                                <span class="bg-accent text-black text-xs font-bold px-2 py-0.5 rounded mr-2">Step 2</span>
                                실시간 성과 분석 및 제안
                            </h5>
                            <div class="overflow-hidden rounded-lg mb-3 border border-gray-600">
                                <img src="assets/autodp_analysis.png" class="w-full h-48 object-cover object-top group-hover:scale-105 transition duration-500" alt="실시간 분석">
                            </div>
                            <p class="text-sm text-gray-400">
                                진열된 상품(구좌)의 실시간 매출/클릭 데이터를 모니터링. 효율이 떨어지는 상품 발견 시, AutoDP가 '대체 상품'을 즉시 제안하거나 자동 교체하는 로직
                            </p>
                        </div>

                        <div class="bg-gray-800/30 p-4 rounded-xl border border-gray-700 hover:border-accent transition group">
                            <h5 class="text-white font-bold mb-2 flex items-center">
                                <span class="bg-accent text-black text-xs font-bold px-2 py-0.5 rounded mr-2">Step 3</span>
                                자동 변경 조건 설정
                            </h5>
                            <div class="overflow-hidden rounded-lg mb-3 border border-gray-600">
                                <img src="assets/autodp_condition.png" class="w-full h-48 object-cover object-top group-hover:scale-105 transition duration-500" alt="조건 설정">
                            </div>
                            <p class="text-sm text-gray-400">
                                "재고 소진 시", "클릭률 1% 미만 시" 등 구좌별 액션 조건을 상세하게 설정하여 관리자 개입 없는 자동화 구현
                            </p>
                        </div>

                        <div class="bg-gray-800/30 p-4 rounded-xl border border-gray-700 hover:border-accent transition group">
                            <h5 class="text-white font-bold mb-2 flex items-center">
                                <span class="bg-accent text-black text-xs font-bold px-2 py-0.5 rounded mr-2">Step 4</span>
                                시간대별 정밀 스케줄링
                            </h5>
                            <div class="overflow-hidden rounded-lg mb-3 border border-gray-600">
                                <img src="assets/autodp_detail.png" class="w-full h-48 object-cover object-top group-hover:scale-105 transition duration-500" alt="상세 설정">
                            </div>
                            <p class="text-sm text-gray-400">
                                아침/점심/저녁 타겟 고객 변화에 맞춰 상품을 자동으로 변경하는 시간대별 상세 설정
                            </p>
                        </div>

                    </div>
                </div>

                <div class="bg-gray-900 rounded-xl p-6 border border-gray-800 mt-6">
                    <h4 class="font-bold text-white mb-4 text-lg border-b border-gray-700 pb-2">
                        <i class="fas fa-chart-line text-accent mr-2"></i>기대 효과 및 성과
                    </h4>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                        <div>
                            <div class="text-accent text-2xl font-bold mb-1"><i class="fas fa-stopwatch"></i></div>
                            <h5 class="text-white font-bold text-sm mb-2">의사결정 시간 단축</h5>
                            <p class="text-xs text-gray-400">진열 조건에 따른 추천 상품 제안으로<br>쇼핑몰 대표 또는 MD의 고민 시간 단축</p>
                        </div>
                        <div>
                            <div class="text-accent text-2xl font-bold mb-1"><i class="fas fa-bell"></i></div>
                            <h5 class="text-white font-bold text-sm mb-2">실시간 대응 (Real-time)</h5>
                            <p class="text-xs text-gray-400">효과 없는 진열 발견 즉시 알림<br>및 대체 상품 자동 적용</p>
                        </div>
                        <div>
                            <div class="text-accent text-2xl font-bold mb-1"><i class="fas fa-moon"></i></div>
                            <h5 class="text-white font-bold text-sm mb-2">24시간 무인 운영</h5>
                            <p class="text-xs text-gray-400">업무 외 시간(야간/주말)에도<br>최적의 진열 상태 유지</p>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
        /* js/main.js - galleryConfig 내부에 추가 */

    { 
        key: 'data_mining', 
        title: 'Data 기반의 서비스 - 마이닝 서비스 (Data Mining Service)', 
        type: 'html', 
        content: `
            <div class="p-10 text-left space-y-10 max-w-5xl mx-auto">
                <div class="border-b border-gray-700 pb-8">
                    <h3 class="text-3xl font-bold text-white mb-3">💎 마이닝 서비스 (Data Mining & Automation)</h3>
                    <div class="flex items-center gap-3 mb-6">
                        <span class="bg-gray-700 border border-gray-600 text-white text-xs px-2 py-1 rounded font-bold uppercase tracking-wider">Role</span>
                        <span class="text-accent font-bold text-base">PM · 기획 - 상품 콘텐츠 자동화</span>
                    </div>
                    <p class="text-gray-400 text-lg leading-relaxed">
                        쇼핑몰이 보유한 방대한 구매 데이터를 분석하여, <strong>고객의 관심사를 파악하고 <span class="text-accent font-semibold">구매 의사결정을 돕는 콘텐츠를 자동 생산</span></strong>하는 서비스입니다.
                        관리자의 개입 없이 데이터가 스스로 상품을 분석하고 정해진 콘텐츠를 생성합니다.
                    </p>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div class="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
                        <h4 class="text-white font-bold mb-3"><i class="fas fa-crosshairs text-red-500 mr-2"></i>목표 (Goal)</h4>
                        <ul class="text-sm text-gray-400 space-y-2">
                            <li>• 상품 구매 데이터를 기반으로 유의미한 정보 추출</li>
                            <li>• 고객의 구매 의사결정에 기여하는 콘텐츠(통계, 추천) 자동 생성</li>
                            <li>• 운영자(셀러)의 수동 분석 업무 완전 자동화</li>
                        </ul>
                    </div>
                    <div class="bg-gray-800/50 p-6 rounded-xl border border-accent relative shadow-[0_0_15px_rgba(254,229,0,0.1)]">
                        <div class="absolute -top-3 right-4 bg-accent text-black text-xs px-2 py-1 rounded font-bold">SUCCESS</div>
                        <h4 class="text-white font-bold mb-3"><i class="fas fa-trophy text-accent mr-2"></i>성과 (Result)</h4>
                        <ul class="text-sm text-gray-300 space-y-2">
                            <li>• <strong>약 250개 대형 쇼핑몰</strong> 도입 및 실사용</li>
                            <li>• 관리자 개입 없는 <strong>100% 자동화 분석 시스템</strong> 구축</li>
                            <li>• 도입 쇼핑몰의 <strong>상품상세 체류 시간 증대 및 구매 전환율 상승</strong></li>
                        </ul>
                    </div>
                </div>

                <div>
                    <h4 class="text-xl font-bold text-white mb-6 border-l-4 border-accent pl-4">📊 주요 산출물 및 기획 내용</h4>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                        
                        <div class="space-y-3">
                            <div class="overflow-hidden rounded-xl border border-gray-700">
                                <img src="assets/mining_process.png" class="w-full h-auto hover:scale-105 transition duration-500" alt="프로세스 기획">
                            </div>
                            <div>
                                <h5 class="text-accent font-bold">01. 연령/색상별 선호 로직 기획</h5>
                                <p class="text-xs text-gray-400 mt-1">
                                    구매 데이터를 기반으로 연령대별 선호도와 색상 정보를 추출하여 점수화 정책과 프로세스 설계
                                </p>
                            </div>
                        </div>

                        <div class="space-y-3">
                            <div class="overflow-hidden rounded-xl border border-gray-700">
                                <img src="assets/mining_front.png" class="w-full h-auto hover:scale-105 transition duration-500" alt="프론트 서비스 화면">
                            </div>
                            <div>
                                <h5 class="text-accent font-bold">02. 마이닝 적용 서비스 (Front)</h5>
                                <p class="text-xs text-gray-400 mt-1">
                                    "고객이 가장 많이 선택한 옵션", "함께 구매한 상품" 등 분석된 데이터를 쇼핑몰 상세페이지에 시각화하여 구매 유도
                                </p>
                            </div>
                        </div>

                        <div class="space-y-3">
                            <div class="overflow-hidden rounded-xl border border-gray-700">
                                <img src="assets/mining_dashboard.png" class="w-full h-auto hover:scale-105 transition duration-500" alt="어드민 대시보드">
                            </div>
                            <div>
                                <h5 class="text-accent font-bold">03. 마이닝 어드민 대시보드</h5>
                                <p class="text-xs text-gray-400 mt-1">
                                    쇼핑몰 전체의 데이터 현황, TOP 키워드, 매출 기여도 등을 한눈에 파악할 수 있는 직관적인 대시보드 UI 기획
                                </p>
                            </div>
                        </div>

                        <div class="space-y-3">
                            <div class="overflow-hidden rounded-xl border border-gray-700">
                                <img src="assets/mining_analysis.png" class="w-full h-auto hover:scale-105 transition duration-500" alt="상품 상세 분석">
                            </div>
                            <div>
                                <h5 class="text-accent font-bold">04. 상품별 심층 분석 결과</h5>
                                <p class="text-xs text-gray-400 mt-1">
                                    개별 상품의 연령별 선호도, 색상 분포, 구매 패턴 등을 시각화된 차트로 제공하여 셀러의 마케팅 인사이트 도출 지원
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        `
    },
        { 
        key: 'data_noti', 
        title: 'Data 기반의 서비스 - 클릭맵 (Click Map) & 실시간 분석 서비스', 
        type: 'html', 
        content: `
            <div class="p-10 text-left space-y-10 max-w-5xl mx-auto">
                <div class="border-b border-gray-700 pb-8">
                    <h3 class="text-3xl font-bold text-white mb-3">🖱️ 클릭맵 (Click Map) : 실시간 행동 분석 서비스</h3>
                    <div class="flex items-center gap-3 mb-6">
                        <span class="bg-gray-700 border border-gray-600 text-white text-xs px-2 py-1 rounded font-bold uppercase tracking-wider">Role</span>
                        <span class="text-accent font-bold text-base">PO · PM · 기획 - 쇼핑몰 데이터 시각화</span>
                    </div>
                    <p class="text-gray-400 text-lg leading-relaxed">
                        쇼핑몰 운영의 핵심 의사결정(상품 진열, UI/UX 디자인, 광고 소재)을 <span class="text-accent font-semibold">직관적인 데이터로 지원하는 시각화 서비스</span>입니다.
                        <span class="text-white font-semibold">고객의 클릭 위치와 유입 매체를 실시간으로 히트맵(Heatmap) 매핑</span>하여, 감(Feeling)이 아닌 데이터 기반의 운영 환경을 제공했습니다.
                    </p>
                </div>

                <div>
                    <h4 class="text-xl font-bold text-accent mb-6"><i class="fas fa-layer-group mr-2"></i>Visualization Logic & Process</h4>
                    
                    <div class="grid grid-cols-1 gap-8">
                        
                        <div class="bg-gray-800/30 p-5 rounded-xl border border-gray-700 group">
                            <div class="flex justify-between items-end mb-3">
                                <h5 class="text-white font-bold text-lg">01. 유입 매체별 실시간 클릭 히트맵</h5>
                                <span class="text-xs text-gray-500">Actual Service Screen</span>
                            </div>
                            <div class="overflow-hidden rounded-lg mb-4 border border-gray-600">
                                <img src="assets/clickmap_service.png" class="w-full h-auto group-hover:scale-[1.02] transition duration-500" alt="실제 서비스 화면">
                            </div>
                            <p class="text-sm text-gray-400">
                                네이버, 페이스북, 인스타그램 등 <strong>유입 경로(Source)에 따라 고객이 클릭한 위치를 색상별 좌표로 시각화</strong>하여, 매체별 고객 행동 패턴을 한눈에 파악하도록 구현했습니다.
                            </p>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div class="bg-gray-800/30 p-5 rounded-xl border border-gray-700 group">
                                <h5 class="text-white font-bold mb-3">02. 데이터 매핑 프로세스 설계</h5>
                                <div class="overflow-hidden rounded-lg mb-4 border border-gray-600 h-48">
                                    <img src="assets/clickmap_process.png" class="w-full h-full object-cover group-hover:scale-110 transition duration-500" alt="매핑 프로세스">
                                </div>
                                <p class="text-sm text-gray-400">
                                    단순 좌표가 아닌 '어떤 상품(Product)', '어떤 배너(Design)', '어떤 매체(Media)'인지 정확히 식별하기 위한 <strong>케이스별 데이터 매핑 로직</strong>을 상세 설계했습니다.
                                </p>
                            </div>

                            <div class="bg-gray-800/30 p-5 rounded-xl border border-gray-700 group">
                                <h5 class="text-white font-bold mb-3">03. 실시간 클릭 알림 기획</h5>
                                <div class="overflow-hidden rounded-lg mb-4 border border-gray-600 h-48">
                                    <img src="assets/clickmap_noti.png" class="w-full h-full object-cover object-top group-hover:scale-110 transition duration-500" alt="알림 기획">
                                </div>
                                <p class="text-sm text-gray-400">
                                    특정 구좌의 클릭이 급증하거나 이슈가 발생했을 때 운영자가 즉시 인지할 수 있도록 <strong>실시간 알림(Notification) 트리거 및 UI</strong>를 기획했습니다.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>

                <div class="bg-gray-900 rounded-xl p-8 border border-gray-800 mt-6">
                    <h4 class="font-bold text-white mb-6 text-lg border-b border-gray-700 pb-2">
                        <i class="fas fa-chart-line text-accent mr-2"></i>서비스 도입 성과 (Impact)
                    </h4>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                        <div class="flex items-start">
                            <i class="fas fa-check-circle text-accent mt-1 mr-3"></i>
                            <div>
                                <strong class="text-white block mb-1">시장 검증 및 확산</strong>
                                <p class="text-sm text-gray-400">런칭 6개월 만에 <strong>약 350개 쇼핑몰</strong> 유료 도입 및 실사용</p>
                            </div>
                        </div>
                        <div class="flex items-start">
                            <i class="fas fa-check-circle text-accent mt-1 mr-3"></i>
                            <div>
                                <strong class="text-white block mb-1">매출 상승 인과관계 입증</strong>
                                <p class="text-sm text-gray-400">PC/MO 상품 진열 순서 최적화에 따른 <strong>매출 상승 데이터 검증</strong></p>
                            </div>
                        </div>
                        <div class="flex items-start">
                            <i class="fas fa-check-circle text-accent mt-1 mr-3"></i>
                            <div>
                                <strong class="text-white block mb-1">디자인/광고 의사결정 최적화</strong>
                                <p class="text-sm text-gray-400">메뉴 위치 변경, 배너 효율 분석, 디스플레이 광고 소재 선정 근거 마련</p>
                            </div>
                        </div>
                        <div class="flex items-start">
                            <i class="fas fa-check-circle text-accent mt-1 mr-3"></i>
                            <div>
                                <strong class="text-white block mb-1">운영 효율성 극대화</strong>
                                <p class="text-sm text-gray-400">데이터 기반 의사결정으로 <strong>상품 진열 및 관리 시간 획기적 단축</strong></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
        // --- Project 4: Operation ---
        { key: 'op_billing', title: 'Operation - 정기결제 상품 정책', type: 'image', content: ['assets/op_product.png'] },
        { key: 'op_billing', title: 'Operation - 정기결제 결제 정책', type: 'image', content: ['assets/op_billing.png'] },
        { key: 'op_billing', title: 'Operation - 정기결제 전체 FLOW', type: 'image', content: ['assets/op_billing_flow.png'] },
        { key: 'op_query', title: 'Operation - 쇼핑몰 컨설팅 리포트 화면기획', type: 'image', content: ['assets/consulting_log.png'] },
        { key: 'op_query', title: 'Operation - 쇼핑몰 컨설팅 리포트 결과(엑셀다운로드)', type: 'image', content: ['assets/consulting_report.png'] },
        { key: 'op_rental', title: 'Operation - 이니렌탈 상품 판매/클레임 프로세스', type: 'image', content: ['assets/ini_rental_process.png'] },
        { key: 'op_rental', title: 'Operation - 이니렌탈 API 매핑 적용 정책', type: 'image', content: ['assets/ini_rental_api.png'] },
        { key: 'op_rental', title: 'Operation - 샵바이 어드민 내 상품등록 개선 화면', type: 'image', content: ['assets/ini_rental_admin.png'] }
    ];

    // 데이터 평탄화 (Flatten)
    let fullPlaylist = [];
    galleryConfig.forEach(item => {
        if (item.type === 'html') {
            fullPlaylist.push({ key: item.key, title: item.title, type: 'html', content: item.content, url: null });
        } else {
            const imageUrls = Array.isArray(item.content) ? item.content : [item.content];
            imageUrls.forEach(url => {
                fullPlaylist.push({ key: item.key, title: item.title, type: 'image', url: url, content: null });
            });
        }
    });

    // ----------------------------------------------------
    // 2. DOM 요소 가져오기 (안전하게 확인)
    // ----------------------------------------------------
    const modal = document.getElementById('imageModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalImage = document.getElementById('modalImage');
    const modalSpinner = document.getElementById('modalSpinner');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const counter = document.getElementById('imageCounter');
    const closeBtn = document.getElementById('closeModal');
    const modalBody = document.querySelector('.modal-body'); // ID 대신 클래스로도 찾기 시도

    // 필수 요소가 없으면 중단 (에러 방지)
    if (!modal || !modalBody) {
        console.error("Critical Error: Modal elements not found in HTML. Please check IDs.");
        return;
    }

    let currentIndex = 0;
    let currentBlob = null;

    // ----------------------------------------------------
    // 3. 이벤트 리스너 연결
    // ----------------------------------------------------
    
    // 링크 클릭 이벤트
    document.querySelectorAll('.deliverable-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.stopPropagation();
            e.preventDefault(); // 기본 동작 방지
            
            const key = link.getAttribute('data-key');
            console.log("Clicked:", key); // 클릭 디버깅용

            const targetIndex = fullPlaylist.findIndex(item => item.key === key);
            
            if (targetIndex !== -1) {
                openModal(targetIndex);
            } else {
                console.warn("Matching key not found in config:", key);
                alert("연결된 콘텐츠가 없습니다. (data-key 확인 필요)");
            }
        });
    });

    // 모달 열기 함수
    function openModal(index) {
        currentIndex = index;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';

        // 네비게이션 버튼 UI
        const hasMultiple = fullPlaylist.length > 1;
        if(prevBtn) prevBtn.classList.toggle('hidden', !hasMultiple);
        if(nextBtn) nextBtn.classList.toggle('hidden', !hasMultiple);
        if(counter) counter.classList.toggle('hidden', !hasMultiple);

        loadImage(currentIndex);
        document.addEventListener('keydown', handleKeyNav);
    }

    // 콘텐츠 로드 함수
    async function loadImage(index) {
        const currentItem = fullPlaylist[index];
        if(modalTitle) modalTitle.textContent = currentItem.title;

        // 카운터 계산
        if(counter) {
            const groupItems = fullPlaylist.filter(item => item.key === currentItem.key);
            const localIndex = groupItems.findIndex(item => item === currentItem || (item.url && item.url === currentItem.url));
            counter.innerText = `${localIndex + 1} / ${groupItems.length}`;
        }

        // 초기화
        if(modalImage) modalImage.style.display = 'none';
        if(modalSpinner) modalSpinner.style.display = 'none';
        
        // HTML 컨테이너 초기화
        const existingHtml = document.getElementById('modalHtmlContent');
        if(existingHtml) existingHtml.remove();

        if (currentBlob) URL.revokeObjectURL(currentBlob);

        // 분기 처리
        if (currentItem.type === 'html') {
            const htmlContainer = document.createElement('div');
            htmlContainer.id = 'modalHtmlContent';
            htmlContainer.className = 'w-full h-full overflow-y-auto custom-scrollbar flex flex-col items-center';
            htmlContainer.innerHTML = currentItem.content;
            modalBody.appendChild(htmlContainer);
        } else {
            if(modalSpinner) modalSpinner.style.display = 'block';
            try {
                const res = await fetch(currentItem.url);
                if (!res.ok) throw new Error("Fetch Failed");
                const blob = await res.blob();
                currentBlob = URL.createObjectURL(blob);
                
                if(modalImage) {
                    modalImage.src = currentBlob;
                    modalImage.onload = () => {
                        if(modalSpinner) modalSpinner.style.display = 'none';
                        modalImage.style.display = 'block';
                    };
                }
            } catch (err) {
                console.error(err);
                if(modalSpinner) modalSpinner.innerHTML = "<span class='text-red-500'>Image Not Found</span>";
            }
        }
    }

    // 슬라이드 이동 (Confirm 포함)
    function moveSlide(step) {
        if (fullPlaylist.length <= 1) return;

        let nextIndex = currentIndex + step;
        if (nextIndex < 0) nextIndex = fullPlaylist.length - 1;
        if (nextIndex >= fullPlaylist.length) nextIndex = 0;

        const currentItem = fullPlaylist[currentIndex];
        const nextItem = fullPlaylist[nextIndex];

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
        if(!modal) return;
        modal.classList.remove('active');
        document.body.style.overflow = '';
        document.removeEventListener('keydown', handleKeyNav);
        if (currentBlob) URL.revokeObjectURL(currentBlob);
        
        const existingHtml = document.getElementById('modalHtmlContent');
        if(existingHtml) existingHtml.remove();
    }

    // 버튼 이벤트 연결
    if(prevBtn) prevBtn.onclick = () => moveSlide(-1);
    if(nextBtn) nextBtn.onclick = () => moveSlide(1);
    if(closeBtn) closeBtn.onclick = closeModal;
    if(modal) modal.onclick = (e) => { if (e.target === modal) closeModal(); };

    // ----------------------------------------------------
    // 4. 보안 설정 (우클릭 등 차단)
    // ----------------------------------------------------
    document.addEventListener('contextmenu', e => e.preventDefault());
    document.addEventListener('keydown', e => {
        if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && e.key === 'I')) {
            e.preventDefault();
        }
    });

    // ----------------------------------------------------
    // 5. 애니메이션 Observer
    // ----------------------------------------------------
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
                entry.target.style.opacity = '1';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-fade-in-up').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
});