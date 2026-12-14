import { useCallback, useEffect, useRef, useState } from 'react'

export type CameraStatus = 'idle' | 'requesting' | 'active' | 'error'

function stopTracks(stream: MediaStream | null) {
  stream?.getTracks().forEach((track) => track.stop())
}

function getCameraErrorMessage(error: unknown) {
  const errorName =
    error instanceof Error
      ? error.name
      : typeof error === 'object' && error !== null && 'name' in error
        ? String(error.name)
        : ''

  if (
    errorName === 'CameraUnavailableError' ||
    (error instanceof Error && error.message === 'CameraUnavailableError')
  ) {
    return 'Camera access is not available in this browser or page context. Use a supported browser on HTTPS or localhost.'
  }
  if (errorName === 'NotAllowedError' || errorName === 'SecurityError') {
    return 'Camera permission was denied. Allow camera access in your browser settings, then try again.'
  }
  if (errorName === 'NotFoundError' || errorName === 'DevicesNotFoundError') {
    return 'No camera was found. Connect a camera or use a device with a built-in camera.'
  }
  if (errorName === 'NotReadableError' || errorName === 'TrackStartError') {
    return 'The camera could not be opened. It may be in use by another application.'
  }
  if (errorName === 'OverconstrainedError') {
    return 'The available camera does not meet the requested video settings.'
  }

  return 'Unable to access the camera. Check your device and browser permissions, then try again.'
}

export function useCameraStream() {
  const [stream, setStream] = useState<MediaStream | null>(null)
  const [status, setStatus] = useState<CameraStatus>('idle')
  const [error, setError] = useState('')
  const streamRef = useRef<MediaStream | null>(null)
  const requestIdRef = useRef(0)
  const isRequestingRef = useRef(false)

  const stopCamera = useCallback(() => {
    requestIdRef.current += 1
    isRequestingRef.current = false
    stopTracks(streamRef.current)
    streamRef.current = null
    setStream(null)
    setStatus('idle')
    setError('')
  }, [])

  const startCamera = useCallback(async () => {
    if (isRequestingRef.current) {
      return false
    }

    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices ||
      typeof navigator.mediaDevices.getUserMedia !== 'function'
    ) {
      setStatus('error')
      setError(getCameraErrorMessage(new Error('CameraUnavailableError')))
      return false
    }

    stopTracks(streamRef.current)
    streamRef.current = null
    const requestId = requestIdRef.current + 1
    requestIdRef.current = requestId
    isRequestingRef.current = true
    setStatus('requesting')
    setError('')

    try {
      const nextStream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: {
          facingMode: { ideal: 'user' },
          height: { ideal: 720 },
          width: { ideal: 1280 },
        },
      })

      if (requestId !== requestIdRef.current) {
        stopTracks(nextStream)
        return false
      }

      streamRef.current = nextStream
      setStream(nextStream)
      setStatus('active')
      return true
    } catch (cameraError) {
      if (requestId === requestIdRef.current) {
        setError(getCameraErrorMessage(cameraError))
        setStatus('error')
      }
      return false
    } finally {
      if (requestId === requestIdRef.current) {
        isRequestingRef.current = false
      }
    }
  }, [])

  useEffect(
    () => () => {
      requestIdRef.current += 1
      isRequestingRef.current = false
      stopTracks(streamRef.current)
      streamRef.current = null
    },
    [],
  )

  return { error, startCamera, status, stopCamera, stream }
}
