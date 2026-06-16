export default function Terms() {
  return (
    <div className="legal-container" style={{ padding: '4rem 2rem', maxWidth: '800px', margin: '0 auto', textAlign: 'left' }}>
      <div className="hero-tag" style={{ margin: '0 0 1rem 0' }}>TERMS OF SERVICE</div>
      <h2 className="section-title" style={{ margin: '0 0 2rem 0', textAlign: 'left' }}>FlyAlign <span>이용약관</span></h2>

      <div className="vision-card" style={{ padding: '2.5rem', marginBottom: '2rem', alignItems: 'stretch' }}>
        <h3 className="panel-title" style={{ color: '#fff', marginBottom: '1rem' }}>제1조 (목적)</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6' }}>
          본 약관은 (주)안티그래비티 테크놀로지스(이하 "회사")가 제공하는 스마트폰 카메라 기반 AI 홈트레이닝 및 요가 자세 분석 코칭 애플리케이션 'FlyAlign'(이하 "서비스") 및 관련 쇼핑몰의 이용 조건 및 절차에 관한 사항을 규정함을 목적으로 합니다.
        </p>
      </div>

      <div className="vision-card" style={{ padding: '2.5rem', marginBottom: '2rem', alignItems: 'stretch', border: '1px solid rgba(255, 94, 126, 0.3)', background: 'rgba(255, 94, 126, 0.02)' }}>
        <h3 className="panel-title" style={{ color: 'var(--neon-coral)', marginBottom: '1rem' }}>제2조 (AI 코칭 서비스의 한계 및 면책 고지)</h3>
        <ol style={{ color: 'var(--text-bright)', paddingLeft: '1.2rem', margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem', lineHeight: '1.6' }}>
          <li>
            <strong>의료 진단 대체 불가:</strong> 본 서비스의 AI 자세 측정 및 정렬 분석 리포트는 카메라Pose 인식을 통한 자가 운동 보조 도구일 뿐이며, 의료기관의 전문적인 의학적 진단, 소견 또는 전문 물리치료사의 교정 처방을 대체하지 않습니다. 척추 디스크, 관절 질환, 심혈관계 질환이 있는 사용자는 반드시 의사와 상의 후 수련해야 합니다.
          </li>
          <li>
            <strong>설치물(해먹/스탠드) 안전 관리 책임:</strong> 플라잉 요가용 해먹, 천장 고정용 앵커, A형 스탠드 등 실물 기구의 천장 타공 설치 및 강도 점검 책임은 전적으로 회원 본인에게 있습니다. 기구 설치 불량이나 결함으로 인한 낙상 사고에 대해 회사는 민형사상 책임을 지지 않습니다.
          </li>
          <li>
            <strong>부상 및 신체적 손실 면책:</strong> 사용자의 무리한 난이도 시도, 스트레칭 한계 초과, 또는 주변 안전반경 미확보로 인해 발생한 타박상, 인대 손상, 근육 파열 등의 모든 신체적 부상과 자택 내 기물 파손 사고에 대하여 회사는 어떠한 법적 및 배상 책임도 지지 않습니다.
          </li>
        </ol>
      </div>

      <div className="vision-card" style={{ padding: '2.5rem', marginBottom: '2rem', alignItems: 'stretch' }}>
        <h3 className="panel-title" style={{ color: '#fff', marginBottom: '1rem' }}>제3조 (멤버십 구독 및 실물 상품 환불 규정)</h3>
        <ul style={{ color: 'var(--text-muted)', paddingLeft: '1.2rem', margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem', lineHeight: '1.6' }}>
          <li>
            <strong style={{ color: '#fff' }}>인앱 구독 멤버십:</strong> 프리미엄 멤버십 구독은 디지털 서비스 성격상 구매 즉시 효력이 개시됩니다. 단, 결제 후 7일 이내에 AI 코칭 세션(카메라 구동) 이용 이력이 없는 경우에 한하여 전액 환불을 요청할 수 있으며, 이용 이력이 있는 경우 중도 해지 시 일할 계산되어 환불되거나 익월 예약 해지 처리됩니다.
          </li>
          <li>
            <strong style={{ color: '#fff' }}>실물 상품 스토어 기어:</strong> 스토어에서 직접 주문한 실물 상품(해먹, 매트, 마사지기 등)은 배송 완료일로부터 7일 이내에 청약철회(반품/교환)가 가능합니다. 단, 상품의 가치가 훼손되었거나 사용 흔적이 있는 경우에는 청약철회가 제한됩니다.
          </li>
        </ul>
      </div>

      <p style={{ color: 'var(--text-dark)', fontSize: '0.8rem', textAlign: 'center' }}>
        시행일자: 2026년 6월 17일
      </p>
    </div>
  );
}
