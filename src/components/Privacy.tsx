export default function Privacy() {
  return (
    <div className="legal-container" style={{ padding: '4rem 2rem', maxWidth: '800px', margin: '0 auto', textAlign: 'left' }}>
      <div className="hero-tag" style={{ margin: '0 0 1rem 0' }}>PRIVACY POLICY</div>
      <h2 className="section-title" style={{ margin: '0 0 2rem 0', textAlign: 'left' }}>FlyAlign <span>개인정보처리방침</span></h2>

      <div className="vision-card" style={{ padding: '2.5rem', marginBottom: '2rem', alignItems: 'stretch' }}>
        <h3 className="panel-title" style={{ color: '#fff', marginBottom: '1rem' }}>제1조 (개인정보 수집 및 보유)</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6' }}>
          회사는 회원 가입, 서비스 이용 및 상품 주문 처리를 위해 아래와 같은 최소한의 개인정보를 수집 및 보유합니다. 수집된 이메일 계정 정보는 회원 탈퇴 즉시 안전하게 영구 파기됩니다.
        </p>
        <ul style={{ color: 'var(--text-bright)', paddingLeft: '1.2rem', marginTop: '0.5rem', fontSize: '0.9rem', lineHeight: '1.5' }}>
          <li>회원가입 및 세션 관리: 이메일 주소, 비밀번호</li>
          <li>정기 결제 및 쇼핑 주문: 수령자명, 배송지 주소, 전화번호, 포인트 거래 이력</li>
        </ul>
      </div>

      <div className="vision-card" style={{ padding: '2.5rem', marginBottom: '2rem', alignItems: 'stretch', border: '1px solid rgba(0, 240, 255, 0.3)', background: 'rgba(0, 240, 255, 0.02)' }}>
        <h3 className="panel-title" style={{ color: 'var(--neon-cyan)', marginBottom: '1rem' }}>🎥 제2조 (스마트폰 카메라 비디오 데이터 처리 방침 - 핵심 고지)</h3>
        <p style={{ color: 'var(--text-bright)', fontSize: '0.95rem', lineHeight: '1.7', marginBottom: '1rem' }}>
          <strong>"FlyAlign은 카메라 비디오 데이터를 서버에 절대 전송하지 않으며, 어떠한 형태의 녹화 파일로도 기기 외부에 저장하지 않습니다."</strong>
        </p>
        <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6' }}>
          <p style={{ marginBottom: '0.75rem' }}>
            본 서비스는 사용자의 요가 및 역자세 관절 대칭을 분석하기 위해 기기의 전/후면 카메라 스트림을 사용합니다. 수집되는 카메라 영상 프레임은 오직 <strong>브라우저 내부의 로컬 가상 메모리 영역(On-Device)에서 실시간으로 프레임 단위 MediaPipe 뼈대 분석 연산만을 수행</strong>합니다.
          </p>
          <p>
            분석이 끝난 원본 이미지 및 비디오 데이터는 수 밀리초(ms) 이내에 <strong>기기 메모리에서 즉각적이고 영구적으로 파기(Discard)</strong>됩니다. 회사는 어떠한 카메라 프레임이나 영상 정보도 자사 서버나 제3자 데이터베이스로 전송, 적재 및 축적하지 않으므로 개인 사생활 침해 우려 없이 안심하고 수련을 즐기실 수 있습니다.
          </p>
        </div>
      </div>

      <div className="vision-card" style={{ padding: '2.5rem', marginBottom: '2rem', alignItems: 'stretch' }}>
        <h3 className="panel-title" style={{ color: '#fff', marginBottom: '1rem' }}>제3조 (개인정보 제공 및 위탁)</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6' }}>
          회사는 원활한 결제 처리를 위해 PG사(포트원 가상 게이트웨이)에 결제 처리에 필요한 최소한의 거래 정보만을 위탁하며, 물품 배송을 위해 배송업체에 수령인 주소 및 연락처를 제공합니다. 그 외에 사용자의 개인정보를 제3자에게 임의로 제공하거나 공유하지 않습니다.
        </p>
      </div>

      <p style={{ color: 'var(--text-dark)', fontSize: '0.8rem', textAlign: 'center' }}>
        공고일자: 2026년 6월 17일
      </p>
    </div>
  );
}
