import {
  AlertTriangle,
  ArrowLeft,
  Camera,
  CheckCircle2,
  CircleHelp,
  LoaderCircle,
  RotateCcw,
  ShieldCheck,
  Square,
  Video,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { assessmentTests } from './data'
import { PoseSkeletonOverlay } from './components/PoseSkeletonOverlay'
import { useCameraStream } from './useCameraStream'

type CaptureState = 'preview' | 'recording' | 'review' | 'submitted'

function formatDuration(seconds: number) {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`
}

function getPositioningTips(testId: string) {
  if (testId === 'push-up' || testId === 'sit-up') {
    return [
      'Place the camera at a side angle to the movement area.',
      'Keep your full movement area visible with the device stable.',
      'Use even lighting and remove obstacles from the floor.',
    ]
  }
  if (testId === 'height-weight') {
    return [
      'Position the camera level and include your full standing posture.',
      'Use a plain background and even lighting.',
      'Enter measurements yourself; the camera does not measure height or weight.',
    ]
  }
  return [
    'Place the camera far enough away to keep your full body in frame.',
    'Keep the device steady on a secure surface.',
    'Use a clear area with even lighting and no obstacles.',
  ]
}

export function CameraAssessmentPage() {
  const { testId = '' } = useParams()
  const navigate = useNavigate()
  const test = assessmentTests.find((item) => item.id === testId)
  const camera = useCameraStream()
  const liveVideoRef = useRef<HTMLVideoElement>(null)
  const recorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])
  const clipUrlRef = useRef<string | null>(null)
  const recordingStartedAtRef = useRef<number | null>(null)
  const [captureState, setCaptureState] = useState<CaptureState>('preview')
  const [recordedVideoUrl, setRecordedVideoUrl] = useState<string | null>(null)
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [recordingError, setRecordingError] = useState('')

  useEffect(() => {
    if (liveVideoRef.current) {
      liveVideoRef.current.srcObject = camera.stream
    }
  }, [camera.stream])

  useEffect(() => {
    if (captureState !== 'recording') {
      return
    }

    const intervalId = window.setInterval(() => {
      const startedAt = recordingStartedAtRef.current
      if (startedAt !== null) {
        setElapsedSeconds(Math.floor((Date.now() - startedAt) / 1000))
      }
    }, 250)

    return () => window.clearInterval(intervalId)
  }, [captureState])

  useEffect(
    () => () => {
      const recorder = recorderRef.current
      if (recorder?.state === 'recording') {
        recorder.onstop = null
        recorder.onerror = null
        recorder.stop()
      }
      if (clipUrlRef.current) {
        URL.revokeObjectURL(clipUrlRef.current)
        clipUrlRef.current = null
      }
    },
    [],
  )

  if (!test) {
    return <Navigate replace to="/assessment" />
  }

  const canRecord =
    camera.stream !== null && typeof MediaRecorder !== 'undefined'
  const usesRepCounter = test.id === 'push-up' || test.id === 'sit-up'
  const positioningTips = getPositioningTips(test.id)

  function clearRecordedClip() {
    if (clipUrlRef.current) {
      URL.revokeObjectURL(clipUrlRef.current)
      clipUrlRef.current = null
    }
    setRecordedVideoUrl(null)
  }

  function startRecording() {
    if (!camera.stream) {
      setRecordingError('Enable the camera before starting a recording.')
      return
    }
    if (typeof MediaRecorder === 'undefined') {
      setRecordingError(
        'Video recording is not supported in this browser. You can still use the live camera preview.',
      )
      return
    }

    clearRecordedClip()
    setRecordingError('')
    chunksRef.current = []

    let recorder: MediaRecorder | null = null
    try {
      const supportedMimeType =
        typeof MediaRecorder.isTypeSupported === 'function'
          ? [
              'video/webm;codecs=vp9',
              'video/webm;codecs=vp8',
              'video/webm',
            ].find((mimeType) => MediaRecorder.isTypeSupported(mimeType))
          : undefined
      recorder = supportedMimeType
        ? new MediaRecorder(camera.stream, { mimeType: supportedMimeType })
        : new MediaRecorder(camera.stream)

      const activeRecorder = recorder
      activeRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data)
        }
      }
      activeRecorder.onerror = () => {
        if (recorderRef.current === activeRecorder) {
          recorderRef.current = null
        }
        recordingStartedAtRef.current = null
        activeRecorder.onstop = null
        if (activeRecorder.state === 'recording') {
          activeRecorder.stop()
        }
        setRecordingError(
          'The recording stopped unexpectedly. Check the camera and try again.',
        )
        setCaptureState('preview')
      }
      activeRecorder.onstop = () => {
        const clip = new Blob(chunksRef.current, {
          type: activeRecorder.mimeType || 'video/webm',
        })
        if (clip.size === 0) {
          setRecordingError(
            'No video data was captured. Check camera access and try again.',
          )
          setCaptureState('preview')
          return
        }

        const clipUrl = URL.createObjectURL(clip)
        clipUrlRef.current = clipUrl
        setRecordedVideoUrl(clipUrl)
        setCaptureState('review')
      }

      recorderRef.current = activeRecorder
      activeRecorder.start()
      recordingStartedAtRef.current = Date.now()
      setElapsedSeconds(0)
      setCaptureState('recording')
    } catch (error) {
      if (recorder?.state === 'recording') {
        recorder.onstop = null
        recorder.onerror = null
        recorder.stop()
      }
      if (recorderRef.current === recorder) {
        recorderRef.current = null
      }
      recordingStartedAtRef.current = null
      setRecordingError(
        error instanceof Error
          ? error.message
          : 'Unable to start video recording in this browser.',
      )
    }
  }

  function stopRecording() {
    const recorder = recorderRef.current
    if (!recorder || recorder.state !== 'recording') {
      return
    }

    const startedAt = recordingStartedAtRef.current
    if (startedAt !== null) {
      setElapsedSeconds(Math.floor((Date.now() - startedAt) / 1000))
    }
    recorder.stop()
    recorderRef.current = null
    recordingStartedAtRef.current = null
  }

  function retake() {
    clearRecordedClip()
    setElapsedSeconds(0)
    setRecordingError('')
    setCaptureState('preview')
    if (!camera.stream) {
      void camera.startCamera()
    }
  }

  function submitPreview() {
    if (!recordedVideoUrl) {
      setRecordingError('Record a clip before submitting the preview.')
      return
    }
    camera.stopCamera()
    setCaptureState('submitted')
  }

  function returnToAssessment() {
    camera.stopCamera()
    navigate('/assessment')
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-48 top-1/4 size-[32rem] rounded-full bg-lime/5 blur-[110px]" />
        <div className="absolute -right-52 -top-40 size-[30rem] rounded-full bg-cyan/5 blur-[110px]" />
      </div>

      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 pb-8 sm:px-7 lg:px-10">
        <header className="flex items-center justify-between gap-3 border-b border-line py-4 sm:py-5">
          <Button onClick={returnToAssessment} variant="ghost">
            <ArrowLeft aria-hidden="true" className="mr-2" size={16} />
            Assessment tests
          </Button>
          <Badge tone="cyan">CAMERA PREVIEW</Badge>
        </header>

        <main className="flex-1 py-7 sm:py-9">
          <div className="mb-6">
            <p className="text-xs font-semibold tracking-[0.16em] text-muted">
              {test.name.toUpperCase()}
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-copy sm:text-4xl">
              Camera-based assessment
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-muted sm:text-base">
              Use your camera for a local video preview. Pose guidance and
              movement feedback are static placeholders; no AI model is running.
            </p>
          </div>

          <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.55fr)_minmax(18rem,0.8fr)]">
            <section aria-label="Camera preview" className="space-y-4">
              {(captureState === 'review' || captureState === 'submitted') &&
              recordedVideoUrl ? (
                <div className="overflow-hidden rounded-2xl border border-line bg-black shadow-card">
                  <video
                    className="aspect-video max-h-[70vh] w-full bg-black object-contain"
                    controls
                    playsInline
                    src={recordedVideoUrl}
                  >
                    Your browser does not support local video playback.
                  </video>
                </div>
              ) : null}

              {camera.status === 'active' &&
              captureState !== 'review' &&
              captureState !== 'submitted' ? (
                <div className="relative overflow-hidden rounded-2xl border border-line bg-black shadow-card">
                  <video
                    autoPlay
                    className="aspect-video max-h-[70vh] w-full bg-black object-contain"
                    muted
                    playsInline
                    ref={liveVideoRef}
                  />
                  <PoseSkeletonOverlay />
                  <div className="absolute left-3 top-3 flex items-center gap-2 rounded-full border border-line bg-ink-950/75 px-3 py-1.5 text-xs text-copy backdrop-blur">
                    <span
                      className={`size-2 rounded-full ${
                        captureState === 'recording'
                          ? 'animate-pulse bg-red-400'
                          : 'bg-lime'
                      }`}
                    />
                    {captureState === 'recording'
                      ? 'Recording'
                      : 'Camera preview'}
                  </div>
                </div>
              ) : null}

              {camera.status !== 'active' && captureState !== 'submitted' ? (
                <Card
                  as="section"
                  className="grid min-h-64 place-items-center border-dashed text-center sm:min-h-80"
                >
                  <div className="max-w-md py-5">
                    <span className="mx-auto grid size-14 place-items-center rounded-2xl border border-lime/20 bg-lime/10 text-lime">
                      {camera.status === 'requesting' ? (
                        <LoaderCircle
                          aria-hidden="true"
                          className="animate-spin"
                          size={25}
                        />
                      ) : (
                        <Camera aria-hidden="true" size={25} />
                      )}
                    </span>
                    <h2 className="mt-5 text-xl font-semibold text-copy">
                      {camera.status === 'requesting'
                        ? 'Waiting for camera permission'
                        : camera.status === 'error'
                          ? 'Camera unavailable'
                          : 'Enable your camera'}
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {camera.status === 'error'
                        ? camera.error
                        : 'Your browser will ask for camera access. Video remains on this device; Submit only marks the local preview as reviewed.'}
                    </p>
                    <Button
                      className="mt-5"
                      disabled={camera.status === 'requesting'}
                      onClick={() => void camera.startCamera()}
                    >
                      <Camera aria-hidden="true" className="mr-2" size={16} />
                      {camera.status === 'error'
                        ? 'Try camera again'
                        : camera.status === 'requesting'
                          ? 'Requesting access…'
                          : 'Enable camera'}
                    </Button>
                  </div>
                </Card>
              ) : null}

              {camera.status === 'active' ? (
                <Card as="div" className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-xl border border-line bg-ink-950/40 text-cyan">
                      <Video aria-hidden="true" size={18} />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-copy">
                        Recording timer
                      </p>
                      <p
                        aria-live="off"
                        className="font-mono text-lg tabular-nums text-lime"
                      >
                        {formatDuration(elapsedSeconds)}
                      </p>
                    </div>
                  </div>
                  {captureState === 'recording' ? (
                    <Button onClick={stopRecording} variant="secondary">
                      <Square
                        aria-hidden="true"
                        className="mr-2 fill-current"
                        size={14}
                      />
                      Stop recording
                    </Button>
                  ) : captureState === 'preview' ? (
                    <Button disabled={!canRecord} onClick={startRecording}>
                      <span className="mr-2 size-2 rounded-full bg-red-500" />
                      Start recording
                    </Button>
                  ) : (
                    <Button onClick={retake} variant="secondary">
                      <RotateCcw
                        aria-hidden="true"
                        className="mr-2"
                        size={15}
                      />
                      Retake
                    </Button>
                  )}
                  {captureState !== 'recording' ? (
                    <Button onClick={camera.stopCamera} variant="ghost">
                      Stop camera
                    </Button>
                  ) : null}
                </Card>
              ) : null}

              {captureState === 'submitted' ? (
                <Card
                  as="section"
                  className="border-lime/20"
                  role="status"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-lime"
                      size={20}
                    />
                    <div>
                      <h2 className="font-semibold text-copy">
                        Preview submitted locally
                      </h2>
                      <p className="mt-1 text-sm leading-6 text-muted">
                        Nothing was uploaded and no pose or fitness analysis
                        was performed. The clip remains available only in this
                        browser session.
                      </p>
                    </div>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Button onClick={retake} variant="secondary">
                      <RotateCcw
                        aria-hidden="true"
                        className="mr-2"
                        size={15}
                      />
                      Retake
                    </Button>
                    <Button onClick={returnToAssessment} variant="ghost">
                      Return to assessment
                    </Button>
                  </div>
                </Card>
              ) : null}

              {(captureState === 'review' || captureState === 'submitted') &&
              recordedVideoUrl ? (
                <Card as="div" className="flex flex-wrap items-center justify-between gap-3">
                  {captureState !== 'submitted' ? (
                    <p className="text-xs leading-5 text-muted">
                      Local video preview. No AI overlay or analysis has been
                      applied.
                    </p>
                  ) : (
                    <p className="text-xs leading-5 text-muted">
                      Local clip · {formatDuration(elapsedSeconds)}
                    </p>
                  )}
                  {captureState === 'review' ? (
                    <div className="flex gap-2">
                      <Button onClick={retake} variant="secondary">
                        <RotateCcw
                          aria-hidden="true"
                          className="mr-2"
                          size={15}
                        />
                        Retake
                      </Button>
                      <Button onClick={submitPreview}>Submit</Button>
                    </div>
                  ) : null}
                </Card>
              ) : null}

              {recordingError ? (
                <p className="flex items-start gap-2 text-sm text-red-300" role="alert">
                  <AlertTriangle
                    aria-hidden="true"
                    className="mt-0.5 shrink-0"
                    size={16}
                  />
                  {recordingError}
                </p>
              ) : null}
              {camera.status === 'active' && !canRecord ? (
                <p className="text-xs leading-5 text-muted" role="status">
                  This browser can show the live camera preview but does not
                  support local video recording.
                </p>
              ) : null}
            </section>

            <aside className="space-y-4">
              <Card as="section">
                <div className="flex items-center gap-2">
                  <CircleHelp
                    aria-hidden="true"
                    className="text-cyan"
                    size={18}
                  />
                  <h2 className="font-semibold text-copy">
                    Body positioning guide
                  </h2>
                </div>
                <ul className="mt-4 space-y-3">
                  {positioningTips.map((tip) => (
                    <li
                      className="flex gap-2.5 text-xs leading-5 text-muted"
                      key={tip}
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 size-1.5 shrink-0 rounded-full bg-lime"
                      />
                      {tip}
                    </li>
                  ))}
                </ul>
              </Card>

              {usesRepCounter ? (
                <Card as="section">
                  <p className="text-xs font-semibold tracking-[0.14em] text-muted">
                    REP COUNTER
                  </p>
                  <p className="mt-2 text-4xl font-semibold tabular-nums text-copy">
                    —
                  </p>
                  <p className="mt-1 text-xs leading-5 text-muted">
                    Placeholder only. Repetitions are not detected or counted.
                  </p>
                </Card>
              ) : null}

              <Card as="section" className="border-cyan/15">
                <div className="flex items-center gap-2">
                  <ShieldCheck
                    aria-hidden="true"
                    className="text-cyan"
                    size={18}
                  />
                  <h2 className="font-semibold text-copy">Movement feedback</h2>
                </div>
                <Badge className="mt-3" tone="cyan">
                  MODEL NOT CONNECTED
                </Badge>
                <p className="mt-3 text-xs leading-5 text-muted">
                  {camera.status === 'active'
                    ? 'Camera preview is active. No pose estimation, rep detection, or form feedback is running.'
                    : 'Movement feedback will appear here after a computer-vision model is integrated. Nothing is being analyzed now.'}
                </p>
              </Card>
            </aside>
          </div>

          <div className="mt-7 flex items-center gap-2 border-t border-line pt-5 text-xs leading-5 text-muted">
            <ShieldCheck
              aria-hidden="true"
              className="shrink-0 text-lime"
              size={16}
            />
            Camera access is requested only after you choose Enable camera.
            Closing or leaving this screen stops the camera stream.
          </div>
        </main>
      </div>
    </div>
  )
}
