export default function About() {
  return (
    <div className="legal-container" style={{ padding: '4rem 2rem', maxWidth: '800px', margin: '0 auto', textAlign: 'left' }}>
      <div className="hero-tag" style={{ margin: '0 0 1rem 0' }}>ABOUT US</div>
      <h2 className="section-title" style={{ margin: '0 0 2rem 0', textAlign: 'left' }}>FlyAlign <span>회사 소개</span></h2>

      <div className="vision-card" style={{ padding: '2.5rem', marginBottom: '2rem', alignItems: 'stretch' }}>
        <h3 className="panel-title" style={{ color: 'var(--neon-cyan)', marginBottom: '1rem' }}>🪐 서비스 미션</h3>
        <p style={{ color: 'var(--text-bright)', fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '1.5rem' }}>
          <strong>"FlyAlign(플라이얼라인)은 스마트폰 카메라 하나로 내 방을 가장 안전하고 완벽한 프라이빗 플라잉 요가 스튜디오로 만듭니다."</strong>
        </p>
        <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>
          우리는 고가의 오프라인 센터에 방문하지 않고도 집에서 해먹을 활용해 척추 견인 운동(Inversion)과 플라잉 요가를 안전하게 즐길 수 있도록 돕습니다. 3D Pose Estimation 기술을 접목한 실시간 모션 매칭 엔진을 통해 부상 위험을 차단하고, 올바른 체형 정렬 상태를 확보하여 홈 웰니스의 새로운 차원을 개척합니다.
        </p>
      </div>

      <div className="vision-card" style={{ padding: '2.5rem', marginBottom: '2rem', alignItems: 'stretch' }}>
        <h3 className="panel-title" style={{ color: 'var(--neon-purple)', marginBottom: '1.25rem' }}>✨ 핵심 가치 (Core Values)</h3>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <li style={{ borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.75rem' }}>
            <strong style={{ color: '#fff', fontSize: '1rem' }}>🛡️ 안전 중심 (Safety First)</strong>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.25rem', lineHeight: '1.5' }}>
              공중에 매달리는 역자세 특성상 발생할 수 있는 추락, 부상 위험을 AI 낙상 및 불균형 위험 센서로 실시간 모니터링하여 즉시 음성 경고합니다.
            </p>
          </li>
          <li style={{ borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.75rem' }}>
            <strong style={{ color: '#fff', fontSize: '1rem' }}>🚀 기술 혁신 (AI-Powered Wellness)</strong>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.25rem', lineHeight: '1.5' }}>
              복잡하고 비싼 센서 장비 없이, 사용자가 가진 스마트폰 카메라 한 대만으로 3D 관절 포즈와 대칭을 고도로 정밀하게 분석합니다.
            </p>
          </li>
          <li>
            <strong style={{ color: '#fff', fontSize: '1rem' }}>🌿 공간과 시간의 극복 (Space & Time Freedom)</strong>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.25rem', lineHeight: '1.5' }}>
              바쁜 일상 속에서도 거실이나 안방에 해먹을 설치하여 나만의 1:1 AI 요가 강사와 함께 24시간 언제든 안전하게 수련을 시작할 수 있습니다.
            </p>
          </li>
        </ul>
      </div>

      <div className="vision-card" style={{ padding: '2.5rem', alignItems: 'stretch' }}>
        <h3 className="panel-title" style={{ color: 'var(--neon-coral)', marginBottom: '1.25rem' }}>📞 고객센터 및 사업자 정보</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', fontSize: '0.9rem', lineHeight: '1.6' }}>
          <div>
            <span style={{ color: 'var(--text-muted)', display: 'block' }}>상호명</span>
            <strong style={{ color: '#fff' }}>(주)정서진회사</strong>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)', display: 'block' }}>대표이사</span>
            <strong style={{ color: '#fff' }}>정서진</strong>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)', display: 'block' }}>사업자 등록번호</span>
            <span style={{ color: 'var(--text-bright)' }}>120-81-99999</span>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)', display: 'block' }}>통신판매업 신고번호</span>
            <span style={{ color: 'var(--text-bright)' }}>제 2026-울산광역시-1234호</span>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)', display: 'block' }}>고객센터 이메일</span>
            <span style={{ color: 'var(--neon-cyan)' }}>1q2w3e0228@naver.com</span>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)', display: 'block' }}>대표전화</span>
            <span style={{ color: 'var(--text-bright)' }}>010-5540-7668 (평일 10:00 - 18:00)</span>
          </div>
        </div>
        <div style={{ marginTop: '1.5rem', borderTop: '1px solid var(--border-glass)', paddingTop: '1rem', fontSize: '0.8rem', color: 'var(--text-dark)' }}>
          주소: 경상남도 창원시 마산합포구 경남대학로 7
        </div>
      </div>
    </div>
  );
}
