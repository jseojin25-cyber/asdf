import { useState } from 'react';

interface LandingPageProps {
  preRegisterTicket: string;
  onPreRegisterSuccess: (ticket: string) => void;
  onNavigateToMyPage: () => void;
}

export default function LandingPage({ preRegisterTicket, onPreRegisterSuccess, onNavigateToMyPage }: LandingPageProps) {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      alert('올바른 이메일 주소를 입력해 주세요.');
      return;
    }

    setIsLoading(true);

    // 가상의 API 호출 처리 (800ms 대기)
    setTimeout(() => {
      const generatedTicket = 'FL-' + Math.floor(10000 + Math.random() * 90000);
      onPreRegisterSuccess(generatedTicket);
      setIsLoading(false);
    }, 800);
  };

  const handleProductAction = (productName: string) => {
    alert(`[${productName}] 사전 예약 상품 알림\n\n사전 예약 회원님들께는 정식 론칭 시 20% 추가 할인 혜택과 전용 쿠폰이 발송됩니다!`);
  };

  return (
    <div className="landing-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-tag">FlyAlign : 플라이얼라인</div>
          <h1 className="hero-title" style={{ fontSize: '3.1rem' }}>
            당신의 방을 가장 안전한<br />
            <span>무중력 스튜디오</span>로
          </h1>
          <p className="hero-desc">
            <strong>스마트폰 카메라 하나로 내 방을 가장 안전한 무중력 플라잉 요가 스튜디오로 만들어주는 AI 코치</strong><br /><br />
            온디바이스 AI 3D 관절 매칭 기술로 해먹과 인버전(거꾸리) 운동 자세를 안전하게 교정받으세요. 
            척추의 압박을 완전 해소해 주는 1:1 홈코칭 헬스케어 서비스입니다.
          </p>

          <div className="pre-register-container">
            {!preRegisterTicket ? (
              <form className="pre-register-form" onSubmit={handleRegisterSubmit}>
                <input
                  type="email"
                  placeholder="이메일 주소를 입력하세요"
                  className="email-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={isLoading}
                />
                <button type="submit" className="submit-btn" disabled={isLoading}>
                  {isLoading ? '등록 중...' : '사전 예약하기'}
                </button>
              </form>
            ) : (
              <div className="success-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
                <h4 className="success-title">🎉 사전 예약이 완료되었습니다!</h4>
                <p className="success-desc" style={{ marginBottom: '0.5rem' }}>
                  런칭 소식 및 얼리버드 혜택 정보를 이메일로 보내드립니다.
                </p>
                <div style={{
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid var(--border-glass)',
                  borderRadius: '8px',
                  padding: '0.75rem 1rem',
                  fontSize: '0.85rem',
                  color: 'var(--text-muted)',
                  textAlign: 'center',
                  width: '100%'
                }}>
                  🏷️ 발급된 예약번호는 <strong>[마이페이지]</strong>에서 확인하실 수 있습니다.
                </div>
                <button 
                  onClick={onNavigateToMyPage}
                  className="start-camera-btn"
                  style={{
                    padding: '0.5rem 1.25rem',
                    fontSize: '0.85rem',
                    marginTop: '0.5rem',
                    background: 'transparent',
                    border: '1px solid var(--neon-cyan)',
                    color: 'var(--neon-cyan)',
                    boxShadow: 'none'
                  }}
                >
                  마이페이지로 이동
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Hero Visual Mockup */}
        <div className="hero-visual">
          <div className="mockup-container">
            <div className="mockup-screen">
              <div className="stars">
                <svg width="100%" height="100%">
                  <circle cx="20%" cy="15%" r="1" fill="#fff" opacity="0.6" />
                  <circle cx="80%" cy="25%" r="1.5" fill="#fff" opacity="0.8" />
                  <circle cx="35%" cy="75%" r="1" fill="#00f0ff" opacity="0.5" />
                  <circle cx="70%" cy="60%" r="2" fill="#a855f7" opacity="0.4" />
                </svg>
              </div>

              <div className="mockup-inversion-badge">
                무중력 상태 진입! (자세 유지 중)
              </div>

              <div className="mockup-scanner"></div>

              <svg viewBox="0 0 200 400" className="mockup-pose-svg">
                <line x1="80" y1="0" x2="80" y2="30" stroke="#444" strokeWidth="2" />
                <line x1="120" y1="0" x2="120" y2="30" stroke="#444" strokeWidth="2" />
                <path d="M 70 30 Q 100 35 130 30" fill="none" stroke="#222" strokeWidth="3" />

                <path d="M 80 30 L 95 180" className="hammock-line" />
                <path d="M 120 30 L 105 180" className="hammock-line" />
                <path d="M 90 180 C 85 240, 115 240, 110 180" fill="none" stroke="#a855f7" strokeWidth="8" opacity="0.6" />

                <g className="silhouette">
                  <path d="M 100 210 L 85 140 L 75 90" />
                  <path d="M 100 210 L 115 140 L 125 100" />
                  <path d="M 100 210 L 100 270" />
                  <path d="M 90 270 L 75 320" />
                  <path d="M 110 270 L 125 320" />
                  <path d="M 100 270 L 100 290" />
                  <circle cx="100" cy="305" r="14" />
                </g>

                <g>
                  <line x1="90" y1="270" x2="110" y2="270" className="skeleton-line" />
                  <line x1="95" y1="210" x2="105" y2="210" className="skeleton-line" />
                  <line x1="100" y1="270" x2="100" y2="210" className="skeleton-line" />
                  <line x1="95" y1="210" x2="85" y2="140" className="skeleton-line" />
                  <line x1="105" y1="210" x2="115" y2="140" className="skeleton-line" />
                  <line x1="85" y1="140" x2="75" y2="90" className="skeleton-line" />
                  <line x1="115" y1="140" x2="125" y2="100" className="skeleton-line" />

                  <circle cx="90" cy="270" className="skeleton-point" />
                  <circle cx="110" cy="270" className="skeleton-point" />
                  <circle cx="95" cy="210" className="skeleton-point" />
                  <circle cx="105" cy="210" className="skeleton-point" />
                  <circle cx="85" cy="140" className="skeleton-point" />
                  <circle cx="115" cy="140" className="skeleton-point" />
                  <circle cx="75" cy="90" className="skeleton-point" />
                  <circle cx="125" cy="100" className="skeleton-point" />
                </g>
              </svg>

              <div style={{ position: 'absolute', bottom: '25px', left: '20px', display: 'flex', flexDirection: 'column', gap: '4px', zIndex: 5, textAlign: 'left' }}>
                <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontFamily: 'var(--font-en)' }}>SKELETON TRACKING</span>
                <span style={{ fontSize: '0.9rem', color: '#fff', fontWeight: 'bold', fontFamily: 'var(--font-en)' }}>FPS: 60 / CONF: 99%</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features Section */}
      <h2 className="section-title">핵심 <span>AI 기술 및 기능</span></h2>
      <section className="features-grid">
        <div className="feature-card">
          <div className="feature-icon-wrapper">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M8 12h8" />
              <path d="M12 8v8" />
            </svg>
          </div>
          <h3 className="feature-card-title">3D 모션 인식</h3>
          <p className="feature-card-desc">
            스마트폰 카메라 및 웹캠 촬영만으로 온디바이스 AI가 어깨, 골반, 무릎, 발목 등 주요 관절의 
            3D 좌표를 실시간으로 추적합니다. 별도의 하드웨어 센서 없이도 입체적인 자세 측정이 가능합니다.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon-wrapper">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
              <line x1="12" y1="9" x2="12" y2="13" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
          </div>
          <h3 className="feature-card-title">실시간 안전 알림</h3>
          <p className="feature-card-desc">
            해먹에 거꾸로 매달려 머리가 아래로 향하는 인버전 상태에서 중심 이탈이나 불안정한 움직임이 감지될 경우, 
            사고 방지를 위해 즉각적으로 경고 시각 패널과 보이스 코칭을 통해 안전한 하강 및 복귀를 안내합니다.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon-wrapper">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
              <path d="M6 6h10" />
              <path d="M6 10h10" />
            </svg>
          </div>
          <h3 className="feature-card-title">맞춤형 루틴 추천</h3>
          <p className="feature-card-desc">
            사용자의 척추 정렬도, 유연성 레벨, 근력 수준을 분석하여 맞춤화된 해먹 인버전 운동 강도를 결정합니다. 
            하루 10분, 중력의 압박으로부터 척추 디스크 공간을 확보하는 맞춤형 체형 교정 프로그램을 제공합니다.
          </p>
        </div>
      </section>

      {/* B2C PB Brand Store Section */}
      <h2 className="section-title">FlyAlign <span>프리미엄 기어</span></h2>
      <section className="store-grid">
        <div className="product-card">
          <div className="product-img-container">
            <img src="/pb_hammock.png" alt="안티그래비티 해먹" className="product-img" />
          </div>
          <div className="product-info">
            <div className="product-tag">PB 기어</div>
            <h3 className="product-name">자체 제작 FlyAlign 안전 해먹</h3>
            <p className="product-desc">
              최대 500kg의 하중을 완벽하게 견디는 안전 인증 특수 고밀도 나일론 트리코트 원단 해먹. 
              집에서도 흔들림 없는 최상의 정렬과 부드러운 감촉을 느껴보세요.
            </p>
            <div className="product-footer">
              <span className="product-price">129,000원</span>
              <button className="buy-btn" onClick={() => handleProductAction('자체 제작 안전 해먹')}>사전 예약</button>
            </div>
          </div>
        </div>

        <div className="product-card">
          <div className="product-img-container">
            <img src="/pb_yogamat.png" alt="안티그래비티 요가매트" className="product-img" />
          </div>
          <div className="product-info">
            <div className="product-tag">PB 기어</div>
            <h3 className="product-name">고밀도 얼라인먼트 넌슬립 매트</h3>
            <p className="product-desc">
              미끄럼 방지 친환경 천연 고무 재질로 제작된 하이그립 매트. 표면의 레이저 정렬 가이드 라인이 
              AI 카메라의 관절 탐지 정확도를 한층 더 높여줍니다.
            </p>
            <div className="product-footer">
              <span className="product-price">59,000원</span>
              <button className="buy-btn" onClick={() => handleProductAction('얼라인먼트 넌슬립 매트')}>사전 예약</button>
            </div>
          </div>
        </div>

        <div className="product-card">
          <div className="product-img-container">
            <img src="/pb_massager.png" alt="척추 견인 마사지기" className="product-img" />
          </div>
          <div className="product-info">
            <div className="product-tag">스마트 케어</div>
            <h3 className="product-name">척추 온열 스트레칭 견인 마사지기</h3>
            <p className="product-desc">
              인버전 운동 전후로 요추 부위에 집중적인 미세 진동과 온열 압박을 가해 디스크 근육을 이완시켜 줍니다. 
              스마트 앱 연동을 통한 강도 조절이 가능합니다.
            </p>
            <div className="product-footer">
              <span className="product-price">189,000원</span>
              <button className="buy-btn" onClick={() => handleProductAction('온열 스트레칭 견인 마사지기')}>사전 예약</button>
            </div>
          </div>
        </div>
      </section>

      {/* B2B Studio Section */}
      <section className="b2b-section">
        <div className="b2b-content">
          <span className="b2b-tag">B2B COLLABORATION</span>
          <h3 className="b2b-title">오프라인 요가 센터와의 강력한 시너지</h3>
          <p className="b2b-desc">
            오프라인 플라잉 요가 스튜디오와 제휴를 맺어 회원 관리 및 집에서의 복습 훈련용 보조 앱으로 연동됩니다. 
            스튜디오 강사님들이 직접 설계한 홈 트레이닝 숙제 루틴을 제공하며, 수행 데이터가 센터의 강사 웹 대시보드로 자동 연동됩니다.
          </p>
        </div>
        <div className="b2b-badges">
          <div className="b2b-badge-item">
            <div className="b2b-badge-num">1</div>
            <div className="b2b-badge-text">
              <h4 className="b2b-badge-title">회원 이탈율 방지 및 케어 강화</h4>
              <p className="b2b-badge-desc">수강생이 집에 있는 시간에도 올바른 해먹 사용법을 트레이닝할 수 있도록 피드백합니다.</p>
            </div>
          </div>
          <div className="b2b-badge-item">
            <div className="b2b-badge-num">2</div>
            <div className="b2b-badge-text">
              <h4 className="b2b-badge-title">데이터 기반 자세 피드백 대시보드</h4>
              <p className="b2b-badge-desc">회원의 유연성 및 균형 감각 개선 추이를 스튜디오 강사용 웹 콘솔에서 모니터링합니다.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
