// @ts-nocheck
/* eslint-disable */
import { useEffect, useRef, useState } from 'react';
import Tutorial from './components/Tutorial';
import Camera from './components/Camera';
import { acquireCameraStream } from '@/lib/apps/camera-access';
import './App.css';

function App() {
  const [session, setSession] = useState(null);
  const [cameraRequestState, setCameraRequestState] = useState('idle');
  const request = useRef(0);
  const active = useRef(null);

  function release() {
    request.current++;
    active.current?.getTracks().forEach(track => track.stop());
    active.current = null;
  }

  useEffect(() => release, []);

  const handleStart = async (jutsuId = null) => {
    if (cameraRequestState === 'requesting') return;
    // 一次明确点击只请求一次取流。授权晚于离开页面时也要释放摄像头。
    const attempt = ++request.current;
    setCameraRequestState('requesting');
    const access = await acquireCameraStream();
    if (attempt !== request.current) {
      if (access.ok) access.stream.getTracks().forEach(track => track.stop());
      return;
    }
    if (!access.ok) {
      setCameraRequestState(access.reason);
      return;
    }
    active.current = access.stream;
    setCameraRequestState('idle');
    setSession({ stream: access.stream, jutsuId });
  };

  const back = () => {
    release();
    setSession(null);
  };

  if (!session) return <Tutorial onStart={handleStart} cameraRequestState={cameraRequestState} />;
  return (
    <div className="camera-view">
      <Camera
        stream={session.stream}
        initialJutsu={session.jutsuId}
        onRetry={() => {
          back();
          void handleStart(session.jutsuId);
        }}
        onBack={back}
      />
    </div>
  );
}

export default App;
