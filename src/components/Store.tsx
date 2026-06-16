import { useState } from 'react';

interface Product {
  id: string;
  name: string;
  price: number;
  tag: string;
  image: string;
  desc: string;
  specs: string[];
}

interface OrderDetail {
  id: string;
  productName: string;
  price: number;
  date: string;
  status: '결제완료' | '배송준비' | '배송중' | '배송완료';
  address: string;
}

interface StoreProps {
  isSubscribed: boolean;
  onAddOrder: (order: OrderDetail) => void;
}

// 9대 프리미엄 기어 라인업 (오리지널 포함 및 로컬 실물 이미지 바인딩)
const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: '자체 제작 안티그래비티 안전 해먹',
    price: 129000,
    tag: '🛡️ 안전 기어',
    image: '/pb_hammock.png',
    desc: '최대 500kg 하중 인증을 완료한 특수 고탄성 나일론 트리코트 원단 해먹. 최상의 무중력 견인 경험을 보장합니다.',
    specs: [
      '최대 500kg 하중 하중분산 안전 검증 획득',
      '특수 고탄성 프리미엄 나일론 트리코트 100% 원단',
      '고강도 듀랄루민 안전 카라비너 및 데이지 체인 패키지',
      '손쉬운 세탁이 가능한 위생적 워셔블 소재'
    ]
  },
  {
    id: 'p2',
    name: '척추 온열 스트레칭 견인 마사지기',
    price: 189000,
    tag: '🧘‍♀️ 리커버리',
    image: '/pb_massager.png',
    desc: '인버전 운동 전후 긴장된 요추 부위를 60도 온열과 미세 진동으로 이완하여 척추 압박을 완화해 주는 스마트 안마 기기.',
    specs: [
      '인버전 전후 척추 기립근 긴장 이완 전용 마사지',
      '최대 60도 3단계 미세 온열 케어 보드',
      '요추 전반을 부드럽게 지압하는 정밀 주파수 진동 모터',
      '가정 및 사무실 등 의자 부착 가능한 벨트 디자인'
    ]
  },
  {
    id: 'p3',
    name: '고밀도 얼라인먼트 넌슬립 매트',
    price: 59000,
    tag: '🛡️ 안전 기어',
    image: '/pb_yogamat.png',
    desc: '밀림을 완벽 방지하는 친환경 천연 고무 매트. 표면 정렬 가이드 라인이 AI 카메라의 관절 추적 정밀도를 향상시킵니다.',
    specs: [
      '천연 고무 및 친환경 폴리우레탄 논슬립 하이브리드 소재',
      'AI 관절 대칭 보정을 위한 정밀 레이저 각인 얼라인먼트 라인',
      '땀과 물에 강한 방수 및 냄새 역류 차단 오픈셀 마감',
      '친환경 SGS 국제 안전 인증 100% 획득 원단'
    ]
  },
  {
    id: 'p4',
    name: '각도 조절형 스마트폰 삼각대',
    price: 24000,
    tag: '📸 AI 트래킹 보조',
    image: '/pb_tripod.png',
    desc: 'AI 관절 감지의 완벽한 흔들림 없는 전신 포커싱을 도와주는 각도 조절형 삼각대. 스마트폰 장착이 매우 간편합니다.',
    specs: [
      '360도 수평계 회전 볼헤드 시스템',
      '최대 높이 145cm 고강도 경량 알루미늄 알로이',
      '무선 블루투스 원격 셔터 리모컨 탑재',
      '미끄럼 방지 회전 고무 패드 삼각 지지발'
    ]
  },
  {
    id: 'p5',
    name: '광각 스마트폰 렌즈 클립 (Wide Clip)',
    price: 18000,
    tag: '📸 AI 트래킹 보조',
    image: '/pb_lens_clip.png',
    desc: '좁은 방 안에서 카메라 거리가 충분히 나오지 않아도 화각을 1.5배 넓혀 주어 전신 앵글과 관절 감지율을 극대화합니다.',
    specs: [
      '0.45X 배율 울트라 광각 왜곡 억제 렌즈',
      '전후면 범용 스크래치 방지 패드 클립형 마운트',
      '빛 반사 및 고스트 현상 방지 다층 멀티 코팅 글라스',
      '휴대 및 보관이 간편한 가죽 파우치 기본 포함'
    ]
  },
  {
    id: 'p6',
    name: '무타공 플라잉 요가 스탠드 (A형 지지대)',
    price: 389000,
    tag: '🛡️ 안전 기어',
    image: '/pb_yoga_stand.png',
    desc: '천장에 앵커 구멍을 뚫을 수 없는 전월세 및 아파트 거주자를 위한 필수 실내 설치용 강철 프레임 요가 스탠드입니다.',
    specs: [
      '특수 고탄성 탄소강 구조 프레임 (최대 300kg 하중 보증)',
      '190cm ~ 260cm 사이 4단계 원터치 안전 핀 높이 조절',
      '진동 소음 흡수 고밀도 실리콘 하단 레그 스태빌라이저',
      '실내외 혼용 및 전용 보관용 옥스포드 백 패키지'
    ]
  },
  {
    id: 'p7',
    name: '충격 흡수 크래시 안전 매트 (50mm)',
    price: 119000,
    tag: '🛡️ 안전 기어',
    image: '/pb_crash_mat.png',
    desc: '난이도 높은 해먹 역자세(Inversion) 중 기립 상태 복귀나 낙상 시 척추와 머리를 완벽히 지지해 주는 고밀도 폴더식 안전 매트.',
    specs: [
      '두께 50mm 무독성 초고밀도 EPE 에어 메모리 패드',
      '외부 충격을 분산하고 충간 소음을 차단하는 다층 레이어 구조',
      '인체 친환경 PU 방수/방오 외피 스킨 (물티슈 청소 용이)',
      '공간 활용이 돋보이는 4단 폴더 보관 구조'
    ]
  },
  {
    id: 'p8',
    name: '온열 경추 넥 스트레처 (목 견인기)',
    price: 45000,
    tag: '🧘‍♀️ 리커버리',
    image: '/pb_neck_stretcher.png',
    desc: '해먹 요가 수련 후 공중에 매달렸던 목과 어깨 주변 근육의 긴장을 풀고 경추 정렬을 돕는 온열 스트레칭 기어입니다.',
    specs: [
      'C-자형 커브 인체공학 마사지 지압 지점 6구 설계',
      '3단계 정밀 온열 온도 제어 (38°C - 48°C) 메모리 칩 탑재',
      '전신 수련 마무리용 15분 안전 차단 릴랙싱 타이머',
      '피부 자극이 없는 고밀도 탄성 폼 친환경 외피 구조'
    ]
  },
  {
    id: 'p9',
    name: '편백나무 폼롤러 & 듀얼 마사지 볼 세트',
    price: 29000,
    tag: '🧘‍♀️ 리커버리',
    image: '/pb_foam_roller.png',
    desc: '혈액순환이 극대화된 수련 직후 뭉쳐 있는 둔근과 척추 척립근 라인을 시원하고 은은한 향과 함께 풀어주는 원목 소도구입니다.',
    specs: [
      '100% 국산 편백나무 최고급 원목 핸드메이드 마감',
      '피톤치드 삼림욕 효과 및 탁월한 자연 탈취 항균성',
      '목덜미 및 족저근막 핀포인트 전용 편백 마사지 볼 동시 증정',
      '척추 및 종아리 근근막 이완(Myofascial Release) 전용 직경'
    ]
  }
];

export default function Store({ isSubscribed, onAddOrder }: StoreProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [payMethod, setPayMethod] = useState<'kakaopay' | 'naverpay' | null>(null);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'address' | 'processing' | 'success'>('address');

  // 배송지 입력 상태
  const [recipient, setRecipient] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  // 1초 결제 열기 헬퍼 (상세보기 모달 및 리스트 카드에서 공통 호출)
  const handleOpenCheckout = (product: Product, method: 'kakaopay' | 'naverpay') => {
    setSelectedProduct(product);
    setPayMethod(method);
    setCheckoutStep('address');
    setRecipient('');
    setPhone('');
    setAddress('');
    setShowCheckoutModal(true);
  };

  const handleNextToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipient.trim() || !phone.trim() || !address.trim()) {
      alert('배송 정보를 모두 정확하게 입력해 주세요.');
      return;
    }

    setCheckoutStep('processing');

    // 포트원 가상 PG 결제 시뮬레이션
    setTimeout(() => {
      if (!selectedProduct || !payMethod) return;

      const finalPrice = isSubscribed ? Math.round(selectedProduct.price * 0.95) : selectedProduct.price;

      const newOrder: OrderDetail = {
        id: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
        productName: selectedProduct.name,
        price: finalPrice,
        date: new Date().toLocaleDateString('ko-KR'),
        status: '결제완료',
        address: address
      };

      onAddOrder(newOrder);
      setCheckoutStep('success');

      // 성공 비프음 알림
      try {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioCtx) {
          const ctx = new AudioCtx();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.frequency.setValueAtTime(659.25, ctx.currentTime); // E5
          gain.gain.setValueAtTime(0.08, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.5);
        }
      } catch (err) {
        console.warn('Success sound trigger failed:', err);
      }
    }, 1500);
  };

  return (
    <div className="store-container" style={{ padding: '4rem 0' }}>
      <div className="hero-tag" style={{ margin: '0 auto 1rem auto' }}>E-COMMERCE STORE</div>
      <h2 className="section-title" style={{ margin: '0 0 1rem 0' }}>안티그래비티 <span>공식 스토어</span></h2>
      <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem auto', lineHeight: '1.6' }}>
        집에서의 안전한 공중 요가 수련을 돕고 AI 전신 자세 매칭 인식 정확도를 끌어올리는 엄선된 전용 기어들을 즉시 구매할 수 있습니다.
        {isSubscribed && (
          <span style={{ color: 'var(--neon-emerald)', display: 'block', marginTop: '0.5rem', fontWeight: 'bold' }}>
            ⭐ 프리미엄 패스 회원: 상시 5% 추가 즉시 할인이 자동 차감 반영됩니다!
          </span>
        )}
      </p>

      {/* 상품 그리드 리스트 */}
      <div className="store-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem', padding: '0 1rem' }}>
        {PRODUCTS.map((prod) => {
          const discountedPrice = isSubscribed ? Math.round(prod.price * 0.95) : prod.price;

          return (
            <div 
              className="product-card" 
              key={prod.id} 
              style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                background: 'rgba(255, 255, 255, 0.01)', 
                border: '1px solid var(--border-glass)', 
                borderRadius: '16px', 
                overflow: 'hidden', 
                transition: 'var(--transition-smooth)',
                cursor: 'pointer'
              }}
              onClick={() => setSelectedProduct(prod)}
            >
              <div 
                className="product-img-container" 
                style={{ 
                  height: '200px', 
                  overflow: 'hidden', 
                  position: 'relative',
                  background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.1), rgba(0, 240, 255, 0.1))'
                }}
              >
                <img 
                  src={prod.image} 
                  alt={prod.name} 
                  className="product-img" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }}
                  onError={(e) => {
                    // 이미지 미출력 시 엑스박스 흉내를 방지하기 위해 더미 플레이스홀더 처리
                    e.currentTarget.style.display = 'none';
                  }}
                />
                <div style={{ position: 'absolute', top: '12px', left: '12px', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', padding: '0.3rem 0.6rem', borderRadius: '6px', fontSize: '0.75rem', color: '#fff', fontWeight: 'bold' }}>
                  {prod.tag}
                </div>
              </div>

              <div className="product-info" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flexGrow: 1, textAlign: 'left' }}>
                <h3 className="product-name" style={{ fontSize: '1.05rem', color: '#fff', margin: '0 0 0.5rem 0', fontWeight: 'bold', minHeight: '42px' }}>
                  {prod.name}
                </h3>
                <p className="product-desc" style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: '0 0 1.25rem 0', lineHeight: '1.5', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {prod.desc}
                </p>

                <div style={{ marginTop: 'auto' }}>
                  <div className="price-box" style={{ marginBottom: '1rem' }}>
                    {isSubscribed ? (
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                        <span className="original-price-strike" style={{ textDecoration: 'line-through', color: 'var(--text-dark)', fontSize: '0.85rem' }}>
                          {prod.price.toLocaleString()}원
                        </span>
                        <span className="product-price" style={{ color: 'var(--neon-emerald)', fontSize: '1.2rem', fontWeight: 'bold' }}>
                          {discountedPrice.toLocaleString()}원
                        </span>
                      </div>
                    ) : (
                      <span className="product-price" style={{ color: '#fff', fontSize: '1.2rem', fontWeight: 'bold' }}>
                        {prod.price.toLocaleString()}원
                      </span>
                    )}
                  </div>

                  <span style={{ fontSize: '0.8rem', color: 'var(--neon-cyan)', display: 'block', marginBottom: '0.75rem', fontWeight: 'bold' }}>
                    🔍 클릭하여 스펙 상세 보기
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* [NEW] 상품 상세 보기 및 하단 Sticky 결제 바 팝업 모달 */}
      {selectedProduct && (
        <div className="modal-backdrop" style={{ zIndex: 100 }}>
          <div className="modal-content product-detail-modal" style={{ maxWidth: '600px', display: 'flex', flexDirection: 'column', maxHeight: '85vh', overflow: 'hidden', padding: 0, background: '#05050f', border: '1px solid var(--border-glass)', borderRadius: '20px' }}>
            
            {/* 모달 헤더 */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-glass)' }}>
              <span className="hero-tag" style={{ margin: 0 }}>PRODUCT DETAIL</span>
              <button 
                style={{ background: 'transparent', border: 'none', color: '#fff', fontSize: '1.5rem', cursor: 'pointer' }}
                onClick={() => setSelectedProduct(null)}
              >
                &times;
              </button>
            </div>

            {/* 모달 바디 (스크롤 가능 영역) */}
            <div style={{ overflowY: 'auto', padding: '1.5rem', flexGrow: 1, paddingBottom: '120px', textAlign: 'left' }}>
              <div style={{ height: '260px', borderRadius: '12px', overflow: 'hidden', marginBottom: '1.5rem', background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.15), rgba(0, 240, 255, 0.15))' }}>
                <img 
                  src={selectedProduct.image} 
                  alt={selectedProduct.name} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
              </div>

              <div style={{ background: 'rgba(0,240,255,0.06)', border: '1px solid rgba(0,240,255,0.2)', padding: '0.4rem 0.75rem', borderRadius: '6px', fontSize: '0.8rem', color: 'var(--neon-cyan)', fontWeight: 'bold', width: 'fit-content', marginBottom: '0.75rem' }}>
                {selectedProduct.tag}
              </div>

              <h3 style={{ fontSize: '1.4rem', color: '#fff', margin: '0 0 1rem 0', fontWeight: 'bold', lineHeight: '1.3' }}>
                {selectedProduct.name}
              </h3>

              <p style={{ color: 'var(--text-bright)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '2rem' }}>
                {selectedProduct.desc}
              </p>

              {/* 상세 스펙 목록 */}
              <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-glass)', borderRadius: '12px', padding: '1.25rem' }}>
                <h4 style={{ color: '#fff', fontSize: '1rem', margin: '0 0 0.85rem 0', fontWeight: 'bold' }}>📐 상세 기어 스펙</h4>
                <ul style={{ paddingLeft: '1.2rem', margin: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  {selectedProduct.specs.map((spec, i) => (
                    <li key={i} style={{ lineHeight: '1.5' }}>{spec}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* [NEW] 모달 내 하단 Sticky 결제 바 (Sticky Bottom Bar) */}
            <div 
              className="sticky-checkout-bar"
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '100%',
                background: 'rgba(5, 5, 15, 0.9)',
                backdropFilter: 'blur(12px)',
                borderTop: '1px solid var(--border-glass)',
                padding: '1.25rem 1.5rem',
                boxSizing: 'border-box',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '1rem',
                zIndex: 10
              }}
            >
              {/* 가격 표시 부 */}
              <div style={{ textAlign: 'left' }}>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.15rem' }}>
                  {isSubscribed ? '멤버십 5% 특별 혜택가' : '주문 결제 총금액'}
                </span>
                <strong style={{ fontSize: '1.3rem', color: isSubscribed ? 'var(--neon-emerald)' : '#fff', fontFamily: 'var(--font-en)' }}>
                  {(isSubscribed ? Math.round(selectedProduct.price * 0.95) : selectedProduct.price).toLocaleString()}원
                </strong>
              </div>

              {/* 결제 실행 버튼 부 */}
              <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
                <button 
                  onClick={() => handleOpenCheckout(selectedProduct, 'kakaopay')}
                  style={{
                    background: '#FEE500',
                    color: '#191919',
                    border: 'none',
                    padding: '0.7rem 1rem',
                    borderRadius: '8px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem'
                  }}
                >
                  💛 카카오 구매
                </button>
                <button 
                  onClick={() => handleOpenCheckout(selectedProduct, 'naverpay')}
                  style={{
                    background: '#03C75A',
                    color: '#fff',
                    border: 'none',
                    padding: '0.7rem 1rem',
                    borderRadius: '8px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem'
                  }}
                >
                  💚 네이버 구매
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* 배송지 정보 수집 및 포트원 결제 시뮬레이터 팝업 모달 */}
      {showCheckoutModal && selectedProduct && payMethod && (
        <div className="modal-backdrop" style={{ zIndex: 110 }}>
          <div className="modal-content store-checkout-modal" style={{ maxWidth: '500px', background: '#05050f', border: '1px solid var(--border-glass)' }}>
            <button 
              className="modal-close-btn" 
              onClick={() => setShowCheckoutModal(false)}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-dark)', fontSize: '1.5rem', cursor: 'pointer', position: 'absolute', top: '15px', right: '15px' }}
            >
              &times;
            </button>
            
            {checkoutStep === 'address' && (
              <form onSubmit={handleNextToPayment} style={{ textAlign: 'left' }}>
                <h3 className="modal-title" style={{ fontSize: '1.2rem', color: '#fff', margin: '0 0 0.5rem 0', fontWeight: 'bold' }}>📦 배송지 정보 입력</h3>
                <p className="modal-subtitle" style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                  선택한 제품: <strong style={{ color: 'var(--neon-cyan)' }}>{selectedProduct.name}</strong>
                </p>

                <div className="form-group" style={{ marginBottom: '1rem' }}>
                  <label htmlFor="recipient" style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-bright)', marginBottom: '0.4rem' }}>수령인</label>
                  <input
                    id="recipient"
                    type="text"
                    placeholder="홍길동"
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    required
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.04)', color: '#fff', outline: 'none', boxSizing: 'border-box' }}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '1rem' }}>
                  <label htmlFor="phone" style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-bright)', marginBottom: '0.4rem' }}>연락처</label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="010-1234-5678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.04)', color: '#fff', outline: 'none', boxSizing: 'border-box' }}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                  <label htmlFor="address" style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-bright)', marginBottom: '0.4rem' }}>배송 주소지</label>
                  <input
                    id="address"
                    type="text"
                    placeholder="서울시 강남구 테헤란로 427"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-glass)', background: 'rgba(255,255,255,0.04)', color: '#fff', outline: 'none', boxSizing: 'border-box' }}
                  />
                </div>

                <button 
                  type="submit" 
                  className="auth-submit-btn" 
                  style={{ 
                    width: '100%', 
                    background: payMethod === 'kakaopay' ? '#FEE500' : '#03C75A', 
                    color: payMethod === 'kakaopay' ? '#191919' : '#fff',
                    border: 'none',
                    fontWeight: 'bold',
                    padding: '0.85rem',
                    borderRadius: '8px',
                    fontSize: '0.9rem',
                    cursor: 'pointer'
                  }}
                >
                  {payMethod === 'kakaopay' ? '카카오페이' : '네이버페이'} 결제 API 연결
                </button>
              </form>
            )}

            {checkoutStep === 'processing' && (
              <div className="payment-processing" style={{ padding: '2rem 0', textAlign: 'center' }}>
                <div className="spinner" style={{ width: '40px', height: '40px', borderWidth: '3px', margin: '0 auto 1.5rem auto', borderTopColor: 'var(--neon-cyan)' }}></div>
                <h4 style={{ color: '#fff', fontSize: '1.2rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                  {payMethod === 'kakaopay' ? '카카오페이' : '네이버페이'} 결제 창 호출 중
                </h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  포트원(PortOne) 연동 PG 안전 모듈을 통해 상품 대금 요청을 승인하고 있습니다.
                </p>
              </div>
            )}

            {checkoutStep === 'success' && (
              <div className="payment-success" style={{ padding: '2rem 0', textAlign: 'center' }}>
                <span style={{ fontSize: '3rem', display: 'block', marginBottom: '1rem' }}>🎁</span>
                <h4 style={{ color: 'var(--neon-emerald)', fontSize: '1.3rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                  주문 및 PG 승인 완료!
                </h4>
                <p style={{ color: 'var(--text-bright)', fontSize: '0.9rem', marginBottom: '1.5rem', lineHeight: '1.5' }}>
                  정상적으로 안전 결제가 완료되었습니다.<br />
                  실시간 배송 단계 및 포인트 현황은 <strong>마이페이지</strong>에서 즉시 추적할 수 있습니다.
                </p>
                <button 
                  className="start-camera-btn" 
                  onClick={() => {
                    setShowCheckoutModal(false);
                    setSelectedProduct(null); // 상세보기 모달도 닫기
                  }}
                  style={{ padding: '0.65rem 1.75rem', fontSize: '0.9rem' }}
                >
                  상점 메인으로
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
