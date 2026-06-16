import { useState } from 'react';

interface PaywallProps {
  isSubscribed: boolean;
  onSubscribeSuccess: () => void;
  onCancelSubscription: () => void;
}

export default function Paywall({ isSubscribed, onSubscribeSuccess, onCancelSubscription }: PaywallProps) {
  const [showModal, setShowModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'kakaopay' | 'naverpay' | null>(null);
  const [step, setStep] = useState<'select' | 'processing' | 'done'>('select');

  const handleOpenPayment = () => {
    if (isSubscribed) {
      if (confirm('정말 구독을 해지하시겠습니까?\n해지 시 즉시 AI 실시간 카메라 코칭 기능 이용이 제한됩니다.')) {
        onCancelSubscription();
        alert('구독이 해지되었습니다.');
      }
      return;
    }
    setShowModal(true);
    setStep('select');
    setPaymentMethod(null);
  };

  const handlePay = (method: 'kakaopay' | 'naverpay') => {
    setPaymentMethod(method);
    setStep('processing');

    // 포트원(PortOne) 결제 게이트웨이 로딩 모사 (2단계 타이머)
    setTimeout(() => {
      setStep('done');
      setTimeout(() => {
        onSubscribeSuccess();
        setShowModal(false);
        // 결제 완료 후 기분 좋은 사운드 알림 (상승 화음)
        try {
          const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
          if (AudioCtx) {
            const ctx = new AudioCtx();
            const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
            notes.forEach((freq, idx) => {
              const osc = ctx.createOscillator();
              const gain = ctx.createGain();
              osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.08);
              gain.gain.setValueAtTime(0.06, ctx.currentTime + idx * 0.08);
              gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.08 + 0.3);
              osc.connect(gain);
              gain.connect(ctx.destination);
              osc.start(ctx.currentTime + idx * 0.08);
              osc.stop(ctx.currentTime + idx * 0.08 + 0.35);
            });
          }
        } catch (e) { console.warn(e); }
      }, 800);
    }, 1200);
  };

  return (
    <div className="paywall-container">
      <div className="hero-tag" style={{ margin: '0 auto 1rem auto' }}>PREMIUM MEMBERSHIP</div>
      <h2 className="section-title" style={{ margin: '0 0 1rem 0' }}>안티그래비티 <span>프리미엄 패스</span></h2>
      <p className="paywall-intro" style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: '3rem', fontSize: '1.05rem' }}>
        무중력 자세에서 척추를 완전히 정렬하고, 부상 없이 스마트하게 트레이닝을 이어가세요.
      </p>

      <div className="paywall-card-wrapper">
        <div className={`paywall-card ${isSubscribed ? 'subscribed' : ''}`}>
          {isSubscribed && <div className="subscribed-tag">구독 활성화 중</div>}
          <h3 className="plan-name">월간 프리미엄 무중력 패스</h3>
          <div className="plan-price">
            <span className="amount">19,900원</span>
            <span className="period">/ 월</span>
          </div>

          <ul className="plan-features">
            <li>
              <span className="check">✓</span>
              <span><strong>AI 실시간 자세 분석 카메라 무제한 이용</strong></span>
            </li>
            <li>
              <span className="check">✓</span>
              <span>전/후면 카메라 3D 전환 및 모바일 최적화</span>
            </li>
            <li>
              <span className="check">✓</span>
              <span>척추 대칭/균형도 분석 및 이상 각도 경고 알림</span>
            </li>
            <li>
              <span className="check">✓</span>
              <span>체형 맞춤 인버전(역자세) 프로그램 단계별 해제</span>
            </li>
            <li>
              <span className="check">✓</span>
              <span>안티그래비티 스토어 PB 기어 상시 5% 추가 할인</span>
            </li>
          </ul>

          <button 
            onClick={handleOpenPayment} 
            className={`paywall-btn ${isSubscribed ? 'cancel' : 'action'}`}
          >
            {isSubscribed ? '멤버십 해지하기' : '월간 구독권 결제하기'}
          </button>
        </div>
      </div>

      {/* 포트원 결제 연동 시뮬레이션 모달 */}
      {showModal && (
        <div className="modal-backdrop">
          <div className="modal-content payment-modal">
            <button className="modal-close-btn" onClick={() => setShowModal(false)}>&times;</button>
            
            {step === 'select' && (
              <>
                <h3 className="modal-title">결제 수단 선택</h3>
                <p className="modal-subtitle">포트원(PortOne) 연동 테스트 환경입니다.</p>
                
                <div className="payment-options">
                  <button className="pay-select-btn kakaopay" onClick={() => handlePay('kakaopay')}>
                    <span className="pay-icon">💛</span>
                    카카오페이로 결제
                  </button>
                  <button className="pay-select-btn naverpay" onClick={() => handlePay('naverpay')}>
                    <span className="pay-icon">💚</span>
                    네이버페이로 결제
                  </button>
                </div>
              </>
            )}

            {step === 'processing' && (
              <div className="payment-processing">
                <div className="spinner" style={{ width: '40px', height: '40px', borderWidth: '3px', marginBottom: '1.5rem' }}></div>
                <h4 style={{ color: '#fff', fontSize: '1.2rem', marginBottom: '0.5rem' }}>
                  {paymentMethod === 'kakaopay' ? '카카오페이' : '네이버페이'}로 안전 결제 중
                </h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  포트원 API를 통해 금융 승인 요청을 진행하고 있습니다. 잠시만 기다려 주세요.
                </p>
              </div>
            )}

            {step === 'done' && (
              <div className="payment-success">
                <span style={{ fontSize: '3rem', display: 'block', marginBottom: '1rem', animation: 'scaleIn 0.3s' }}>🎉</span>
                <h4 style={{ color: 'var(--neon-emerald)', fontSize: '1.3rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                  구독 결제 승인 완료!
                </h4>
                <p style={{ color: 'var(--text-bright)', fontSize: '0.95rem' }}>
                  성공적으로 구독이 시작되었습니다. 이제 모든 프리미엄 기능을 사용하실 수 있습니다!
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
