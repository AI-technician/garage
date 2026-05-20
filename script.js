// 우리동네 화물주차장 데이터 및 인터랙션 스크립트

// 주차장 리스트 데이터
const parkingList = [
    { id: 1, loc: "화도읍 묵현리 396-11", status: "운영중", cap: 73 },
    { id: 2, loc: "화도읍 마석우리 90", status: "운영중", cap: 50 },
    { id: 3, loc: "화도읍 가곡리 277", status: "운영중", cap: 35 },
    { id: 4, loc: "진접읍 부평리 804", status: "운영중", cap: 30 },
    { id: 5, loc: "화도읍 녹촌리 83", status: "운영중", cap: 15 },
    { id: 6, loc: "진접읍 팔야리 437", status: "운영중", cap: 10 }
];

// 주차장 상세 데이터베이스 (요구사항에 맞춰 수용능력 및 주차장 안내 특징 제거)
const parkingDetails = {
    1: {
        id: 1,
        loc: "화도읍 묵현리 396-11",
        status: "운영중",
        region: "남양주시 화도읍",
        photo: "parking1.png",
        contactName: "(주)빅모빌리티",
        contactPhone: "070-4415-5470",
        reserveUrl: "https://truckhelper.co.kr/",
        sizes: [
            { size: "8m 이하", price: "월 220,000원" },
            { size: "8m 초과", price: "월 275,000원" }
        ],
        hasDetail: true
    },
    2: {
        id: 2,
        loc: "화도읍 마석우리 90",
        status: "운영중",
        region: "남양주시 화도읍",
        photo: "parking2.png",
        contactName: "(주)빅모빌리티",
        contactPhone: "070-4415-5470",
        reserveUrl: "https://truckhelper.co.kr/",
        sizes: [
            { size: "8m 이하", price: "월 250,000원" },
            { size: "8m 초과", price: "월 300,000원" }
        ],
        hasDetail: true
    },
    3: {
        id: 3,
        loc: "화도읍 가곡리 277",
        status: "운영중",
        region: "남양주시 화도읍",
        photo: "parking3.png",
        contactName: "(주)빅모빌리티",
        contactPhone: "070-4415-5470",
        reserveUrl: "https://truckhelper.co.kr/",
        sizes: [
            { size: "8m 이하", price: "월 220,000원" },
            { size: "8m 초과", price: "월 275,000원" }
        ],
        hasDetail: true
    },
    4: {
        id: 4,
        loc: "진접읍 부평리 804",
        status: "운영중",
        region: "남양주시 진접읍",
        photo: "parking4.png",
        contactName: "(주)빅모빌리티",
        contactPhone: "070-4415-5470",
        reserveUrl: "https://truckhelper.co.kr/",
        sizes: [
            { size: "7m 이하", price: "월 198,000원" },
            { size: "7m 초과", price: "월 275,000원" }
        ],
        hasDetail: true
    },
    5: {
        id: 5,
        loc: "화도읍 녹촌리 83",
        status: "운영중",
        region: "남양주시 화도읍",
        photo: "parking5.png",
        contactName: "(주)빅모빌리티",
        contactPhone: "070-4415-5470",
        reserveUrl: "https://truckhelper.co.kr/",
        sizes: [
            { size: "8m 이하", price: "월 220,000원" }
        ],
        hasDetail: true
    },
    6: {
        id: 6,
        loc: "진접읍 팔야리 437",
        status: "운영중",
        region: "남양주시 진접읍",
        sizes: [
            { size: "기본 요금", price: "월 275,000원" }
        ],
        hasDetail: false
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // 1. 탭 전환 기능
    initTabs();
    
    // 2. 상세정보 서브메뉴(주차장 선택 리스트) 생성
    renderDetailsMenu();
    
    // 3. 기본 상세 페이지 로드 (첫 번째 주차장)
    renderDetails(1);

    // 4. 지도 iframe 메시지 수신 처리
    window.addEventListener('message', function(event) {
        if (event.data && event.data.action === 'openDetails') {
            openDetails(event.data.id);
        }
    });

    console.log("우리동네 화물주차장 스크립트가 성공적으로 활성화되었습니다.");
});

// 탭 활성화 기능 초기화
function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            
            // 모든 탭 버튼 및 컨텐츠 비활성화
            tabButtons.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // 클릭한 탭 활성화
            btn.classList.add('active');
            const targetElement = document.getElementById(targetTab);
            if (targetElement) {
                targetElement.classList.add('active');
            }
        });
    });
}

// 상세정보 좌측 서브 메뉴 생성
function renderDetailsMenu() {
    const menuContainer = document.getElementById('detailsMenu');
    if (!menuContainer) return;
    
    menuContainer.innerHTML = '';
    
    parkingList.forEach(item => {
        const button = document.createElement('button');
        button.className = 'details-menu-item';
        button.id = `detail-menu-item-${item.id}`;
        button.innerHTML = `
            <span>${item.loc}</span>
            <span class="item-badge">${item.status}</span>
        `;
        
        button.addEventListener('click', () => {
            renderDetails(item.id);
        });
        
        menuContainer.appendChild(button);
    });
}

// 우측 상세 정보 내용 렌더링
function renderDetails(id) {
    const detailsContainer = document.getElementById('detailsMain');
    if (!detailsContainer) return;
    
    // 메뉴 하이라이트 상태 업데이트
    document.querySelectorAll('.details-menu-item').forEach(el => el.classList.remove('active'));
    const activeItem = document.getElementById(`detail-menu-item-${id}`);
    if (activeItem) {
        activeItem.classList.add('active');
    }
    
    const data = parkingDetails[id];
    if (!data) return;
    
    if (data.hasDetail) {
        // 상세 정보가 등록된 주차장의 프리미엄 레이아웃 렌더링
        let priceRowsHtml = '';
        data.sizes.forEach(tier => {
            priceRowsHtml += `
                <tr>
                    <th>${tier.size}</th>
                    <td class="price-cell">${tier.price}</td>
                </tr>
            `;
        });

        detailsContainer.innerHTML = `
            <div class="details-header">
                <div class="details-title">
                    <h3>${data.loc}</h3>
                    <p><i class="fa-solid fa-location-dot"></i> 경기도 ${data.region || '남양주시'}</p>
                </div>
                <span class="badge normal">${data.status}</span>
            </div>
            
            <div class="details-grid">
                <div class="details-left">
                    <div class="photo-card">
                        <div class="photo-wrapper">
                            <img src="${data.photo}" alt="${data.loc} 현장 사진">
                        </div>
                        <div class="photo-caption">
                            <i class="fa-solid fa-camera"></i> 실제 ${data.loc} 화물주차장 현장 전경 사진입니다.
                        </div>
                    </div>
                </div>
                
                <div class="details-right">
                    <div class="info-block-card">
                        <h4><i class="fa-solid fa-won-sign"></i> 월 정기 주차 요금</h4>
                        <table class="details-table">
                            <tbody>
                                ${priceRowsHtml}
                            </tbody>
                        </table>
                    </div>
                    
                    <div class="contact-highlight-card">
                        <div class="contact-company">
                            <i class="fa-solid fa-headset"></i> 예약 및 문의처
                        </div>
                        <div style="font-weight: 600; font-size: 0.95rem; color: var(--text-muted);">
                            상세 정보 안내 및 상담원 연결
                        </div>
                        <div style="font-weight: 700; font-size: 1.15rem; color: var(--text-main); margin-bottom: 2px;">
                            ${data.contactName}
                        </div>
                        <a href="tel:${data.contactPhone.replace(/-/g, '')}" class="contact-phone-link">
                            <i class="fa-solid fa-phone"></i> ${data.contactPhone}
                        </a>
                    </div>
                    
                    <a href="${data.reserveUrl}" target="_blank" class="btn-reserve-cta">
                        <i class="fa-solid fa-calendar-check"></i> 주차장 예약 바로가기 <i class="fa-solid fa-arrow-right" style="font-size: 0.8rem;"></i>
                    </a>
                </div>
            </div>
        `;
    } else {
        // 상세 정보 준비 중인 주차장의 레이아웃 렌더링
        let priceRowsHtml = '';
        data.sizes.forEach(tier => {
            priceRowsHtml += `
                <tr>
                    <th>${tier.size}</th>
                    <td class="price-cell">${tier.price}</td>
                </tr>
            `;
        });

        detailsContainer.innerHTML = `
            <div class="details-header">
                <div class="details-title">
                    <h3>${data.loc}</h3>
                    <p><i class="fa-solid fa-location-dot"></i> 경기도 ${data.region || '남양주시 관내'}</p>
                </div>
                <span class="badge normal">${data.status}</span>
            </div>
            
            <div class="details-grid">
                <div class="details-left">
                    <div class="placeholder-details">
                        <div class="placeholder-icon"><i class="fa-solid fa-camera"></i></div>
                        <h4>현장 사진 및 상세 정보 준비 중</h4>
                        <p>현재 해당 주차장의 실시간 상세 정보(현장 사진, 전용 예약 시스템 등)를 구축 중입니다. 신속히 업데이트하여 제공해 드리겠습니다.</p>
                        <button onclick="focusMap(${data.id})" class="placeholder-btn"><i class="fa-solid fa-map-location-dot"></i> 지도에서 위치 확인하기</button>
                    </div>
                </div>
                
                <div class="details-right">
                    <div class="info-block-card">
                        <h4><i class="fa-solid fa-won-sign"></i> 월 정기 주차 요금</h4>
                        <table class="details-table">
                            <tbody>
                                ${priceRowsHtml}
                            </tbody>
                        </table>
                    </div>
                    
                    <div class="info-block-card">
                        <h4><i class="fa-solid fa-circle-question"></i> 이용 절차 상담</h4>
                        <p class="desc-text" style="margin-bottom: 15px;">이 주차장의 빈자리 확인 및 상세 상담이 필요하신 경우 아래 통합 고객지원실로 문의해 주시기 바랍니다.</p>
                        <div class="contact-highlight-card" style="padding: 18px; gap: 8px;">
                            <div class="contact-company" style="font-size: 1rem;"><i class="fa-solid fa-headset"></i> 남양주시 화물주차 지원부서</div>
                            <a href="tel:07044155470" class="contact-phone-link" style="font-size: 1.3rem;"><i class="fa-solid fa-phone"></i> 070-4415-5470</a>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
}

// 특정 주차장의 상세 탭으로 자동 이동 및 선택
function openDetails(id) {
    // 1. 상세정보 탭 버튼 강제 클릭 유도
    const detailsTabBtn = document.getElementById('detailsTabBtn');
    if (detailsTabBtn) {
        detailsTabBtn.click();
    }
    
    // 2. 해당 주차장 상세 렌더링
    renderDetails(id);
    
    // 3. 탭 섹션으로 매끄러운 스크롤 이동
    const pricingSection = document.getElementById('pricingSection');
    if (pricingSection) {
        const headerHeight = 100;
        const elementPosition = pricingSection.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerHeight;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

// 지도 iframe에 특정 주차장 ID를 전달하여 위치를 이동시키는 함수
function focusMap(id) {
    const mapSection = document.getElementById('mapSection');
    if (mapSection) {
        const headerHeight = 100;
        const elementPosition = mapSection.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerHeight;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }

    const iframe = document.getElementById('mapIframe');
    if (iframe && iframe.contentWindow) {
        iframe.contentWindow.postMessage({ action: 'flyTo', id: id }, '*');
    }
}

// 모바일 햄버거 메뉴 토글
function toggleNav() {
    const navLinks = document.getElementById('navLinks');
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    if (!navLinks || !hamburgerBtn) return;
    navLinks.classList.toggle('open');
    hamburgerBtn.classList.toggle('open');
}

// 모바일 메뉴 닫기 (링크 클릭 시 자동 닫힘)
function closeNav() {
    const navLinks = document.getElementById('navLinks');
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    if (navLinks) navLinks.classList.remove('open');
    if (hamburgerBtn) hamburgerBtn.classList.remove('open');
}
