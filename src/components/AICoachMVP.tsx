import { useEffect, useRef, useState } from 'react';

// 브라우저 AudioContext를 활용한 효과음 합성기
const playChime = (isInversionStart: boolean) => {
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    
    if (isInversionStart) {
      const notes = [523.25, 659.25, 783.99]; // C5, E5, G5
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.1);
        gain.gain.setValueAtTime(0.08, ctx.currentTime + idx * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.1 + 0.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.1);
        osc.stop(ctx.currentTime + idx * 0.1 + 0.45);
      });
    } else {
      const notes = [440.00, 349.23]; // A4, F4
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.15);
        gain.gain.setValueAtTime(0.06, ctx.currentTime + idx * 0.15);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.15 + 0.3);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.15);
        osc.stop(ctx.currentTime + idx * 0.15 + 0.35);
      });
    }
  } catch (e) {
    console.warn('Audio feedback failed:', e);
  }
};

interface AICoachMVPProps {
  isSubscribed: boolean;
  onNavigateToPaywall: () => void;
}

export default function AICoachMVP({ isSubscribed, onNavigateToPaywall }: AICoachMVPProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  
  const [scriptLoading, setScriptLoading] = useState(true);
  const [scriptError, setScriptError] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [poseLoaded, setPoseLoaded] = useState(false);
  
  // 카메라 승인 가이드 모달 상태 관리
  const [showPermissionModal, setShowPermissionModal] = useState(false);

  // ① 영점 조절 (Calibration) 카운트다운 상태 관리
  const [calibrationCount, setCalibrationCount] = useState<number | null>(null);
  const [isCalibrated, setIsCalibrated] = useState(false);

  // ① 안전 위험 경고 (Red Flash) 상태 관리
  const [safetyWarning, setSafetyWarning] = useState(false);
  const warningSoundTimerRef = useRef<number | null>(null);

  // ⑤ 우주 배경 BGM 오디오 컨텍스트 & 볼륨 노드 래퍼
  const audioContextRef = useRef<AudioContext | null>(null);
  const ambientGainNodeRef = useRef<GainNode | null>(null);
  const ambientOscillatorsRef = useRef<OscillatorNode[]>([]);

  // ⑤ AI 음성 안내 반복 발송 억제를 위한 직전 안내 텍스트 캐시
  const lastSpokenTextRef = useRef<string>('');

  // 🛸 무중력 10초 유지 게이미피케이션 타이머
  const [holdTimer, setHoldTimer] = useState<number>(0);
  const holdIntervalRef = useRef<number | null>(null);

  // 카메라 전후면 facingMode 상태 관리 ('user' | 'environment')
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');

  // 자세 분석 데이터 상태 관리
  const [isInverted, setIsInverted] = useState(false);
  const [balanceScore, setBalanceScore] = useState(100);
  const [hipHeightOffset, setHipHeightOffset] = useState(0); 
  const [coachFeedback, setCoachFeedback] = useState('카메라를 활성화하고 해먹에 자세를 정렬하면 AI 분석이 시작됩니다.');
  
  // 시뮬레이션 모드 상태 관리
  const [isSimulating, setIsSimulating] = useState(false);
  const simTimerRef = useRef<number | null>(null);

  // 미디어파이프 스크립트 로드
  useEffect(() => {
    let active = true;
    
    const loadScript = (src: string): Promise<void> => {
      return new Promise((resolve, reject) => {
        if (document.querySelector(`script[src="${src}"]`)) {
          resolve();
          return;
        }
        const script = document.createElement('script');
        script.src = src;
        script.async = true;
        script.onload = () => resolve();
        script.onerror = () => reject();
        document.body.appendChild(script);
      });
    };

    const loadAllScripts = async () => {
      try {
        setScriptLoading(true);
        await loadScript('https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils/camera_utils.js');
        await loadScript('https://cdn.jsdelivr.net/npm/@mediapipe/pose/pose.js');
        
        if (active) {
          setScriptLoading(false);
        }
      } catch (err) {
        console.error('Failed to load MediaPipe Pose scripts', err);
        if (active) {
          setScriptError(true);
          setScriptLoading(false);
        }
      }
    };

    loadAllScripts();

    return () => {
      active = false;
      if (simTimerRef.current) {
        cancelAnimationFrame(simTimerRef.current);
      }
      stopWarningSound();
      stopSpaceAmbient();
      if (holdIntervalRef.current) {
        clearInterval(holdIntervalRef.current);
      }
    };
  }, []);

  // Inverted 상태 변화에 따른 소리 재생 효과
  const prevInvertedRef = useRef(false);
  useEffect(() => {
    if (prevInvertedRef.current !== isInverted) {
      playChime(isInverted);
      prevInvertedRef.current = isInverted;
    }

    // 🛸 게이미피케이션: 완벽한 무중력 역자세(Inversion) 10초 유지 카운팅
    if (isInverted && balanceScore > 85 && isCalibrated) {
      if (!holdIntervalRef.current) {
        holdIntervalRef.current = window.setInterval(() => {
          setHoldTimer((prev) => {
            const next = prev + 1;
            if (next >= 10) {
              // 10초 완료 시 로컬 스토리지 플래그 전송
              localStorage.setItem('flyalign_completed_today', 'true');
              // 브라우저 갱신 감지를 위해 스토리지 강제 트리거
              window.dispatchEvent(new Event('storage'));
              // 타이머 정지
              if (holdIntervalRef.current) {
                clearInterval(holdIntervalRef.current);
                holdIntervalRef.current = null;
              }
              return 0;
            }
            return next;
          });
        }, 1000);
      }
    } else {
      if (holdIntervalRef.current) {
        clearInterval(holdIntervalRef.current);
        holdIntervalRef.current = null;
      }
      setHoldTimer(0);
    }
  }, [isInverted, balanceScore, isCalibrated]);

  // facingMode 토글 시 카메라 재시작 감지
  useEffect(() => {
    if (cameraActive) {
      stopCamera();
      setTimeout(() => {
        startCamera(facingMode);
      }, 300);
    }
  }, [facingMode]);

  // ⑤ 브라우저 TTS 스피치 낭독 및 앰비언트 오디오 더킹(Audio Ducking)
  const speakFeedback = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    
    // 위험 경고이거나, 피드백 내용이 유의미하게 달라졌을 때만 낭독 (반복 방지)
    const cleanText = text.replace(/[^가-힣a-zA-Z0-9 ]/g, '').trim();
    if (cleanText === lastSpokenTextRef.current) return;
    lastSpokenTextRef.current = cleanText;

    // 현재 낭독 중인 것은 취소
    window.speechSynthesis.cancel();

    // ⑤ 오디오 더킹: 앰비언트 배경음 볼륨을 0.005(12.5% 수준)로 낮추기
    if (ambientGainNodeRef.current && audioContextRef.current) {
      ambientGainNodeRef.current.gain.linearRampToValueAtTime(0.004, audioContextRef.current.currentTime + 0.1);
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ko-KR';
    utterance.rate = 1.0;
    
    utterance.onend = () => {
      // ⑤ 오디오 복귀: 낭독 종료 시 원래 볼륨(0.04)으로 서서히 복귀
      if (ambientGainNodeRef.current && audioContextRef.current) {
        ambientGainNodeRef.current.gain.linearRampToValueAtTime(0.04, audioContextRef.current.currentTime + 0.6);
      }
    };

    utterance.onerror = () => {
      if (ambientGainNodeRef.current && audioContextRef.current) {
        ambientGainNodeRef.current.gain.setValueAtTime(0.04, audioContextRef.current.currentTime);
      }
    };

    window.speechSynthesis.speak(utterance);
  };

  // ⑤ Web Audio API 실시간 우주 공간 앰비언트 신디사이저 BGM 가동
  const startSpaceAmbient = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      audioContextRef.current = ctx;

      const mainGain = ctx.createGain();
      mainGain.gain.setValueAtTime(0.04, ctx.currentTime);
      mainGain.connect(ctx.destination);
      ambientGainNodeRef.current = mainGain;

      // 몽환적인 3도/5도 우주 드론 화음 합성 (C2: 65.41Hz, G2: 98.00Hz, C3: 130.81Hz)
      const freqs = [65.41, 98.00, 130.81];
      const oscillators = freqs.map((f, idx) => {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        
        osc.type = idx === 1 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(f, ctx.currentTime);
        
        // 저역 필터로 웅장하고 부드러운 우주 배경 느낌 구현
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(220, ctx.currentTime);

        osc.connect(filter);
        filter.connect(mainGain);
        osc.start();
        return osc;
      });
      ambientOscillatorsRef.current = oscillators;
    } catch (err) {
      console.warn('Cosmic ambient init failed:', err);
    }
  };

  const stopSpaceAmbient = () => {
    ambientOscillatorsRef.current.forEach((osc) => {
      try { osc.stop(); } catch(e){}
    });
    ambientOscillatorsRef.current = [];
    if (audioContextRef.current) {
      try { audioContextRef.current.close(); } catch(e){}
      audioContextRef.current = null;
    }
    ambientGainNodeRef.current = null;
  };

  // ① 위험 알림을 위한 모의 경고음(Beep Alert) 생성기
  const startWarningSound = () => {
    if (warningSoundTimerRef.current) return;
    
    const playWarningBeep = () => {
      try {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(180, ctx.currentTime); // 180Hz 웅웅거리는 긴박한 주파수
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
      } catch (e){}
    };

    playWarningBeep();
    warningSoundTimerRef.current = window.setInterval(playWarningBeep, 400); // 0.4초 주기로 점멸 버저
  };

  const stopWarningSound = () => {
    if (warningSoundTimerRef.current) {
      clearInterval(warningSoundTimerRef.current);
      warningSoundTimerRef.current = null;
    }
  };

  const handleRequestCamera = () => {
    if (!isSubscribed) {
      alert('⚠️ 실시간 웹캠 코칭 기능은 프리미엄 패스 구독 회원 전용 서비스입니다.\n결제 페이지로 이동하여 이용권을 활성화하세요.');
      onNavigateToPaywall();
      return;
    }
    setShowPermissionModal(true);
  };

  const handleConfirmPermission = () => {
    setShowPermissionModal(false);
    startCamera(facingMode);
  };

  // 실제 카메라 스트림 연결 및 포즈 모델 연동
  const activeCameraInstance = useRef<any>(null);
  const activePoseInstance = useRef<any>(null);

  const startCamera = async (currentMode: 'user' | 'environment' = facingMode) => {
    if (isSimulating) {
      stopSimulation();
    }
    
    try {
      setCameraActive(true);
      setPoseLoaded(false);
      setIsCalibrated(false);

      if (!videoRef.current || !canvasRef.current) return;

      const mpPose = (window as any).Pose;
      const mpCamera = (window as any).Camera;

      if (!mpPose || !mpCamera) {
        alert('MediaPipe 라이브러리가 완전히 로드되지 않았습니다. 잠시 후 다시 시도해 주세요.');
        setCameraActive(false);
        return;
      }

      // ⑤ 우주 배경 BGM 활성화
      startSpaceAmbient();

      // ① 영점 조절 (Calibration) 3초 카운트다운 가동
      setCalibrationCount(3);
      let count = 3;
      const countdown = setInterval(() => {
        count--;
        if (count <= 0) {
          clearInterval(countdown);
          setCalibrationCount(null);
          setIsCalibrated(true);
          speakFeedback("영점 조절이 완료되었습니다. 무중력 코칭을 개시합니다.");
        } else {
          setCalibrationCount(count);
        }
      }, 1000);

      // Pose 객체 초기화
      const pose = new mpPose({
        locateFile: (file: string) => `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`
      });

      pose.setOptions({
        modelComplexity: 1,
        smoothLandmarks: true,
        minDetectionConfidence: 0.5,
        minTrackingConfidence: 0.5
      });

      activePoseInstance.current = pose;

      pose.onResults((results: any) => {
        if (!canvasRef.current || !cameraActive) return;
        setPoseLoaded(true);

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        if (canvas.width !== results.image.width || canvas.height !== results.image.height) {
          canvas.width = results.image.width;
          canvas.height = results.image.height;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const landmarks = results.poseLandmarks;
        if (landmarks) {
          analyzeAndDrawPose(landmarks, ctx, canvas.width, canvas.height);
        } else {
          setCoachFeedback('관절을 감지하지 못했습니다. 전신이 보이도록 카메라 각도를 조절하세요.');
        }
      });

      const camera = new mpCamera(videoRef.current, {
        onFrame: async () => {
          if (videoRef.current && activePoseInstance.current) {
            await activePoseInstance.current.send({ image: videoRef.current });
          }
        },
        width: 640,
        height: 480,
        facingMode: currentMode
      });

      activeCameraInstance.current = camera;
      await camera.start();

    } catch (err) {
      console.error('Camera access failed:', err);
      alert('카메라 스트림을 시작하지 못했습니다. 주소창 왼쪽의 카메라 차단 설정을 해제해 주세요.');
      setCameraActive(false);
      stopSpaceAmbient();
    }
  };

  const stopCamera = () => {
    setCameraActive(false);
    setPoseLoaded(false);
    setIsInverted(false);
    setIsCalibrated(false);
    setCalibrationCount(null);
    setSafetyWarning(false);
    setBalanceScore(100);
    setHipHeightOffset(0);
    setCoachFeedback('카메라를 활성화하고 해먹에 자세를 정렬하면 AI 분석이 시작됩니다.');

    stopWarningSound();
    // ⑤ 오디오 정지
    stopSpaceAmbient();

    if (activeCameraInstance.current) {
      try { activeCameraInstance.current.stop(); } catch (e) {}
      activeCameraInstance.current = null;
    }
    if (activePoseInstance.current) {
      try { activePoseInstance.current.close(); } catch (e) {}
      activePoseInstance.current = null;
    }

    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      }
    }
  };

  // 자세 분석 및 그리기 메인 엔진
  const analyzeAndDrawPose = (
    landmarks: any[], 
    ctx: CanvasRenderingContext2D, 
    width: number, 
    height: number
  ) => {
    const L_SHOULDER = 11;
    const R_SHOULDER = 12;
    const L_HIP = 23;
    const R_HIP = 24;
    const L_KNEE = 25;
    const R_KNEE = 26;
    const L_ANKLE = 27;
    const R_ANKLE = 28;
    const NOSE = 0; // 머리 대표 정렬점

    const hasBasePoints = landmarks[L_SHOULDER] && landmarks[R_SHOULDER] && landmarks[L_HIP] && landmarks[R_HIP];
    if (!hasBasePoints) {
      setCoachFeedback('카메라 앞에서 어깨와 골반이 보이도록 서거나 매달려 주세요.');
      return;
    }

    const shoulderY = (landmarks[L_SHOULDER].y + landmarks[R_SHOULDER].y) / 2;
    const hipY = (landmarks[L_HIP].y + landmarks[R_HIP].y) / 2;
    const shoulderX = (landmarks[L_SHOULDER].x + landmarks[R_SHOULDER].x) / 2;
    const hipX = (landmarks[L_HIP].x + landmarks[R_HIP].x) / 2;

    const inverted = (shoulderY - hipY) > 0.02;
    setIsInverted(inverted);

    const offset = parseFloat((shoulderY - hipY).toFixed(3));
    setHipHeightOffset(offset);

    const deltaX = Math.abs(shoulderX - hipX);
    const calculatedScore = Math.max(0, 100 - Math.min(100, Math.round(deltaX * 380)));
    setBalanceScore(calculatedScore);

    // ① 안전 제어: 영점 조절 완료된 무중력 역자세 상태에서 머리(Nose)가 바닥에 너무 인접한지 검사
    // Y축 0.82는 프레임의 바닥(1.0)에 가까운 상태로 부상 우려 구역임
    const isHeadTooLow = landmarks[NOSE] && landmarks[NOSE].y > 0.82;
    const isBadBalance = calculatedScore < 70;

    if (inverted && isCalibrated && (isHeadTooLow || isBadBalance)) {
      setSafetyWarning(true);
      startWarningSound(); // 경고음 가동

      if (isHeadTooLow) {
        const warningTxt = "위험! 머리가 바닥에 너무 가깝습니다. 즉시 상체를 일으키거나 매트를 짚고 복귀하세요!";
        setCoachFeedback(`🚨 ${warningTxt}`);
        speakFeedback(warningTxt);
      } else {
        const warningTxt = "경고! 자세의 좌우 비대칭이 심각합니다. 해먹 중심선으로 대칭 정렬을 확보하세요.";
        setCoachFeedback(`🚨 ${warningTxt}`);
        speakFeedback(warningTxt);
      }
    } else {
      setSafetyWarning(false);
      stopWarningSound(); // 정상 복귀 시 경고음 정지

      if (inverted) {
        if (calculatedScore > 88) {
          const fb = '완벽한 무중력 정렬 상태입니다! 척추 견인 효과가 극대화되는 중입니다.';
          setCoachFeedback(`✨ ${fb}`);
          speakFeedback(fb);
        } else {
          const fb = '안정적으로 무중력 자세를 유지하고 있습니다. 어깨의 힘을 편안하게 푸세요.';
          setCoachFeedback(`👍 ${fb}`);
          speakFeedback(fb);
        }
      } else {
        if (hipY < 0.45) {
          setCoachFeedback('공중 해먹 자세 탐지 중. 안심하고 서서히 머리를 떨어뜨리며 거꾸로 매달려보세요.');
        } else {
          setCoachFeedback('해먹 골반 정렬 중. 천골 부위에 해먹을 넓게 펴서 걸친 뒤 누우며 양발을 랩핑하세요.');
        }
      }
    }

    // 선 그리기
    const drawLine = (p1Idx: number, p2Idx: number, color: string, widthLine: number) => {
      const p1 = landmarks[p1Idx];
      const p2 = landmarks[p2Idx];
      if (!p1 || !p2) return;
      ctx.beginPath();
      ctx.moveTo(p1.x * width, p1.y * height);
      ctx.lineTo(p2.x * width, p2.y * height);
      ctx.strokeStyle = color;
      ctx.lineWidth = widthLine;
      ctx.stroke();
    };

    // 점 그리기
    const drawPoint = (pIdx: number, color: string, radius: number) => {
      const p = landmarks[pIdx];
      if (!p) return;
      ctx.beginPath();
      ctx.arc(p.x * width, p.y * height, radius, 0, 2 * Math.PI);
      ctx.fillStyle = color;
      ctx.fill();
    };

    // ① 안전 가이드 박스 (영점 조절 단계에서 캔버스 상단 중앙에 드로잉)
    if (!isCalibrated) {
      ctx.beginPath();
      ctx.rect(0.25 * width, 0.15 * height, 0.5 * width, 0.7 * height);
      ctx.lineWidth = 2;
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.4)';
      ctx.fillStyle = 'rgba(0, 240, 255, 0.03)';
      ctx.fill();
      ctx.stroke();
      
      ctx.font = 'bold 12px var(--font-ko)';
      ctx.fillStyle = 'var(--neon-cyan)';
      ctx.fillText('SAFE ZONE (안전 해먹 조절 구역)', 0.28 * width, 0.12 * height);
    }

    const skeletonColor = safetyWarning 
      ? 'rgba(255, 94, 126, 0.95)' 
      : inverted 
      ? 'rgba(0, 255, 136, 0.8)' 
      : 'rgba(0, 240, 255, 0.7)';

    const pointColor = safetyWarning 
      ? '#ff5e7e' 
      : inverted 
      ? '#00ff88' 
      : '#a855f7';

    drawLine(L_SHOULDER, R_SHOULDER, skeletonColor, 4);
    drawLine(L_HIP, R_HIP, skeletonColor, 4);
    drawLine(L_SHOULDER, L_HIP, skeletonColor, 3);
    drawLine(R_SHOULDER, R_HIP, skeletonColor, 3);
    drawLine(L_HIP, L_KNEE, skeletonColor, 3);
    drawLine(R_HIP, R_KNEE, skeletonColor, 3);
    drawLine(L_KNEE, L_ANKLE, skeletonColor, 3);
    drawLine(R_KNEE, R_ANKLE, skeletonColor, 3);

    const activePoints = [L_SHOULDER, R_SHOULDER, L_HIP, R_HIP, L_KNEE, R_KNEE, L_ANKLE, R_ANKLE];
    activePoints.forEach((idx) => {
      drawPoint(idx, pointColor, 6);
      drawPoint(idx, '#ffffff', 2);
    });
  };

  // 가상 자세 데모 시뮬레이션 모드 실행 로직
  const startSimulation = () => {
    stopCamera();
    setIsSimulating(true);
    setCameraActive(false);

    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    canvas.width = 640;
    canvas.height = 480;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // ⑤ 배경 앰비언트 가동
    startSpaceAmbient();

    // ① 모의 영점 조절
    setCalibrationCount(3);
    let count = 3;
    const countdown = setInterval(() => {
      count--;
      if (count <= 0) {
        clearInterval(countdown);
        setCalibrationCount(null);
        setIsCalibrated(true);
        speakFeedback("영점 조절이 완료되었습니다. 무중력 코칭을 개시합니다.");
      } else {
        setCalibrationCount(count);
      }
    }, 1000);

    let frame = 0;

    const runSimFrame = () => {
      if (!ctx || !canvasRef.current) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const phase = (frame % 400); 
      const transitionFactor = phase < 120 
        ? 0 
        : phase < 220
        ? (phase - 120) / 100 
        : phase < 320
        ? 1 
        : 1 - ((phase - 320) / 80);

      // ① 시뮬레이션 중 280~320 프레임 구간에서 일부러 머리를 밑바닥(0.85)으로 당겨 "위험 추락 센서" 작동을 연출!
      const simulateFallWarning = phase >= 280 && phase <= 315;
      const headYOffset = simulateFallWarning ? 0.08 : 0;

      const mockLandmarks = [
        // Index 0: NOSE (머리) - 위험 구역 진입 연출
        { x: 0.5, y: 0.77 + transitionFactor * 0.05 + headYOffset },
        ...Array(10).fill(null),
        { x: 0.44 - transitionFactor * 0.01, y: 0.65 + transitionFactor * 0.12 },
        { x: 0.56 + transitionFactor * 0.01, y: 0.65 + transitionFactor * 0.12 },
        ...Array(10).fill(null),
        { x: 0.46, y: 0.45 - transitionFactor * 0.18 },
        { x: 0.54, y: 0.45 - transitionFactor * 0.18 },
        { x: 0.45, y: 0.30 - transitionFactor * 0.15 },
        { x: 0.55, y: 0.30 - transitionFactor * 0.15 },
        { x: 0.46, y: 0.15 - transitionFactor * 0.06 },
        { x: 0.54, y: 0.15 - transitionFactor * 0.06 }
      ];

      analyzeAndDrawPose(mockLandmarks, ctx, canvas.width, canvas.height);

      ctx.beginPath();
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 1;
      for (let i = 0; i < canvas.width; i += 40) {
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
      }
      for (let j = 0; j < canvas.height; j += 40) {
        ctx.moveTo(0, j);
        ctx.lineTo(canvas.width, j);
      }
      ctx.stroke();

      ctx.font = 'bold 12px var(--font-en)';
      ctx.fillStyle = 'rgba(255, 240, 0, 0.7)';
      ctx.fillText(`SIMULATED DATA (CALIBRATION: ${isCalibrated ? 'ON' : 'OFF'} / PHASE: ${Math.round(transitionFactor * 100)}%)`, 20, 35);

      frame++;
      simTimerRef.current = requestAnimationFrame(runSimFrame);
    };

    simTimerRef.current = requestAnimationFrame(runSimFrame);
  };

  const stopSimulation = () => {
    setIsSimulating(false);
    setIsInverted(false);
    setIsCalibrated(false);
    setCalibrationCount(null);
    setSafetyWarning(false);
    setBalanceScore(100);
    setHipHeightOffset(0);
    setCoachFeedback('카메라를 활성화하고 해먹에 자세를 정렬하면 AI 분석이 시작됩니다.');

    stopWarningSound();
    stopSpaceAmbient();

    if (simTimerRef.current) {
      cancelAnimationFrame(simTimerRef.current);
      simTimerRef.current = null;
    }

    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      }
    }
  };

  const toggleCameraFacing = () => {
    setFacingMode(prev => prev === 'user' ? 'environment' : 'user');
  };

  return (
    <div className="mvp-container">
      <div className="mvp-intro">
        <div className="hero-tag" style={{ margin: '0 auto 1rem auto' }}>AI MOTION COACHING</div>
        <h2 className="mvp-title">AI 관절 감지 및 실시간 역자세 피드백</h2>
        <p className="mvp-desc">
          <strong>FlyAlign(플라이얼라인) 슬로건:</strong> 스마트폰 카메라 하나로 내 방을 가장 안전한 무중력 플라잉 요가 스튜디오로 만들어주는 AI 코치
        </p>
      </div>

      {scriptLoading ? (
        <div className="vision-card" style={{ width: '100%', maxWidth: '800px', height: '400px', justifyContent: 'center' }}>
          <div className="spinner" style={{ width: '40px', height: '40px', borderWidth: '3px' }}></div>
          <p style={{ marginTop: '1.5rem', color: 'var(--neon-cyan)' }}>AI 모션 인식 코어를 CDN에서 로딩하는 중입니다...</p>
        </div>
      ) : scriptError ? (
        <div className="vision-card" style={{ width: '100%', maxWidth: '800px', height: '400px', justifyContent: 'center' }}>
          <span style={{ fontSize: '3rem', color: 'var(--neon-coral)' }}>⚠️</span>
          <p style={{ marginTop: '1.5rem', color: 'var(--text-pure)', fontWeight: 'bold' }}>라이브러리 로드 실패</p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>인터넷 연결 상태를 확인하고 페이지를 새로고침 하세요.</p>
        </div>
      ) : (
        <div className="mvp-layout">
          {/* ① 위험 조건 도달 시 붉은 화면 테두리 플래시 알림 (.warning-flash) */}
          <div className={`vision-card ${safetyWarning ? 'warning-flash' : ''}`}>
            <div className="coach-status-header">
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                {isSimulating ? '📟 가상 데이터 시뮬레이션 구동 중' : cameraActive ? `🎥 실시간 카메라 피드 (${facingMode === 'user' ? '전면' : '후면'})` : '⚠️ 대기 상태'}
              </span>
              
              {isInverted ? (
                <div className="inversion-badge">무중력 상태 진입! (자세 유지 중)</div>
              ) : (
                <div className="normal-badge">대기 상태 (자세 준비)</div>
              )}
            </div>

            <div className="webcam-container">
              {/* ① 영점 조절 카운트다운 레이어 */}
              {calibrationCount !== null && (
                <div style={{
                  position: 'absolute',
                  top: 0, left: 0, width: '100%', height: '100%',
                  background: 'rgba(5, 5, 15, 0.85)',
                  zIndex: 20,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: '1rem'
                }}>
                  <div className="spinner" style={{ width: '30px', height: '30px', borderTopColor: 'var(--neon-cyan)' }}></div>
                  <h3 style={{ color: '#fff', fontSize: '1.25rem', fontWeight: 'bold' }}>⚙️ 카메라 영점 정렬 중...</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textAlign: 'center', maxWidth: '300px' }}>
                    안전구역 Safe Zone 프레임 박스 중앙에 해먹과 온몸을 밀착해 정렬해 주세요.
                  </p>
                  <span style={{ fontSize: '3rem', fontWeight: 'bold', color: 'var(--neon-cyan)', fontFamily: 'var(--font-en)' }}>{calibrationCount}</span>
                </div>
              )}

              {/* 🛸 게이미피케이션: 10초 홀드 시 캘린더 UFO 도장 획득 프로그레스 */}
              {holdTimer > 0 && (
                <div style={{
                  position: 'absolute',
                  bottom: '15px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'rgba(0, 255, 136, 0.15)',
                  border: '1px solid var(--neon-emerald)',
                  borderRadius: '8px',
                  padding: '0.4rem 1rem',
                  zIndex: 18,
                  fontSize: '0.8rem',
                  color: 'var(--neon-emerald)',
                  fontWeight: 'bold',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  backdropFilter: 'blur(5px)'
                }}>
                  <span>🛸 무중력 홀드 미션: {holdTimer} / 10초</span>
                  <div style={{ width: '60px', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ width: `${holdTimer * 10}%`, height: '100%', background: 'var(--neon-emerald)', transition: 'width 0.3s' }}></div>
                  </div>
                </div>
              )}

              {/* 전/후면 카메라 전환 버튼 */}
              {(cameraActive || isSimulating) && (
                <button 
                  className="camera-toggle-btn" 
                  onClick={toggleCameraFacing}
                  disabled={isSimulating}
                  style={{
                    position: 'absolute',
                    top: '15px',
                    right: '15px',
                    zIndex: 15,
                    background: 'rgba(5, 5, 15, 0.75)',
                    color: '#fff',
                    border: '1px solid var(--border-glass)',
                    padding: '0.5rem 0.85rem',
                    borderRadius: '8px',
                    fontSize: '0.8rem',
                    cursor: isSimulating ? 'not-allowed' : 'pointer',
                    backdropFilter: 'blur(5px)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    transition: 'var(--transition-smooth)'
                  }}
                >
                  🔄 {facingMode === 'user' ? '후면 카메라로 전환' : '전면 카메라로 전환'}
                </button>
              )}

              <video
                ref={videoRef}
                className="webcam-feed"
                autoPlay
                playsInline
                muted
                style={{ 
                  display: cameraActive ? 'block' : 'none',
                  transform: facingMode === 'user' ? 'scaleX(-1)' : 'none'
                }}
              />

              <canvas
                ref={canvasRef}
                className="overlay-canvas"
                style={{ 
                  display: (cameraActive || isSimulating) ? 'block' : 'none',
                  background: isSimulating ? '#080815' : 'transparent',
                  transform: (cameraActive && facingMode === 'user') ? 'scaleX(-1)' : 'none'
                }}
              />

              {!cameraActive && !isSimulating && (
                <div className="vision-placeholder">
                  <div className="placeholder-icon">🧘‍♂️</div>
                  <h3 style={{ color: '#fff', fontSize: '1.25rem' }}>카메라 시작 또는 가상 체험하기</h3>
                  <p className="camera-guide-text">
                    실제 해먹에 거꾸로 매달려 척추를 교정받으시려면 카메라를 활성화하세요. (프리미엄 구독 필요)
                    카메라 장비가 없다면 시뮬레이션 모드를 통해 AI 동작 교정 및 오디오 피드백을 테스트해 볼 수 있습니다.
                  </p>
                  
                  {!isSubscribed && (
                    <div style={{
                      background: 'rgba(168, 85, 247, 0.1)',
                      border: '1px solid rgba(168, 85, 247, 0.3)',
                      borderRadius: '8px',
                      padding: '0.75rem 1rem',
                      maxWidth: '400px',
                      fontSize: '0.85rem',
                      color: 'var(--text-bright)',
                      marginBottom: '1rem',
                      textAlign: 'center'
                    }}>
                      🔒 실시간 웹캠 분석은 <strong>프리미엄 멤버십</strong> 구독이 필요합니다.
                    </div>
                  )}

                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="start-camera-btn" onClick={handleRequestCamera}>
                      카메라 연결하기
                    </button>
                    <button 
                      className="start-camera-btn" 
                      style={{ 
                        background: 'transparent', 
                        color: 'var(--neon-cyan)', 
                        border: '1px solid var(--neon-cyan)',
                        boxShadow: 'none'
                      }}
                      onClick={startSimulation}
                    >
                      시뮬레이션 체험
                    </button>
                  </div>
                </div>
              )}
            </div>

            {(cameraActive || isSimulating) && (
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', zIndex: 6 }}>
                {cameraActive ? (
                  <button 
                    className="start-camera-btn" 
                    style={{ background: 'var(--neon-coral)', color: '#fff', boxShadow: 'none' }}
                    onClick={stopCamera}
                  >
                    카메라 연결 종료
                  </button>
                ) : (
                  <button 
                    className="start-camera-btn" 
                    style={{ background: 'var(--neon-coral)', color: '#fff', boxShadow: 'none' }}
                    onClick={stopSimulation}
                  >
                    시뮬레이션 종료
                  </button>
                )}
                
                {!isSimulating && cameraActive && !poseLoaded && (
                  <div className="loading-indicator">
                    <div className="spinner"></div>
                    <span>AI 엔진 초기 구동 중...</span>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="feedback-card">
            <h3 className="panel-title">
              <span>AI 실시간 분석 및 피드백</span>
              {isInverted && <span style={{ color: 'var(--neon-emerald)', fontSize: '1.5rem', animation: 'float 2s infinite' }}>🌀</span>}
            </h3>

            {/* ① 위험 조건 도달 시 피드백 박스 붉은색 테두리 반영 */}
            <div className={`feedback-bubble ${safetyWarning ? 'warning-flash' : ''}`} style={safetyWarning ? { borderColor: 'var(--neon-coral)' } : {}}>
              <p className={`feedback-text ${isInverted && (balanceScore < 85 || safetyWarning) ? 'warning' : ''}`} style={safetyWarning ? { color: 'var(--neon-coral)', fontWeight: 'bold' } : {}}>
                {coachFeedback}
              </p>
            </div>

            <div className="metrics-list">
              <div className="metric-item">
                <span className="metric-label">자세 감지 모드</span>
                <span className="metric-val" style={{ color: isInverted ? 'var(--neon-emerald)' : 'var(--neon-cyan)' }}>
                  {isInverted ? '역자세 (Inversion)' : '일반 자세 (Standing)'}
                </span>
              </div>

              <div className="metric-item">
                <span className="metric-label">골반 좌우 균형도</span>
                <span className={`metric-val ${isInverted ? 'active-green' : ''}`}>
                  {isInverted ? `${balanceScore}%` : '-'}
                </span>
              </div>

              <div className="metric-item">
                <span className="metric-label">중력 반전 깊이 (Offset)</span>
                <span className="metric-val" style={{ color: hipHeightOffset > 0 ? 'var(--neon-emerald)' : 'var(--text-muted)' }}>
                  {hipHeightOffset > 0 ? `+${hipHeightOffset}m` : `${hipHeightOffset}m`}
                </span>
              </div>

              <div className="metric-item">
                <span className="metric-label">AI 코치 상태</span>
                <span className="metric-val">
                  {(cameraActive || isSimulating) ? '분석 중 (ACTIVE)' : '대기 (STANDBY)'}
                </span>
              </div>
            </div>

            <div style={{ marginTop: '2rem', fontSize: '0.85rem', color: 'var(--text-dark)', lineHeight: '1.5' }}>
              <p>💡 <strong>역자세 판별 및 안전 경고 작동 원리:</strong></p>
              <p style={{ marginTop: '0.4rem' }}>
                영점 조절(Calibration) 완료 후 역자세 상태에서 머리(Nose) 정렬점이 프레임 최하단 임계치($y&gt;0.82$)를 초과하여 바닥 충돌 위험이 크거나, 골반의 좌우 뒤틀림이 심해 균형도 점수가 $70\%$ 미만으로 급락하면 **붉은색 경보 플래시**와 **긴급 알림 사운드**가 가동되며 AI 음성 낭독 코칭이 실행됩니다.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 카메라 권한 가이드 모달 */}
      {showPermissionModal && (
        <div className="modal-backdrop">
          <div className="modal-content camera-guide-modal" style={{ maxWidth: '480px' }}>
            <button className="modal-close-btn" onClick={() => setShowPermissionModal(false)}>&times;</button>
            <h3 className="modal-title">🎥 카메라 권한 승인 및 배치 가이드</h3>
            <p className="modal-subtitle" style={{ marginBottom: '1.5rem' }}>안전하고 정확한 3D 자세 인식을 시작하기 전 아래 단계를 확인하세요.</p>
            
            <div style={{ textAlign: 'left', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-glass)', borderRadius: '12px', padding: '1.25rem', marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <span style={{ background: 'rgba(0, 240, 255, 0.1)', color: 'var(--neon-cyan)', borderRadius: '50%', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 'bold', flexShrink: 0 }}>1</span>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-bright)', lineHeight: '1.4' }}>
                  브라우저 상단(혹은 주소창 주변)에 <strong>'카메라 권한을 허용하겠습니까?'</strong>라는 메시지가 뜨면 반드시 <strong>[허용(Allow)]</strong>을 눌러주셔야 카메라가 작동합니다.
                </p>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <span style={{ background: 'rgba(0, 240, 255, 0.1)', color: 'var(--neon-cyan)', borderRadius: '50%', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 'bold', flexShrink: 0 }}>2</span>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-bright)', lineHeight: '1.4' }}>
                  해먹 전체와 머리부터 발목까지 사용자의 <strong>전신</strong>이 모두 카메라 프레임 화면 안에 비칠 수 있도록 카메라를 <strong>2~3m 앞</strong>에 적절히 세워 주세요.
                </p>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <span style={{ background: 'rgba(0, 240, 255, 0.1)', color: 'var(--neon-cyan)', borderRadius: '50%', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 'bold', flexShrink: 0 }}>3</span>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-bright)', lineHeight: '1.4' }}>
                  어두운 방보다는 <strong>밝은 조명</strong> 환경에서 AI가 관절의 위치(Shoulder, Hip, Knee 등)를 훨씬 정확하게 인식합니다.
                </p>
              </div>
            </div>

            <button 
              className="start-camera-btn" 
              style={{ width: '100%', padding: '0.95rem' }} 
              onClick={handleConfirmPermission}
            >
              카메라 켜기 및 권한 요청
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
