document.addEventListener('DOMContentLoaded', () => {
    // 1. Header Scroll Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Toggle icon classes if FontAwesome is loaded
            const icon = menuToggle.querySelector('i');
            if (icon) {
                if (icon.classList.contains('fa-bars')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-xmark');
                } else {
                    icon.classList.remove('fa-xmark');
                    icon.classList.add('fa-bars');
                }
            }
        });

        // Close menu on click of nav link (mobile)
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-xmark');
                    icon.classList.add('fa-bars');
                }
            });
        });
    }

    // 3. Active Nav Link on Scroll
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').slice(1) === current) {
                item.classList.add('active');
            }
        });
    });

    // 4. BMI Calculator
    const bmiForm = document.getElementById('bmiForm');
    const heightInput = document.getElementById('bmiHeight');
    const weightInput = document.getElementById('bmiWeight');
    const bmiResults = document.getElementById('bmiResults');
    const bmiNumber = document.getElementById('bmiNumber');
    const bmiStatus = document.getElementById('bmiStatus');
    const bmiDesc = document.getElementById('bmiDesc');
    const bmiGauge = document.getElementById('bmiGauge');
    const tableRows = document.querySelectorAll('.bmi-table-row');

    if (bmiForm) {
        bmiForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const height = parseFloat(heightInput.value);
            const weight = parseFloat(weightInput.value);

            if (isNaN(height) || isNaN(weight) || height <= 0 || weight <= 0) {
                alert('올바른 키와 몸무게를 입력해주세요.');
                return;
            }

            // Calculate BMI (height is in cm, weight in kg)
            const heightInMeters = height / 100;
            const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(1);

            // Determine status and description
            let status = '';
            let description = '';
            let color = '';
            let gaugePercent = 0;
            let activeRowIdx = 0;

            if (bmi < 18.5) {
                status = '저체중 (Underweight)';
                description = '건강을 위해 균형 잡힌 영양 섭취와 근력 운동이 필요합니다.';
                color = '#3498db'; // blue
                gaugePercent = 20;
                activeRowIdx = 0;
            } else if (bmi >= 18.5 && bmi < 24.9) {
                status = '정상 체중 (Normal)';
                description = '아주 훌륭합니다! 꾸준한 운동과 식단으로 지금의 건강한 상태를 유지해 보세요.';
                color = '#e2fd52'; // neon lime
                gaugePercent = 50;
                activeRowIdx = 1;
            } else if (bmi >= 25.0 && bmi < 29.9) {
                status = '과체중 (Overweight)';
                description = '적절한 유산소 운동과 식습관 조절을 통해 체중 관리를 권장합니다.';
                color = '#f39c12'; // orange
                gaugePercent = 75;
                activeRowIdx = 2;
            } else {
                status = '비만 (Obese)';
                description = '건강을 위해 전문가의 트레이닝 지도를 받거나 체계적인 다이어트를 추천합니다.';
                color = '#e74c3c'; // red
                gaugePercent = 95;
                activeRowIdx = 3;
            }

            // Display Results
            bmiNumber.innerText = bmi;
            bmiStatus.innerText = status;
            bmiStatus.style.color = color;
            bmiDesc.innerText = description;
            
            // Show result box
            bmiResults.style.display = 'block';
            
            // Animate gauge bar
            setTimeout(() => {
                bmiGauge.style.width = `${gaugePercent}%`;
                bmiGauge.style.backgroundColor = color;
            }, 50);

            // Highlight table row
            tableRows.forEach((row, idx) => {
                if (idx === activeRowIdx) {
                    row.classList.add('active');
                } else {
                    row.classList.remove('active');
                }
            });

            // Smooth scroll to results
            bmiResults.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
    }

    // 5. Pricing Toggle (Monthly vs Annual)
    const pricingSwitch = document.getElementById('pricingSwitch');
    const planToggleLabelM = document.getElementById('planToggleM');
    const planToggleLabelA = document.getElementById('planToggleA');
    const priceBasic = document.getElementById('priceBasic');
    const pricePremium = document.getElementById('pricePremium');

    // Prices
    const prices = {
        basic: { monthly: 39000, annual: 31200 }, // annual is 31,200/mo (approx 20% discount)
        premium: { monthly: 79000, annual: 63200 }
    };

    function updatePrices(isAnnual) {
        if (isAnnual) {
            priceBasic.innerText = prices.basic.annual.toLocaleString();
            pricePremium.innerText = prices.premium.annual.toLocaleString();
            pricingSwitch.classList.add('checked');
            planToggleLabelA.classList.add('active');
            planToggleLabelM.classList.remove('active');
        } else {
            priceBasic.innerText = prices.basic.monthly.toLocaleString();
            pricePremium.innerText = prices.premium.monthly.toLocaleString();
            pricingSwitch.classList.remove('checked');
            planToggleLabelM.classList.add('active');
            planToggleLabelA.classList.remove('active');
        }
    }

    if (pricingSwitch) {
        let isAnnual = false;
        
        pricingSwitch.addEventListener('click', () => {
            isAnnual = !isAnnual;
            updatePrices(isAnnual);
        });

        planToggleLabelM.addEventListener('click', () => {
            isAnnual = false;
            updatePrices(isAnnual);
        });

        planToggleLabelA.addEventListener('click', () => {
            isAnnual = true;
            updatePrices(isAnnual);
        });
    }

    // 5.5 PT Goal Selection Modal
    const ptLearnMoreBtn = document.getElementById('ptLearnMoreBtn');
    const ptModal = document.getElementById('ptModal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');

    if (ptLearnMoreBtn && ptModal) {
        ptLearnMoreBtn.addEventListener('click', () => {
            ptModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // prevent background scrolling
        });

        const closeModal = () => {
            ptModal.classList.remove('active');
            document.body.style.overflow = ''; // restore background scrolling
        };

        if (modalCloseBtn) {
            modalCloseBtn.addEventListener('click', closeModal);
        }

        // Close modal on click outside modal content
        ptModal.addEventListener('click', (e) => {
            if (e.target === ptModal) {
                closeModal();
            }
        });

        // Close modal on options click
        ptModal.querySelectorAll('.modal-option-card').forEach(card => {
            card.addEventListener('click', () => {
                closeModal();
            });
        });
    }

    // 5.8 Anonymous Inquiry Board
    const inquiryForm = document.getElementById('inquiryForm');
    const nicknameInput = document.getElementById('inquiryNickname');
    const refreshNicknameBtn = document.getElementById('refreshNicknameBtn');
    const contentTextarea = document.getElementById('inquiryContent');
    const charCounter = document.getElementById('charCounter');
    const passwordInput = document.getElementById('inquiryPassword');
    
    const adminToggleBtn = document.getElementById('adminToggleBtn');
    const filterTabs = document.querySelectorAll('.filter-tab');
    const inquiryList = document.getElementById('inquiryList');
    const emptyState = document.getElementById('emptyState');
    
    const defaultInquiries = [
        {
            id: 'demo-1',
            category: 'question',
            nickname: '쇠질하는 요정 24',
            content: 'GX 프로그램(스피닝, 필라테스) 예약은 어디서 하나요? 데스크 문의만 가능한가요?',
            password: '0000',
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
            reply: '안녕하세요! PULSE FITNESS입니다. GX 프로그램은 안내 데스크 및 공식 예약 시스템에서 수업 24시간 전부터 신청하실 수 있습니다.'
        },
        {
            id: 'demo-2',
            category: 'suggestion',
            nickname: '근손실 방지 보스 99',
            content: '파워렉 기구가 너무 인기가 많아서 저녁 시간대에 대기가 기네요! 렉 1대만 더 확충해주시면 감사하겠습니다 🔥',
            password: '0000',
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
            reply: '소중한 의견 감사드립니다! 회원님들의 쾌적한 운동 환경을 위해 추가 프리웨이트 기구 입고를 긍정적으로 검토 중입니다.'
        },
        {
            id: 'demo-3',
            category: 'praise',
            nickname: '득근하는 유망주 15',
            content: '트레이너 선생님들이 친절하게 기구 사용법 알려주셔서 초보자도 부담 없이 운동할 수 있어 너무 좋아요!',
            password: '0000',
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
            reply: null
        }
    ];

    let inquiries = JSON.parse(localStorage.getItem('pulse_inquiries'));
    if (!inquiries || !Array.isArray(inquiries) || inquiries.length === 0) {
        inquiries = defaultInquiries;
        localStorage.setItem('pulse_inquiries', JSON.stringify(inquiries));
    }
    let currentFilter = 'all';
    let isAdminMode = false;

    // Nickname Generators
    const nicknameAdjectives = [
        '근손실 방지', '득근하는', '땀흘리는', '쇠질하는', '벌크업하는', 
        '데피니션', '다이어트', '스쿼트', '런닝머신', '프로틴', 
        '바벨', '덤벨', '벤치프레스', '인바디', '헬창', '피지컬'
    ];
    const nicknameNouns = [
        '코치', '요정', '마스터', '빌런', '전사', '대장', '사도', 
        '유망주', '매니아', '원정대', '꿈나무', '호랑이', '독수리', 
        '보스', '수련생'
    ];

    function generateRandomNickname() {
        const adj = nicknameAdjectives[Math.floor(Math.random() * nicknameAdjectives.length)];
        const noun = nicknameNouns[Math.floor(Math.random() * nicknameNouns.length)];
        const randomNum = Math.floor(Math.random() * 90) + 10; // 10 ~ 99
        return `${adj} ${noun} ${randomNum}`;
    }

    if (nicknameInput) {
        nicknameInput.value = generateRandomNickname();
    }

    if (refreshNicknameBtn && nicknameInput) {
        refreshNicknameBtn.addEventListener('click', () => {
            nicknameInput.value = generateRandomNickname();
            // Simple animation
            const icon = refreshNicknameBtn.querySelector('i');
            if (icon) {
                icon.style.transition = 'transform 0.5s ease';
                icon.style.transform = 'rotate(360deg)';
                setTimeout(() => {
                    icon.style.transform = '';
                    icon.style.transition = '';
                }, 500);
            }
        });
    }

    // Character counter
    if (contentTextarea && charCounter) {
        contentTextarea.addEventListener('input', () => {
            const length = contentTextarea.value.length;
            charCounter.innerText = `${length} / 300자`;
        });
    }

    // Time ago formatter
    function timeAgo(dateString) {
        const date = new Date(dateString);
        const now = new Date();
        const diffMs = now - date;
        const diffMins = Math.floor(diffMs / (1000 * 60));
        const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
        const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

        if (diffMins < 1) return '방금 전';
        if (diffMins < 60) return `${diffMins}분 전`;
        if (diffHours < 24) return `${diffHours}시간 전`;
        if (diffDays < 7) return `${diffDays}일 전`;
        return date.toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' });
    }

    // Render Inquiries Feed
    function renderInquiries() {
        if (!inquiryList) return;

        // Filter inquiries
        const filtered = inquiries.filter(item => {
            if (currentFilter === 'all') return true;
            return item.category === currentFilter;
        });

        // Toggle Empty State
        if (filtered.length === 0) {
            emptyState.style.display = 'flex';
            inquiryList.innerHTML = '';
            return;
        } else {
            emptyState.style.display = 'none';
        }

        // Generate HTML
        inquiryList.innerHTML = filtered.map(item => {
            let categoryName = '';
            switch(item.category) {
                case 'question': categoryName = '질문 ❓'; break;
                case 'suggestion': categoryName = '건의 사항 💡'; break;
                case 'praise': categoryName = '칭찬/응원 🎉'; break;
                default: categoryName = '기타 💬';
            }

            const hasReply = item.reply && item.reply.trim() !== '';
            
            return `
                <div class="inquiry-card" data-id="${item.id}">
                    <button class="btn-delete-inquiry" data-action="delete" title="삭제하기">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                    
                    <div class="inquiry-card-header">
                        <span class="inquiry-badge ${item.category}">${categoryName}</span>
                        <span class="inquiry-author">${item.nickname}</span>
                        <span class="inquiry-time">${timeAgo(item.createdAt)}</span>
                    </div>
                    
                    <div class="inquiry-body">${escapeHTML(item.content)}</div>
                    
                    ${hasReply ? `
                        <div class="admin-reply-box">
                            <div class="admin-reply-header">
                                <span class="admin-reply-title">
                                    <i class="fa-solid fa-circle-check"></i> PULSE FITNESS 답변
                                </span>
                                ${isAdminMode ? `
                                    <button class="btn-delete-reply" data-action="delete-reply" title="답변 삭제">
                                        <i class="fa-solid fa-trash"></i>
                                    </button>
                                ` : ''}
                            </div>
                            <div class="admin-reply-body">${escapeHTML(item.reply)}</div>
                        </div>
                    ` : ''}
                    
                    ${isAdminMode && !hasReply ? `
                        <div class="admin-action-area">
                            <button class="btn-reply-toggle" data-action="toggle-reply-form">
                                <i class="fa-solid fa-reply"></i> 답변 달기
                            </button>
                            <div class="admin-reply-form" style="display: none;">
                                <textarea placeholder="관리자 답변을 작성하세요..."></textarea>
                                <div class="admin-form-btns">
                                    <button class="btn-admin-cancel" data-action="cancel-reply">취소</button>
                                    <button class="btn-admin-submit" data-action="submit-reply">답글 등록</button>
                                </div>
                            </div>
                        </div>
                    ` : ''}
                </div>
            `;
        }).join('');
    }

    // Helper to escape HTML tags to prevent XSS
    function escapeHTML(str) {
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    // Auto Reply Generator based on answer.md rules
    function generateAutoReply(content) {
        const text = content.toLowerCase();
        
        // 1. Operating hours
        if (text.includes('운영시간') || text.includes('운영 시간') || text.includes('영업시간') || text.includes('영업 시간') || text.includes('몇시') || text.includes('몇 시') || text.includes('오픈') || text.includes('마감') || text.includes('휴무') || text.includes('시간')) {
            return '운영시간은 평일 오전 7시 ~ 오후 10시까지 입니다.';
        }
        
        // 4. PT (Check PT before general price/membership if PT specific)
        if (text.includes('pt') || text.includes('피티') || text.includes('퍼스널') || text.includes('트레이닝') || text.includes('1:1') || text.includes('일대일')) {
            return 'PT에 관련된 내용은 지점 와서 상담하시면 됩니다.';
        }

        // 2. Pricing & Membership
        if (text.includes('가격') || text.includes('요금') || text.includes('비용') || text.includes('얼마') || text.includes('멤버십') || text.includes('수강료') || text.includes('플랜')) {
            return '저희 멤버십 플랜 가격은 BASIC PLAN은 월 39,000원, PREMIUM VIP는 월 79,000원입니다. (연간 결제 시 20% 할인 혜택이 적용됩니다.)';
        }
        
        // 3. Locker & Shower room
        if (text.includes('락커') || text.includes('사물함') || text.includes('샤워') || text.includes('샤워실') || text.includes('수건') || text.includes('타올')) {
            return 'BASIC 및 PREMIUM 멤버십 회원 모두 최고급 샤워실과 락커를 무제한으로 이용하실 수 있습니다. (PREMIUM VIP 회원에게는 개인 락커 및 타올이 무료로 제공됩니다.)';
        }

        // 5. Default / Other questions
        return '죄송합니다. 금방 답변 드리겠습니다.';
    }

    // Handle Form Submit
    if (inquiryForm) {
        inquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const category = inquiryForm.querySelector('input[name="inquiryCategory"]:checked').value;
            const nickname = nicknameInput.value.trim();
            const content = contentTextarea.value.trim();
            const password = passwordInput.value.trim();

            if (!nickname || !content || !password) {
                alert('모든 필드를 입력해 주세요.');
                return;
            }

            if (!/^\d{4}$/.test(password)) {
                alert('비밀번호는 숫자 4자리로 입력해야 합니다.');
                return;
            }

            const autoReply = generateAutoReply(content);

            const newInquiry = {
                id: Date.now().toString(),
                category,
                nickname,
                content,
                password,
                createdAt: new Date().toISOString(),
                reply: autoReply
            };

            inquiries.unshift(newInquiry);
            localStorage.setItem('pulse_inquiries', JSON.stringify(inquiries));

            // Reset and refresh
            contentTextarea.value = '';
            passwordInput.value = '';
            if (charCounter) charCounter.innerText = '0 / 300자';
            nicknameInput.value = generateRandomNickname();

            // Re-render feed
            renderInquiries();
            
            // Highlight the new post
            const listWrapper = document.getElementById('inquiryListWrapper');
            if (listWrapper) {
                listWrapper.scrollTop = 0;
            }
        });
    }

    // Handle Clicks inside Inquiry Feed (Delete / Admin action)
    if (inquiryList) {
        inquiryList.addEventListener('click', (e) => {
            const button = e.target.closest('button') || e.target.closest('.btn-reply-toggle');
            if (!button) return;

            const card = button.closest('.inquiry-card');
            if (!card) return;

            const inquiryId = card.getAttribute('data-id');
            const inquiryIndex = inquiries.findIndex(item => item.id === inquiryId);
            if (inquiryIndex === -1) return;

            const action = button.getAttribute('data-action');

            if (action === 'delete') {
                // Delete Inquiry
                const inputPin = prompt('문의 작성 시 설정한 4자리 비밀번호를 입력하세요:');
                if (inputPin === null) return; // Cancelled

                if (inquiries[inquiryIndex].password === inputPin) {
                    if (confirm('이 문의를 삭제하시겠습니까?')) {
                        inquiries.splice(inquiryIndex, 1);
                        localStorage.setItem('pulse_inquiries', JSON.stringify(inquiries));
                        renderInquiries();
                    }
                } else {
                    alert('비밀번호가 일치하지 않습니다.');
                }
            } 
            else if (action === 'delete-reply') {
                // Delete Admin Reply
                if (confirm('등록된 답변을 삭제하시겠습니까?')) {
                    inquiries[inquiryIndex].reply = null;
                    localStorage.setItem('pulse_inquiries', JSON.stringify(inquiries));
                    renderInquiries();
                }
            } 
            else if (action === 'toggle-reply-form') {
                // Toggle inline reply form
                const form = card.querySelector('.admin-reply-form');
                if (form) {
                    form.style.display = form.style.display === 'none' ? 'flex' : 'none';
                    button.style.display = form.style.display === 'none' ? 'flex' : 'none';
                }
            } 
            else if (action === 'cancel-reply') {
                // Cancel inline reply
                const form = card.querySelector('.admin-reply-form');
                const toggleBtn = card.querySelector('.btn-reply-toggle');
                if (form && toggleBtn) {
                    form.style.display = 'none';
                    toggleBtn.style.display = 'flex';
                    form.querySelector('textarea').value = '';
                }
            } 
            else if (action === 'submit-reply') {
                // Submit reply
                const form = card.querySelector('.admin-reply-form');
                const replyText = form.querySelector('textarea').value.trim();

                if (!replyText) {
                    alert('답변 내용을 입력해 주세요.');
                    return;
                }

                inquiries[inquiryIndex].reply = replyText;
                localStorage.setItem('pulse_inquiries', JSON.stringify(inquiries));
                renderInquiries();
            }
        });
    }

    // Category Tabs filtering
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentFilter = tab.getAttribute('data-filter');
            renderInquiries();
        });
    });

    // Admin Mode toggle
    if (adminToggleBtn) {
        adminToggleBtn.addEventListener('click', () => {
            isAdminMode = !isAdminMode;
            if (isAdminMode) {
                adminToggleBtn.classList.add('active');
                adminToggleBtn.querySelector('span').innerText = '관리자 모드 ON';
            } else {
                adminToggleBtn.classList.remove('active');
                adminToggleBtn.querySelector('span').innerText = '관리자 모드';
            }
            renderInquiries();
        });
    }

    // Initial render
    renderInquiries();

    // 6. Scroll Reveal Effect
    const revealElements = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        const triggerBottom = (window.innerHeight / 5) * 4;

        revealElements.forEach(el => {
            const elTop = el.getBoundingClientRect().top;
            if (elTop < triggerBottom) {
                el.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    // Initial run
    revealOnScroll();
});
