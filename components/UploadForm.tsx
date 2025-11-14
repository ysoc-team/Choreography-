
import React, { useState, useCallback, ChangeEvent } from 'react';
import { UploadData } from '../types';

interface UploadFormProps {
  onAnalyze: (data: UploadData) => void;
}

const UploadIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
    </svg>
);

const UploadForm: React.FC<UploadFormProps> = ({ onAnalyze }) => {
  const [image, setImage] = useState<{ base64: string; mimeType: string; preview: string; } | null>(null);
  const [description, setDescription] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleImageChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 4 * 1024 * 1024) { // 4MB limit
          setError("Image size cannot exceed 4MB.");
          return;
      }
      setError(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string).split(',')[1];
        setImage({
            base64: base64String,
            mimeType: file.type,
            preview: URL.createObjectURL(file),
        });
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!image || !description.trim()) {
      setError("Please provide both a keyframe image and a description.");
      return;
    }
    onAnalyze({ image, description });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="image-upload" className="block text-lg font-medium text-slate-300 mb-2">1. Upload a Keyframe</label>
        <div className="mt-2 flex justify-center rounded-lg border-2 border-dashed border-slate-600 hover:border-cyan-500 transition-colors px-6 py-10">
          <div className="text-center">
            {image ? (
                <img src={image.preview} alt="Preview" className="mx-auto h-48 w-auto rounded-lg object-contain"/>
            ) : (
              <UploadIcon className="mx-auto h-12 w-12 text-slate-500" />
            )}
            <div className="mt-4 flex text-sm leading-6 text-slate-400">
              <label
                htmlFor="image-upload"
                className="relative cursor-pointer rounded-md font-semibold text-cyan-400 focus-within:outline-none focus-within:ring-2 focus-within:ring-cyan-500 focus-within:ring-offset-2 focus-within:ring-offset-slate-800 hover:text-cyan-300"
              >
                <span>{image ? 'Change file' : 'Upload a file'}</span>
                <input id="image-upload" name="image-upload" type="file" className="sr-only" accept="image/png, image/jpeg, image/webp" onChange={handleImageChange} />
              </label>
              <p className="pl-1">or drag and drop</p>
            </div>
            <p className="text-xs leading-5 text-slate-500">PNG, JPG, WEBP up to 4MB</p>
          </div>
        </div>
      </div>
      
      <div>
        <label htmlFor="description" className="block text-lg font-medium text-slate-300">2. Describe Your Choreography</label>
        <div className="mt-2">
          <textarea
            id="description"
            name="description"
            rows={5}
            className="block w-full rounded-md border-0 bg-slate-700/50 py-2 px-3 text-slate-200 shadow-sm ring-1 ring-inset ring-slate-600 placeholder:text-slate-500 focus:ring-2 focus:ring-inset focus:ring-cyan-500 sm:text-sm sm:leading-6 transition-colors"
            placeholder="e.g., A high-energy hip-hop routine to a fast-paced beat. It includes popping, locking, and a complex footwork section. The theme is 'robotic future'."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
      </div>

      {error && <p className="text-sm text-red-400 text-center">{error}</p>}

      <div>
        <button
          type="submit"
          disabled={!image || !description.trim()}
          className="flex w-full justify-center rounded-lg bg-gradient-to-r from-cyan-500 to-fuchsia-500 py-3 px-4 text-sm font-semibold text-white shadow-sm hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity transform hover:scale-105"
        >
          Get Feedback from AI-lex
        </button>
      </div>
    </form>
  );
};

export default UploadForm;
