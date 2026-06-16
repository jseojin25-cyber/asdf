import { useState } from 'react';

interface AuthProps {
  onLoginSuccess: (email: string) => void;
}

export default function Auth({ onLoginSuccess }: AuthProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleEmailLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) {
      alert('올바른 이메일 형식을 입력하세요.');
      return;
    }
    if (password.length < 4) {
      alert('비밀번호는 4자리 이상이어야 합니다.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess(email);
    }, 600);
  };

  const handleSocialLogin = (platform: 'Kakao' | 'Naver') => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess(`demo_${platform.toLowerCase()}@flyalign.ai`);
    }, 500);
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-logo">
          <span className="logo-icon">🪐</span>
          FlyAlign
        </div>
        <h2 className="auth-title">무중력 스튜디오 로그인</h2>
        <p className="auth-subtitle">AI 실시간 코칭과 프리미엄 운동 기어를 지금 만나보세요</p>

        <form onSubmit={handleEmailLogin} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">이메일 주소</label>
            <input
              id="email"
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={isLoading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">비밀번호</label>
            <input
              id="password"
              type="password"
              placeholder="비밀번호 입력"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={isLoading}
            />
          </div>

          <button type="submit" className="auth-submit-btn" disabled={isLoading}>
            {isLoading ? <div className="spinner" style={{ width: '16px', height: '16px', borderTopColor: '#000' }}></div> : '이메일로 로그인'}
          </button>
        </form>

        <div className="auth-divider">
          <span>간편 소셜 로그인</span>
        </div>

        <div className="social-buttons">
          {/* Kakao Login */}
          <button 
            type="button" 
            className="social-btn kakao" 
            onClick={() => handleSocialLogin('Kakao')}
            disabled={isLoading}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
              <path d="M12 3c-4.97 0-9 3.185-9 7.115 0 2.557 1.707 4.8 4.27 6.054-.188.702-.68 2.531-.777 2.946-.118.503.193.497.402.359.164-.109 2.617-1.777 3.666-2.487.47.065.95.101 1.439.101 4.97 0 9-3.186 9-7.115S16.97 3 12 3z" />
            </svg>
            카카오로 시작하기
          </button>

          {/* Naver Login */}
          <button 
            type="button" 
            className="social-btn naver" 
            onClick={() => handleSocialLogin('Naver')}
            disabled={isLoading}
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
              <path d="M16.2 3H20v18h-3.8l-8.4-12V21H4V3h3.8l8.4 12V3z" />
            </svg>
            네이버로 시작하기
          </button>
        </div>
      </div>
    </div>
  );
}
