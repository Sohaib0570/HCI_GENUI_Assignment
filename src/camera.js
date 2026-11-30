import { expressionSuggestion, moods } from './moods.js';

const CDN = 'https://cdn.jsdelivr.net/npm/@vladmandic/face-api@1.7.15';
let libraryPromise;
function loadModel() {
  if (libraryPromise) return libraryPromise;
  libraryPromise = (async () => {
    if (!window.faceapi) await new Promise((resolve, reject) => {
      const script = document.createElement('script');
      const timeout = setTimeout(() => { script.remove(); reject(new Error('Model download timed out. Check your connection or select a mood manually.')); }, 30000);
      script.src = `${CDN}/dist/face-api.js`;
      script.crossOrigin = 'anonymous';
      script.onload = () => { clearTimeout(timeout); resolve(); };
      script.onerror = () => { clearTimeout(timeout); script.remove(); reject(new Error('The expression library could not load. You can still select a mood manually.')); };
      document.head.append(script);
    });
    const api = window.faceapi;
    if (!api) throw new Error('The expression library is unavailable. Please choose a mood manually.');
    await Promise.race([
      Promise.all([api.nets.tinyFaceDetector.loadFromUri(`${CDN}/model`), api.nets.faceExpressionNet.loadFromUri(`${CDN}/model`)]),
      new Promise((_, reject) => setTimeout(() => reject(new Error('The model download timed out. Please try again or choose a mood manually.')), 30000))
    ]);
    return api;
  })().catch(error => { libraryPromise = null; throw error; });
  return libraryPromise;
}

export function setupCamera(onChoose) {
  const $ = id => document.getElementById(id);
  const dialog = $('camera-dialog'), video = $('camera-video'), start = $('start-camera'), stop = $('stop-camera'), apply = $('apply-suggestion'), status = $('camera-status');
  let stream = null, timer = null, generation = 0, suggestion = null, streak = 0, previous = null;
  const setStatus = text => { status.textContent = text; };
  function stopStream(message) {
    generation++;
    clearTimeout(timer);
    stream?.getTracks().forEach(track => track.stop());
    stream = null; video.srcObject = null;
    $('camera-placeholder').hidden = false;
    start.hidden = false; start.disabled = false; start.textContent = 'Enable camera ↗'; stop.hidden = true; apply.hidden = true;
    suggestion = null; streak = 0; previous = null;
    if (message) setStatus(message);
  }
  $('camera-button').addEventListener('click', () => { setStatus('Nothing is recorded, stored, or uploaded. The expression model downloads only when you start.'); dialog.showModal(); });
  start.addEventListener('click', async () => {
    stopStream();
    const session = generation;
    start.disabled = true; start.textContent = 'Starting…'; stop.hidden = false;
    try {
      if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) throw new Error('Camera access needs localhost or HTTPS in a supported browser. Manual mood selection always works.');
      setStatus('Waiting for camera permission…');
      const nextStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } }, audio: false });
      if (session !== generation || !dialog.open) { nextStream.getTracks().forEach(track => track.stop()); return; }
      stream = nextStream; video.srcObject = stream; await video.play();
      if (session !== generation) return;
      $('camera-placeholder').hidden = true;
      setStatus('Camera is on. Downloading the expression model; first use may take a moment…');
      const api = await loadModel();
      if (session !== generation) return;
      start.hidden = true;
      async function estimate() {
        if (session !== generation || !dialog.open) return;
        try {
          const faces = await api.detectAllFaces(video, new api.TinyFaceDetectorOptions({ inputSize: 224, scoreThreshold: 0.5 })).withFaceExpressions();
          if (session !== generation) return;
          const candidate = faces.length === 1 ? expressionSuggestion(faces[0].expressions) : null;
          if (!candidate) {
            previous = null; streak = 0; suggestion = null; apply.hidden = true;
            setStatus(faces.length > 1 ? 'More than one face is visible. This demo supports one visitor at a time.' : faces.length === 0 ? 'No face found. Face the camera in even lighting, or choose a mood manually.' : 'No clear happy, neutral, or sad expression. You can choose how you feel manually.');
          } else {
            streak = previous === candidate.mood ? streak + 1 : 1; previous = candidate.mood;
            if (streak >= 3) {
              suggestion = candidate.mood; apply.hidden = false; apply.textContent = `Use ${moods[suggestion].label.toLowerCase()} experience ↗`;
              setStatus(`Expression estimate: ${suggestion}. This is a model suggestion, not a measurement of your feelings. Apply it only if it fits.`);
            } else { suggestion = null; apply.hidden = true; setStatus('Checking for a consistent expression…'); }
          }
          timer = setTimeout(estimate, 650);
        } catch { if (session === generation) stopStream('Expression estimation could not run on this device. Please choose a mood manually.'); }
      }
      estimate();
    } catch (error) {
      if (session !== generation) return;
      const messages = { NotAllowedError: 'Camera permission was denied. You can choose your mood manually, or allow the camera in your browser settings.', NotFoundError: 'No camera was found. Please choose a mood manually.', NotReadableError: 'The camera is unavailable or is being used by another app. Please choose a mood manually.' };
      stopStream(messages[error.name] || error.message || 'Could not start the camera. Please choose a mood manually.');
    }
  });
  apply.addEventListener('click', () => { if (!suggestion) return; onChoose(suggestion); dialog.close(); });
  stop.addEventListener('click', () => stopStream('Camera stopped. You can restart it or choose a mood manually.'));
  dialog.addEventListener('close', () => stopStream());
  document.addEventListener('visibilitychange', () => { if (document.hidden) stopStream('Camera stopped while the tab was hidden. Restart whenever you’re ready.'); });
  window.addEventListener('pagehide', () => stopStream());
}
