import { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import AICoachMVP from './components/AICoachMVP';
import Auth from './components/Auth';
import Paywall from './components/Paywall';
import Store from './components/Store';
import About from './components/About';
import Terms from './components/Terms';
import Privacy from './components/Privacy';

interface UserSession {
  email: string;
  isSubscribed: boolean;
}

interface OrderDetail {
  id: string;
  productName: string;
  price: number;
  date: string;
  status: '결제완료' | '배송준비' | '배송중' | '배송완료';
  address: string;
  reviewed?: boolean;
}

function App() {
  const [user, setUser] = useState<UserSession | null>(null);
  const [activeTab, setActiveTab] = useState<'landing' | 'coach' | 'store' | 'paywall' | 'mypage' | 'about' | 'terms' | 'privacy'>('landing');
  const [orders, setOrders] = useState<OrderDetail[]>([]);
  
  // 5대 고도화 신규 상태 정의
  const [points, setPoints] = useState<number>(0);
  const [preRegisterTicket, setPreRegisterTicket] = useState<string>('');
  const [pushNotification, setPushNotification] = useState<{ title: string; body: string } | null>(null);
  const [calendarCompletedDates, setCalendarCompletedDates] = useState<string[]>([
    '2026-06-03', '2026-06-05', '2026-06-09', '2026-06-12'
  ]);
  const [unlockedBadges, setUnlockedBadges] = useState<string[]>(['badge-earth', 'badge-supernova']);

  // 리뷰 작성 중인 주문 ID 상태 관리
  const [reviewingOrderId, setReviewingOrderId] = useState<string | null>(null);
  const [reviewRating, setReviewRating] = useState<number>(5);
  const [reviewText, setReviewText] = useState<string>('');

  // 컴포넌트 마운트 시 데이터 로드 및 5초 뒤 모의 푸시 알림 트리거
  useEffect(() => {
    const savedUser = localStorage.getItem('antigravity_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    const savedOrders = localStorage.getItem('antigravity_orders');
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    } else {
      // 초기 테스터용 모의 주문 이력 생성 (배송 완료 상태로 두어 리뷰 작성을 유도)
      const initialOrders: OrderDetail[] = [
        {
          id: 'ORD-558291',
          productName: '고밀도 얼라인먼트 넌슬립 매트',
          price: 56050,
          date: '2026-06-10',
          status: '배송완료',
          address: '서울시 강남구 역삼동 742',
          reviewed: false
        }
      ];
      setOrders(initialOrders);
      localStorage.setItem('antigravity_orders', JSON.stringify(initialOrders));
    }

    const savedTicket = localStorage.getItem('antigravity_pre_register_ticket');
    if (savedTicket) {
      setPreRegisterTicket(savedTicket);
    }

    const savedPoints = localStorage.getItem('flyalign_points');
    if (savedPoints) {
      setPoints(parseInt(savedPoints));
    } else {
      setPoints(1000); // 웰컴 포인트 지급
      localStorage.setItem('flyalign_points', '1000');
    }

    const savedDates = localStorage.getItem('flyalign_calendar_dates');
    if (savedDates) {
      setCalendarCompletedDates(JSON.parse(savedDates));
    }

    const savedBadges = localStorage.getItem('flyalign_badges');
    if (savedBadges) {
      setUnlockedBadges(JSON.parse(savedBadges));
    }

    // 🪐 리텐션 강화를 위한 5초 뒤 푸시 알림 시뮬레이터 구동
    const pushTimer = setTimeout(() => {
      setPushNotification({
        title: '🪐 FlyAlign 중력 탈출 알림',
        body: '지금 중력에서 완전히 벗어날 시간입니다! 해먹을 랩핑하고 가볍게 몸을 띄워보세요.'
      });

      // 4.5초 뒤 자동 페이드아웃 슬라이드 퇴장
      setTimeout(() => {
        setPushNotification(null);
      }, 4500);
    }, 5000);

    return () => clearTimeout(pushTimer);
  }, []);

  // AI 코치에서 10초 역자세 유지 시 캘린더 자동  UFO 도장 추가 기능용 리스너 연동
  useEffect(() => {
    // 가상의 AI 완성 이벤트를 위해 로컬 스토리지 키 감시
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'flyalign_completed_today' && e.newValue === 'true') {
        const todayStr = new Date().toISOString().split('T')[0];
        if (!calendarCompletedDates.includes(todayStr)) {
          const updatedDates = [...calendarCompletedDates, todayStr];
          setCalendarCompletedDates(updatedDates);
          localStorage.setItem('flyalign_calendar_dates', JSON.stringify(updatedDates));
          
          // 우주선 획득 연동 로직
          const currentBadges = [...unlockedBadges];
          let unlockedAlert = '';

          if (!currentBadges.includes('badge-space')) {
            currentBadges.push('badge-space');
            unlockedAlert += '🎉 업적 획득: [우주 유영 배지]의 잠금이 해제되었습니다!\n';
          }

          if (updatedDates.length >= 10 && !currentBadges.includes('badge-mars')) {
            currentBadges.push('badge-mars');
            unlockedAlert += '☄️ 업적 획득: [화성 개척자 배지]의 잠금이 해제되었습니다!\n';
          }

          if (unlockedAlert) {
            setUnlockedBadges(currentBadges);
            localStorage.setItem('flyalign_badges', JSON.stringify(currentBadges));
            alert(unlockedAlert);
          }
          
          alert('🛸 오늘의 무중력 출석이 완료되었습니다! 캘린더에 우주선 표식이 찍혔습니다.');
        }
        localStorage.removeItem('flyalign_completed_today');
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [calendarCompletedDates, unlockedBadges]);

  const handleLoginSuccess = (email: string) => {
    const savedSubscribed = localStorage.getItem('antigravity_subscribed') === 'true';
    const session: UserSession = { email, isSubscribed: savedSubscribed };
    setUser(session);
    localStorage.setItem('antigravity_user', JSON.stringify(session));
    setActiveTab('landing');
  };

  const handleLogout = () => {
    localStorage.removeItem('antigravity_user');
    setUser(null);
    setActiveTab('landing');
  };

  const handleSubscribeSuccess = () => {
    if (!user) return;
    const updatedUser = { ...user, isSubscribed: true };
    setUser(updatedUser);
    localStorage.setItem('antigravity_user', JSON.stringify(updatedUser));
    localStorage.setItem('antigravity_subscribed', 'true');
  };

  const handleCancelSubscription = () => {
    if (!user) return;
    const updatedUser = { ...user, isSubscribed: false };
    setUser(updatedUser);
    localStorage.setItem('antigravity_user', JSON.stringify(updatedUser));
    localStorage.setItem('antigravity_subscribed', 'false');
  };

  const handleAddOrder = (newOrder: any) => {
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    localStorage.setItem('antigravity_orders', JSON.stringify(updatedOrders));
  };

  const handlePreRegisterSuccess = (ticket: string) => {
    setPreRegisterTicket(ticket);
    localStorage.setItem('antigravity_pre_register_ticket', ticket);
  };

  const handleCancelPreRegister = () => {
    if (confirm('정말 사전 예약을 취소하시겠습니까?\n취소 시 기존 예약 번호와 얼리버드 혜택 정보가 소멸됩니다.')) {
      setPreRegisterTicket('');
      localStorage.removeItem('antigravity_pre_register_ticket');
      alert('사전 예약이 취소되었습니다.');
    }
  };

  // ④ E-commerce 배송지 추적 상태 토글 변경 테스트
  const handleCycleShipmentStatus = (orderId: string) => {
    const statusCycle: ('결제완료' | '배송준비' | '배송중' | '배송완료')[] = [
      '결제완료', '배송준비', '배송중', '배송완료'
    ];

    const updated = orders.map((ord) => {
      if (ord.id === orderId) {
        const nextIdx = (statusCycle.indexOf(ord.status) + 1) % statusCycle.length;
        return { ...ord, status: statusCycle[nextIdx] };
      }
      return ord;
    });

    setOrders(updated);
    localStorage.setItem('antigravity_orders', JSON.stringify(updated));
  };

  // [NEW] 배송 완료된 주문 내역 삭제 헬퍼
  const handleDeleteOrder = (orderId: string) => {
    if (confirm('해당 배송 완료 주문 내역을 목록에서 삭제하시겠습니까?\n삭제 후에는 복구가 불가합니다.')) {
      const updated = orders.filter((ord) => ord.id !== orderId);
      setOrders(updated);
      localStorage.setItem('antigravity_orders', JSON.stringify(updated));
      alert('주문 내역이 영구적으로 삭제되었습니다.');
    }
  };

  // ④ 상품 후기 리뷰 작성 및 1,000p 지급 연동
  const handleSubmitReview = (orderId: string) => {
    if (reviewText.trim().length < 5) {
      alert('소중한 후기를 위해 5자 이상 적어주세요.');
      return;
    }

    const updated = orders.map((ord) => {
      if (ord.id === orderId) {
        return { ...ord, reviewed: true };
      }
      return ord;
    });

    setOrders(updated);
    localStorage.setItem('antigravity_orders', JSON.stringify(updated));

    // 포인트 1,000p 증가
    const newPoints = points + 1000;
    setPoints(newPoints);
    localStorage.setItem('flyalign_points', newPoints.toString());

    // 성공 알림 및 폼 리셋
    alert('✍️ 소중한 후기가 성공적으로 등록되었습니다!\n\n리뷰 보상으로 1,000 포인트가 즉시 지급되었습니다.');
    setReviewingOrderId(null);
    setReviewText('');
    setReviewRating(5);
  };

  // 🛸 달력 날짜 목록 렌더링 헬퍼 (2026년 6월 기준: 6월 1일은 월요일)
  const renderCalendar = () => {
    const daysInMonth = 30;
    const cells = [];

    // 요일 행 출력
    const dayLabels = ['월', '화', '수', '목', '금', '토', '일'];
    
    // 달력 날짜 셀들 매칭
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `2026-06-${day < 10 ? '0' + day : day}`;
      const isCompleted = calendarCompletedDates.includes(dateStr);
      cells.push(
        <div key={day} className={`calendar-cell ${isCompleted ? 'has-ufo' : ''}`}>
          <span style={{ fontSize: '0.75rem', fontWeight: 'bold' }}>{day}</span>
          {isCompleted && <span className="calendar-ufo-icon" title="무중력 요가 완수">🛸</span>}
        </div>
      );
    }
    return (
      <div className="calendar-wrapper">
        <div className="calendar-header">🛸 2026년 6월 무중력 출석부</div>
        <div className="calendar-grid" style={{ marginBottom: '8px' }}>
          {dayLabels.map((lbl, idx) => (
            <div key={idx} className="calendar-day-label">{lbl}</div>
          ))}
        </div>
        <div className="calendar-grid">
          {cells}
        </div>
      </div>
    );
  };

  if (!user) {
    return <Auth onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <>
      {/* 🔔 가상 스마트폰 푸시 알림 배너 */}
      {pushNotification && (
        <div className="push-notification-container">
          <div className="push-notification-card">
            <span className="push-icon">🛸</span>
            <div>
              <h4 className="push-title">{pushNotification.title}</h4>
              <p className="push-body">{pushNotification.body}</p>
            </div>
          </div>
        </div>
      )}

      {/* Global Navigation Bar */}
      <header className="navbar">
        <a href="#" className="logo" onClick={(e) => { e.preventDefault(); setActiveTab('landing'); }}>
          <span className="logo-icon">🪐</span>
          FlyAlign
        </a>
        
        <nav className="nav-links">
          <button
            className={`nav-btn ${activeTab === 'landing' ? 'active' : ''}`}
            onClick={() => setActiveTab('landing')}
          >
            소개 & 사전예약
          </button>
          <button
            className={`nav-btn ${activeTab === 'coach' ? 'active' : ''}`}
            onClick={() => setActiveTab('coach')}
          >
            AI 자세 코치
          </button>
          <button
            className={`nav-btn ${activeTab === 'store' ? 'active' : ''}`}
            onClick={() => setActiveTab('store')}
          >
            공식 스토어
          </button>
          <button
            className={`nav-btn ${activeTab === 'paywall' ? 'active' : ''}`}
            onClick={() => setActiveTab('paywall')}
          >
            구독 멤버십
          </button>
          <button
            className={`nav-btn ${activeTab === 'mypage' ? 'active' : ''}`}
            onClick={() => setActiveTab('mypage')}
          >
            마이페이지
          </button>
        </nav>

        {/* User Session Info & Logout */}
        <div className="user-nav-profile" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', borderRight: '1px solid var(--border-glass)', paddingRight: '1rem' }}>
            👤 {user.email} 
            {user.isSubscribed ? (
              <span style={{ color: 'var(--neon-emerald)', fontWeight: 'bold', marginLeft: '0.5rem' }}>[Premium]</span>
            ) : (
              <span style={{ color: 'var(--text-dark)', marginLeft: '0.5rem' }}>[일반]</span>
            )}
          </span>
          <button 
            onClick={handleLogout}
            style={{
              background: 'transparent',
              border: '1px solid var(--border-glass)',
              color: 'var(--neon-coral)',
              padding: '0.4rem 0.85rem',
              borderRadius: '6px',
              fontSize: '0.8rem',
              cursor: 'pointer',
              transition: 'var(--transition-smooth)'
            }}
          >
            로그아웃
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="main-content">
        {activeTab === 'landing' && (
          <LandingPage 
            preRegisterTicket={preRegisterTicket}
            onPreRegisterSuccess={handlePreRegisterSuccess}
            onNavigateToMyPage={() => setActiveTab('mypage')}
          />
        )}
        {activeTab === 'coach' && (
          <AICoachMVP 
            isSubscribed={user.isSubscribed} 
            onNavigateToPaywall={() => setActiveTab('paywall')} 
          />
        )}
        {activeTab === 'store' && (
          <Store 
            isSubscribed={user.isSubscribed} 
            onAddOrder={handleAddOrder} 
          />
        )}
        {activeTab === 'paywall' && (
          <Paywall 
            isSubscribed={user.isSubscribed} 
            onSubscribeSuccess={handleSubscribeSuccess} 
            onCancelSubscription={handleCancelSubscription} 
          />
        )}
        {activeTab === 'about' && <About />}
        {activeTab === 'terms' && <Terms />}
        {activeTab === 'privacy' && <Privacy />}
        
        {/* 마이페이지 고도화 */}
        {activeTab === 'mypage' && (
          <div className="mypage-container" style={{ padding: '4rem 0' }}>
            <div className="hero-tag" style={{ margin: '0 auto 1rem auto' }}>USER PROFILE</div>
            <h2 className="section-title" style={{ margin: '0 0 1rem 0' }}>마이페이지 및 <span>훈련 대시보드</span></h2>
            
            <div className="mypage-dashboard-grid" style={{ display: 'grid', gridTemplateColumns: '0.8fr 1.2fr', gap: '2rem', marginTop: '3rem', textAlign: 'left' }}>
              
              {/* Left Column: Account Details & Badges */}
              <div className="vision-card" style={{ padding: '2rem', alignItems: 'stretch' }}>
                <h3 className="panel-title" style={{ marginBottom: '1.5rem', paddingBottom: '0.5rem' }}>내 계정 정보</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.25rem' }}>로그인 계정</span>
                      <strong style={{ fontSize: '1.05rem', color: '#fff' }}>{user.email}</strong>
                    </div>
                    {/* ④ 구매 포인트 상시 누적 표시 */}
                    <div style={{ background: 'rgba(0, 240, 255, 0.1)', border: '1px solid var(--neon-cyan)', borderRadius: '8px', padding: '0.5rem 0.85rem', textAlign: 'right' }}>
                      <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', display: 'block' }}>보유 포인트</span>
                      <strong style={{ fontSize: '1rem', color: 'var(--neon-cyan)', fontFamily: 'var(--font-en)' }}>{points.toLocaleString()} P</strong>
                    </div>
                  </div>
                  
                  <div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.25rem' }}>멤버십 등급</span>
                    {user.isSubscribed ? (
                      <span style={{ color: 'var(--neon-emerald)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '1.05rem' }}>
                        Premium 무중력 패스 구독 중 🪐
                      </span>
                    ) : (
                      <span style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '1.05rem' }}>
                        일반 회원 (무료 요금제)
                      </span>
                    )}
                  </div>

                  {/* 사전예약 코드 출력 및 취소 */}
                  <div style={{ borderTop: '1px solid var(--border-glass)', paddingTop: '1rem' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.25rem' }}>🎫 발급된 사전 예약 번호</span>
                    {preRegisterTicket ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginTop: '0.25rem' }}>
                        <strong style={{ fontSize: '1.3rem', color: 'var(--neon-cyan)', fontFamily: 'var(--font-en)', letterSpacing: '1px', textShadow: '0 0 10px rgba(0,240,255,0.3)', display: 'block' }}>
                          {preRegisterTicket}
                        </strong>
                        <button 
                          onClick={handleCancelPreRegister}
                          style={{
                            background: 'rgba(255, 94, 126, 0.08)',
                            border: '1px solid rgba(255, 94, 126, 0.25)',
                            color: 'var(--neon-coral)',
                            padding: '0.35rem 0.65rem',
                            borderRadius: '6px',
                            fontSize: '0.75rem',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            width: 'fit-content',
                            transition: 'var(--transition-smooth)'
                          }}
                          onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--neon-coral)'; e.currentTarget.style.color = '#fff'; }}
                          onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255, 94, 126, 0.08)'; e.currentTarget.style.color = 'var(--neon-coral)'; }}
                        >
                          사전 예약 취소
                        </button>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <span style={{ fontSize: '0.85rem', color: 'var(--text-dark)' }}>등록된 사전 예약번호가 없습니다.</span>
                        <button 
                          onClick={() => setActiveTab('landing')}
                          style={{
                            background: 'transparent',
                            border: '1px dashed var(--neon-cyan)',
                            color: 'var(--neon-cyan)',
                            padding: '0.4rem',
                            borderRadius: '6px',
                            fontSize: '0.75rem',
                            cursor: 'pointer',
                            width: '100%',
                            transition: 'var(--transition-smooth)'
                          }}
                        >
                          사전 예약하러 가기
                        </button>
                      </div>
                    )}
                  </div>

                  {/* ③ 게이미피케이션 업적 배지 세션 */}
                  <div style={{ borderTop: '1px solid var(--border-glass)', paddingTop: '1rem' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.75rem' }}>🏆 우주 탈출 업적 배지</span>
                    <div className="badges-container">
                      <div className={`badge-item ${unlockedBadges.includes('badge-earth') ? 'active' : 'locked'}`} title="3일 연속 운동 달성">
                        <div className="badge-icon-glow">🌍</div>
                        <span className="badge-title">지구 탈출</span>
                        <span className="badge-desc">3일 연속 훈련</span>
                      </div>
                      <div className={`badge-item ${unlockedBadges.includes('badge-space') ? 'active' : 'locked'}`} title="1회 요가 세션 완료">
                        <div className="badge-icon-glow">👨‍🚀</div>
                        <span className="badge-title">우주 유영</span>
                        <span className="badge-desc">1회 완료시 획득</span>
                      </div>
                      <div className={`badge-item ${unlockedBadges.includes('badge-mars') ? 'active' : 'locked'}`} title="누적 출석 10일 돌파">
                        <div className="badge-icon-glow">☄️</div>
                        <span className="badge-title">화성 개척자</span>
                        <span className="badge-desc">누적 출석 10일</span>
                      </div>
                      <div className={`badge-item ${unlockedBadges.includes('badge-supernova') ? 'active' : 'locked'}`} title="자세 정렬 점수 95점 초과">
                        <div className="badge-icon-glow">💥</div>
                        <span className="badge-title">초신성 밸런스</span>
                        <span className="badge-desc">정렬 점수 95점+</span>
                      </div>
                      <div className={`badge-item ${unlockedBadges.includes('badge-blackhole') ? 'active' : 'locked'}`} title="위험 상태 감지 극복 및 복귀">
                        <div className="badge-icon-glow">🕳️</div>
                        <span className="badge-title">블랙홀 생존자</span>
                        <span className="badge-desc">경고 극복 복귀</span>
                      </div>
                      <div className={`badge-item ${unlockedBadges.includes('badge-master') ? 'active' : 'locked'}`} title="역자세 100회 돌파">
                        <div className="badge-icon-glow">🪐</div>
                        <span className="badge-title">무중력 마스터</span>
                        <span className="badge-desc">역자세 100회</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Attendance Calendar & Order shipping state tracking */}
              <div className="vision-card" style={{ padding: '2rem', alignItems: 'stretch' }}>
                <h3 className="panel-title" style={{ marginBottom: '1.5rem', paddingBottom: '0.5rem' }}>
                  <span>훈련 리포트 대시보드</span>
                  <span style={{ fontSize: '0.85rem', fontWeight: 'normal', color: 'var(--text-muted)' }}>누적 운동: {calendarCompletedDates.length}일</span>
                </h3>

                {/* ② 리텐션 통계 박스 */}
                <div className="dashboard-stats-grid">
                  <div className="stat-box">
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>누적 무중력 시간</span>
                    <span className="stat-val">{(calendarCompletedDates.length * 15)}분</span>
                  </div>
                  <div className="stat-box">
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>소모 칼로리</span>
                    <span className="stat-val">{(calendarCompletedDates.length * 140)} kcal</span>
                  </div>
                  <div className="stat-box">
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>주간 출석률</span>
                    <span className="stat-val">{Math.round((calendarCompletedDates.length / 14) * 100)}%</span>
                  </div>
                </div>

                {/* ② 우주선 출석 캘린더 렌더링 */}
                {renderCalendar()}

                {/* ④ E-commerce 배송 단계 추적 및 후기 평점 연동 */}
                <div style={{ marginTop: '2.5rem', borderTop: '1px solid var(--border-glass)', paddingTop: '1.5rem' }}>
                  <h3 className="panel-title" style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>📦 주문 상품 배송 및 리뷰 관리</h3>
                  
                  {orders.length === 0 ? (
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-dark)', textAlign: 'center', padding: '1rem 0' }}>주문 내역이 존재하지 않습니다.</p>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                      {orders.map((ord) => (
                        <div 
                          key={ord.id}
                          style={{
                            background: 'rgba(255,255,255,0.01)',
                            border: '1px solid var(--border-glass)',
                            borderRadius: '12px',
                            padding: '1.25rem'
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                            <div>
                              <span style={{ fontSize: '0.75rem', color: 'var(--text-dark)', fontFamily: 'var(--font-en)' }}>{ord.id} / {ord.date}</span>
                              <h4 style={{ fontSize: '0.95rem', color: '#fff', margin: '0.2rem 0' }}>{ord.productName}</h4>
                              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>주소: {ord.address}</span>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                              <strong style={{ fontSize: '0.95rem', color: '#fff', display: 'block' }}>{ord.price.toLocaleString()}원</strong>
                              
                              {/* ④ 배송 변경 테스트 버튼 추가 */}
                              <button 
                                onClick={() => handleCycleShipmentStatus(ord.id)}
                                style={{
                                  background: 'rgba(255,255,255,0.05)',
                                  border: '1px solid var(--border-glass)',
                                  color: 'var(--text-bright)',
                                  padding: '0.2rem 0.4rem',
                                  borderRadius: '4px',
                                  fontSize: '0.65rem',
                                  marginTop: '0.35rem',
                                  cursor: 'pointer',
                                  marginRight: ord.status === '배송완료' ? '0.35rem' : '0'
                                }}
                              >
                                ⚙️ 배송 단계 변경
                              </button>

                              {/* [NEW] 배송 완료일 때만 삭제 버튼 노출 */}
                              {ord.status === '배송완료' && (
                                <button
                                  onClick={() => handleDeleteOrder(ord.id)}
                                  style={{
                                    background: 'rgba(255, 94, 126, 0.15)',
                                    border: '1px solid rgba(255, 94, 126, 0.35)',
                                    color: 'var(--neon-coral)',
                                    padding: '0.2rem 0.4rem',
                                    borderRadius: '4px',
                                    fontSize: '0.65rem',
                                    marginTop: '0.35rem',
                                    cursor: 'pointer',
                                    fontWeight: 'bold',
                                    transition: 'all 0.2s'
                                  }}
                                >
                                  🗑️ 내역 삭제
                                </button>
                              )}
                            </div>
                          </div>

                          {/* ④ 배송 단계 가시화 프로그레스 바 */}
                          <div className="shipping-progress-wrapper">
                            <div className="shipping-progress-bar">
                              <div className={`shipping-step ${['결제완료', '배송준비', '배송중', '배송완료'].indexOf(ord.status) >= 0 ? 'active' : ''}`}>
                                <span className="shipping-dot"></span>
                                <span className="shipping-label">결제완료</span>
                              </div>
                              <div className={`shipping-step ${['배송준비', '배송중', '배송완료'].indexOf(ord.status) >= 0 ? 'active' : ''}`}>
                                <span className="shipping-dot"></span>
                                <span className="shipping-label">배송준비</span>
                              </div>
                              <div className={`shipping-step ${['배송중', '배송완료'].indexOf(ord.status) >= 0 ? 'active' : ''}`}>
                                <span className="shipping-dot"></span>
                                <span className="shipping-label">배송중</span>
                              </div>
                              <div className={`shipping-step ${ord.status === '배송완료' ? 'active' : ''}`}>
                                <span className="shipping-dot"></span>
                                <span className="shipping-label">배송완료</span>
                              </div>
                            </div>
                          </div>

                          {/* ④ 배송완료 시 후기 평점 및 포인트 적립 폼 */}
                          {ord.status === '배송완료' && (
                            <div style={{ marginTop: '1rem' }}>
                              {!ord.reviewed ? (
                                reviewingOrderId !== ord.id ? (
                                  <button
                                    onClick={() => {
                                      setReviewingOrderId(ord.id);
                                      setReviewRating(5);
                                      setReviewText('');
                                    }}
                                    className="start-camera-btn"
                                    style={{
                                      width: '100%',
                                      padding: '0.45rem',
                                      fontSize: '0.8rem',
                                      background: 'transparent',
                                      border: '1px solid var(--neon-emerald)',
                                      color: 'var(--neon-emerald)',
                                      boxShadow: 'none'
                                    }}
                                  >
                                    ✍️ 구매 후기 작성하고 1,000 P 적립 받기
                                  </button>
                                ) : (
                                  <div className="review-form-box">
                                    <div className="review-form-title">✍️ 프리미엄 기어 솔직 평점</div>
                                    <div className="review-stars-group">
                                      {[1, 2, 3, 4, 5].map((star) => (
                                        <button 
                                          key={star} 
                                          type="button" 
                                          className={`star-input-btn ${reviewRating >= star ? 'active' : ''}`}
                                          onClick={() => setReviewRating(star)}
                                        >
                                          ★
                                        </button>
                                      ))}
                                    </div>
                                    <textarea
                                      className="review-input-textarea"
                                      placeholder="기어 사용 후기를 5자 이상 적어주세요! (포인트 1,000p 즉시 적립)"
                                      value={reviewText}
                                      onChange={(e) => setReviewText(e.target.value)}
                                    />
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                      <button 
                                        type="button" 
                                        className="start-camera-btn" 
                                        onClick={() => handleSubmitReview(ord.id)}
                                        style={{ flex: 1, padding: '0.4rem', fontSize: '0.75rem' }}
                                      >
                                        작성 완료
                                      </button>
                                      <button 
                                        type="button" 
                                        className="start-camera-btn" 
                                        onClick={() => setReviewingOrderId(null)}
                                        style={{ background: 'transparent', border: '1px solid var(--border-glass)', color: '#fff', boxShadow: 'none', padding: '0.4rem', fontSize: '0.75rem' }}
                                      >
                                        취소
                                      </button>
                                    </div>
                                  </div>
                                )
                              ) : (
                                <div style={{
                                  background: 'rgba(0, 255, 136, 0.05)',
                                  border: '1px solid rgba(0, 255, 136, 0.2)',
                                  borderRadius: '6px',
                                  padding: '0.5rem',
                                  fontSize: '0.8rem',
                                  color: 'var(--neon-emerald)',
                                  textAlign: 'center'
                                }}>
                                  ✅ 리뷰 적립 완료 (+1,000 P 지급됨)
                                </div>
                              )}
                            </div>
                          )}

                        </div>
                      ))}
                    </div>
                  )}

                </div>

              </div>

            </div>
          </div>
        )}
      </main>

      {/* Global Footer */}
      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#" className="logo" style={{ fontSize: '1.25rem' }}>
              <span className="logo-icon">🪐</span>
              FlyAlign
            </a>
            <p className="footer-brand-desc">
              AR 기반 실시간 3D 모션 매칭 기술로 해먹 및 인버전 트레이닝을 더 안전하게 즐기는 미래형 피트니스 코칭 플랫폼입니다.
            </p>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">서비스</h4>
            <ul className="footer-links">
              <li className="footer-link-item"><a href="#" onClick={(e) => { e.preventDefault(); setActiveTab('landing'); }}>서비스 소개</a></li>
              <li className="footer-link-item"><a href="#" onClick={(e) => { e.preventDefault(); setActiveTab('coach'); }}>AI 실시간 코치</a></li>
              <li className="footer-link-item"><a href="#" onClick={(e) => { e.preventDefault(); setActiveTab('store'); }}>공식 스토어</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">자체 기어 (PB)</h4>
            <ul className="footer-links">
              <li className="footer-link-item"><a href="#" onClick={(e) => { e.preventDefault(); setActiveTab('store'); }}>안전 해먹</a></li>
              <li className="footer-link-item"><a href="#" onClick={(e) => { e.preventDefault(); setActiveTab('store'); }}>넌슬립 매트</a></li>
              <li className="footer-link-item"><a href="#" onClick={(e) => { e.preventDefault(); setActiveTab('store'); }}>온열 마사지기</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">회사 정보</h4>
            <ul className="footer-links">
              <li className="footer-link-item"><a href="#" onClick={(e) => { e.preventDefault(); setActiveTab('about'); window.scrollTo(0,0); }}>회사 소개</a></li>
              <li className="footer-link-item"><a href="#" onClick={(e) => { e.preventDefault(); setActiveTab('terms'); window.scrollTo(0,0); }}>이용약관</a></li>
              <li className="footer-link-item"><a href="#" onClick={(e) => { e.preventDefault(); setActiveTab('privacy'); window.scrollTo(0,0); }}>개인정보처리방침</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">
            &copy; {new Date().getFullYear()} FlyAlign AI Technologies Inc. All rights reserved.
          </p>
          <div className="sns-links">
            <a href="#" className="sns-icon" title="Instagram" onClick={(e) => { e.preventDefault(); alert('인스타그램 공식 계정이 오픈 준비 중입니다.'); }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a href="#" className="sns-icon" title="YouTube" onClick={(e) => { e.preventDefault(); alert('유튜브 공식 채널이 준비 중입니다.'); }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" />
                <polygon points="10 15 15 12 10 9" />
              </svg>
            </a>
            <a href="#" className="sns-icon" title="Twitter" onClick={(e) => { e.preventDefault(); alert('트위터 공식 계정이 오픈 준비 중입니다.'); }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
