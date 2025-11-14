import React, { useState, useRef, useCallback, useEffect } from 'react';
import { LiveAnalysisData } from '../types';

const RECORDING_DURATION = 15; // in seconds

interface LivePerformanceProps {
    onAnalyze: (data: LiveAnalysisData) => void;
}

const blobToBase64 = (blob: Blob): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (reader.result) {
          resolve((reader.result as string).split(',')[1]);
        } else {
          reject(new Error("Failed to read blob as Base64."));
        }
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
};

const CameraIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.776 48.776 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z" /></svg>
);
const VideoIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9A2.25 2.25 0 0 0 4.5 18.75Z" /></svg>
);


const LivePerformance: React.FC<LivePerformanceProps> = ({ onAnalyze }) => {
    const [videoFile, setVideoFile] = useState<File | null>(null);
    const [videoPreviewUrl, setVideoPreviewUrl] = useState<string | null>(null);
    const [description, setDescription] = useState<string>('');
    const [stream, setStream] = useState<MediaStream | null>(null);
    const [isRecording, setIsRecording] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [countdown, setCountdown] = useState<number>(0);
    const [error, setError] = useState<string | null>(null);
    const [isLiveSupported, setIsLiveSupported] = useState(true);
    
    const videoRef = useRef<HTMLVideoElement>(null);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const recordedChunksRef = useRef<Blob[]>([]);

    useEffect(() => {
        if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
            setIsLiveSupported(false);
        }
    }, []);
    
    const cleanupStream = useCallback(() => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            setStream(null);
        }
    }, [stream]);

    const handleStartCamera = async () => {
        setError(null);
        if (stream) {
            cleanupStream();
            return;
        }

        if (!isLiveSupported) {
            setError("Your browser does not support live recording. Please use the upload option instead.");
            return;
        }

        // Clear video file if switching to camera
        setVideoFile(null);
        setVideoPreviewUrl(null);

        try {
            const userStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
            setStream(userStream);
        } catch (err) {
            console.error("Camera access denied:", err);
            setError("Camera access is required. Please enable it in your browser settings.");
        }
    };

    const handleVideoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > 50 * 1024 * 1024) { // 50MB limit
                setError("Video file size cannot exceed 50MB.");
                return;
            }
            setError(null);
            cleanupStream(); // Turn off camera if it's on
            setVideoFile(file);
            setVideoPreviewUrl(URL.createObjectURL(file));
        }
    };
    
    useEffect(() => {
        const videoElement = videoRef.current;
        if (!videoElement) return;

        if (stream) {
            videoElement.srcObject = stream;
            videoElement.src = '';
            videoElement.muted = true;
            videoElement.controls = false;
            videoElement.play().catch(e => console.error("Error playing stream:", e));
        } else if (videoPreviewUrl) {
            videoElement.srcObject = null;
            videoElement.src = videoPreviewUrl;
            videoElement.muted = false;
            videoElement.controls = true;
            videoElement.load();
        } else {
            videoElement.srcObject = null;
            videoElement.src = '';
        }

    }, [stream, videoPreviewUrl]);

    const handleStopRecording = useCallback(async () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
            cleanupStream();
        }
    }, [isRecording, cleanupStream]);

    const handleStartRecording = useCallback(() => {
        if (!stream) {
            setError("Please start your camera first.");
            return;
        }
        setCountdown(3);
        const countdownInterval = setInterval(() => {
            setCountdown(prev => prev - 1);
        }, 1000);

        setTimeout(() => {
            clearInterval(countdownInterval);
            setCountdown(0);
            setIsRecording(true);
            recordedChunksRef.current = [];
            
            mediaRecorderRef.current = new MediaRecorder(stream, { mimeType: 'video/webm' });
            mediaRecorderRef.current.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    recordedChunksRef.current.push(event.data);
                }
            };
            
            mediaRecorderRef.current.onstop = async () => {
                setIsProcessing(true);
                const videoBlob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
                try {
                    const base64 = await blobToBase64(videoBlob);
                    onAnalyze({ video: { base64, mimeType: videoBlob.type }, description });
                } catch(e) {
                    console.error("Failed to process recorded video", e);
                    setError("Could not process the recorded video. Please try again.");
                } finally {
                    setIsProcessing(false);
                }
            };
            
            mediaRecorderRef.current.start();

            setTimeout(handleStopRecording, RECORDING_DURATION * 1000);
        }, 3000);
    }, [stream, onAnalyze, handleStopRecording, description]);
    
    const handleAnalyzeVideoFile = useCallback(async () => {
        if (!videoFile) {
            setError("Please upload a video to analyze.");
            return;
        }
        setError(null);
        setIsProcessing(true);
        try {
            const base64 = await blobToBase64(videoFile);
            onAnalyze({ video: { base64, mimeType: videoFile.type }, description });
        } catch(e) {
            console.error("Failed to process video file", e);
            setError("Could not process the video file. Please try a different file.");
        } finally {
            setIsProcessing(false);
        }
    }, [videoFile, onAnalyze, description]);

    const mainAction = videoFile ? handleAnalyzeVideoFile : handleStartRecording;
    const isButtonDisabled = (!stream && !videoFile) || isRecording || isProcessing || (!videoFile && !isLiveSupported);

    return (
        <div className="space-y-6">
            <div className="space-y-4">
                <div>
                    <label className="text-lg font-medium text-slate-300">1. Provide Your Dance Video</label>
                    <p className="text-sm text-slate-400 mb-2">You can either record live using your camera or upload a pre-recorded video file (under 50MB). The audio will be analyzed with the video.</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                        <button 
                            onClick={handleStartCamera} 
                            disabled={!isLiveSupported}
                            className={`flex items-center justify-center space-x-2 py-2 px-4 rounded-lg transition-colors border ${
                                !isLiveSupported
                                    ? 'bg-slate-800 border-slate-700 text-slate-500 cursor-not-allowed'
                                    : stream 
                                    ? 'bg-red-900/50 border-red-700 text-red-300 hover:bg-red-800/50' 
                                    : 'bg-slate-700 border-slate-600 text-slate-300 hover:bg-slate-600'
                            }`}
                        >
                            <CameraIcon className="w-5 h-5" />
                            <span>{stream ? 'Stop Camera' : 'Use Camera'}</span>
                        </button>
                         <label className={`flex items-center justify-center space-x-2 py-2 px-4 rounded-lg transition-colors border cursor-pointer ${videoFile ? 'bg-cyan-900/50 border-cyan-700 text-cyan-300' : 'bg-slate-700 border-slate-600 text-slate-300 hover:bg-slate-600'}`}>
                            <VideoIcon className="w-5 h-5" />
                            <span>{videoFile ? 'Change Video' : 'Upload Video'}</span>
                            <input type="file" accept="video/*" className="hidden" onChange={handleVideoFileChange} />
                        </label>
                    </div>
                     {!isLiveSupported && <p className="text-sm text-center text-yellow-400 mt-2">Live recording is not supported on your browser. Please use the upload option.</p>}
                     {videoFile && <p className="text-sm text-center text-slate-400 truncate mt-2">Selected: <span className="font-semibold text-cyan-400">{videoFile.name}</span></p>}
                </div>
            </div>

            <div className="relative aspect-video bg-slate-900 rounded-lg overflow-hidden border-2 border-slate-700">
                <video ref={videoRef} playsInline className="w-full h-full object-cover" />
                {!stream && !videoPreviewUrl && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 pointer-events-none">
                        <CameraIcon className="w-16 h-16 text-slate-600"/>
                        <p className="mt-2 text-slate-400">Your performance will appear here</p>
                    </div>
                )}
                 {countdown > 0 && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/70">
                        <span className="text-9xl font-bold text-white animate-ping">{countdown}</span>
                    </div>
                )}
                {isRecording && (
                    <div className="absolute top-4 left-4 flex items-center space-x-2 bg-red-600/80 text-white px-3 py-1 rounded-full text-sm">
                        <span className="w-3 h-3 bg-white rounded-full animate-pulse"></span>
                        <span>REC</span>
                    </div>
                )}
                {isProcessing && (
                     <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/70">
                        <span className="text-2xl font-bold text-white animate-pulse">Processing video...</span>
                    </div>
                )}
            </div>
             <div>
                <label htmlFor="video-description" className="block text-lg font-medium text-slate-300">2. (Optional) Describe Your Choreography</label>
                <div className="mt-2">
                <textarea
                    id="video-description"
                    name="video-description"
                    rows={3}
                    className="block w-full rounded-md border-0 bg-slate-700/50 py-2 px-3 text-slate-200 shadow-sm ring-1 ring-inset ring-slate-600 placeholder:text-slate-500 focus:ring-2 focus:ring-inset focus:ring-cyan-500 sm:text-sm sm:leading-6 transition-colors"
                    placeholder="e.g., A contemporary piece about overcoming challenges. Focus on the sharp, angular movements during the chorus."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
                </div>
            </div>

            {error && <p className="text-sm text-red-400 text-center">{error}</p>}
            
            <div>
                <button
                    onClick={mainAction}
                    disabled={isButtonDisabled}
                    className="flex w-full justify-center rounded-lg bg-gradient-to-r from-cyan-500 to-fuchsia-500 py-3 px-4 text-sm font-semibold text-white shadow-sm hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity transform hover:scale-105"
                >
                    {isProcessing ? 'Processing...' : (videoFile ? 'Analyze Uploaded Video' : (isRecording ? `Recording for ${RECORDING_DURATION}s...` : `Record ${RECORDING_DURATION}s Performance`))}
                </button>
            </div>
        </div>
    );
};

export default LivePerformance;