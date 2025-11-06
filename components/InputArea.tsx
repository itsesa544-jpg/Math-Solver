import React, { useState, useRef, useEffect } from 'react';
import { ImageIcon, SendIcon, CameraIcon, CloseIcon } from './icons';

interface InputAreaProps {
  problem: string;
  setProblem: (problem: string) => void;
  setImage: (file: File | null) => void;
  onSubmit: () => void;
  isLoading: boolean;
  activeTab: 'text' | 'image';
  onTabChange: (tab: 'text' | 'image') => void;
}

const InputArea: React.FC<InputAreaProps> = ({ problem, setProblem, setImage, onSubmit, isLoading, activeTab, onTabChange }) => {
  const [fileName, setFileName] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
  };

  const handleOpenCamera = async () => {
    clearImage();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setIsCameraOpen(true);
      }
    } catch (err) {
      console.error("Camera access denied:", err);
      alert("ক্যামেরা ব্যবহারের অনুমতি প্রয়োজন। অনুগ্রহ করে আপনার ব্রাউজার সেটিংসে অনুমতি দিন।");
    }
  };

  const handleCloseCamera = () => {
    stopCamera();
    setIsCameraOpen(false);
  };

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        canvas.toBlob(blob => {
          if (blob) {
            const file = new File([blob], "camera-capture.png", { type: "image/png" });
            setImage(file);
            setFileName(file.name);
            const reader = new FileReader();
            reader.onloadend = () => {
              setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
          }
        }, 'image/png');
      }
      handleCloseCamera();
    }
  };

  useEffect(() => {
    // Cleanup function to stop the camera when the component unmounts
    return () => {
      stopCamera();
    };
  }, []);

  const clearImage = () => {
    setImage(null);
    setFileName('');
    setImagePreview(null);
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };
  
  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImage(file);
      setFileName(file.name);
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
      {isCameraOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex flex-col items-center justify-center z-50 p-4">
          <video ref={videoRef} autoPlay playsInline className="w-full max-w-3xl h-auto rounded-lg mb-4 border-2 border-gray-600"></video>
          <canvas ref={canvasRef} className="hidden"></canvas>
          <div className="flex gap-4">
            <button onClick={handleCapture} className="bg-primary-600 text-white font-bold py-2 px-6 rounded-md text-lg hover:bg-primary-700">
              ছবি তুলুন
            </button>
            <button onClick={handleCloseCamera} className="bg-gray-200 text-black font-bold py-2 px-6 rounded-md text-lg hover:bg-gray-300">
              বন্ধ করুন
            </button>
          </div>
          <button onClick={handleCloseCamera} className="absolute top-4 right-4 text-white hover:text-gray-300">
            <CloseIcon />
          </button>
        </div>
      )}

      <div className="flex border-b border-gray-200 dark:border-gray-700">
        <button
          onClick={() => onTabChange('text')}
          className={`px-4 py-2 font-semibold ${activeTab === 'text' ? 'border-b-2 border-primary-500 text-primary-600 dark:text-primary-400' : 'text-gray-500 dark:text-gray-400'}`}
        >
          লেখা
        </button>
        <button
          onClick={() => onTabChange('image')}
          className={`px-4 py-2 font-semibold ${activeTab === 'image' ? 'border-b-2 border-primary-500 text-primary-600 dark:text-primary-400' : 'text-gray-500 dark:text-gray-400'}`}
        >
          ছবি
        </button>
      </div>
      <div className="pt-4">
        {activeTab === 'text' && (
          <textarea
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            placeholder="উদাহরণ: 2x + 5 = 15 সমীকরণে x এর মান নির্ণয় করুন"
            className="w-full h-32 p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-primary-500 focus:outline-none"
            disabled={isLoading}
          />
        )}
        {activeTab === 'image' && (
           <div>
            {imagePreview ? (
              <div className="flex flex-col items-center gap-4">
                <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-2 w-full">
                  <img src={imagePreview} alt="Image preview" className="rounded-lg w-full max-h-60 object-contain mx-auto" />
                </div>
                <button 
                  onClick={clearImage} 
                  className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-md"
                >
                  ছবি সরান
                </button>
              </div>
            ) : (
                <div className="flex flex-col sm:flex-row items-stretch gap-4 text-center">
                    <div
                        className="flex-1 p-6 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700"
                        onClick={() => fileInputRef.current?.click()}
                    >
                        <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleImageChange}
                        className="hidden"
                        accept="image/*"
                        disabled={isLoading}
                        />
                        <div className="text-gray-500 dark:text-gray-400">
                            <ImageIcon />
                            <p className="mt-2 font-semibold">ফাইল থেকে ছবি আপলোড</p>
                        </div>
                    </div>
                    
                    <div className="flex items-center justify-center">
                        <p className="text-gray-500 dark:text-gray-400 my-2 sm:my-0">অথবা</p>
                    </div>

                    <button
                        onClick={handleOpenCamera}
                        disabled={isLoading}
                        className="flex-1 p-6 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <CameraIcon />
                        <p className="mt-2 font-semibold">ক্যামেরা ব্যবহার করুন</p>
                    </button>
                </div>
            )}
          </div>
        )}
      </div>
       <div className="mt-4 flex justify-end">
        <button
          onClick={onSubmit}
          disabled={isLoading || (!problem && !fileName)}
          className="bg-primary-600 text-white font-bold py-2 px-4 rounded-md inline-flex items-center gap-2 hover:bg-primary-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {isLoading ? 'সমাধান করা হচ্ছে...' : 'সমাধান করুন'}
          {!isLoading && <SendIcon />}
        </button>
      </div>
    </div>
  );
};

export default InputArea;