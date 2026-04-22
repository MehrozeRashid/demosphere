'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, X } from 'lucide-react';

interface CustomAvatarUploaderProps {
  onImageUpload: (imageUrl: string) => void;
  currentImage?: string;
  disabled?: boolean;
}

export default function CustomAvatarUploader({ 
  onImageUpload, 
  currentImage,
  disabled 
}: CustomAvatarUploaderProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('Image must be less than 5MB');
      return;
    }

    setIsUploading(true);
    setError(null);

    try {
      // Convert image to base64 and store in localStorage
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageUrl = e.target?.result as string;
        
        // Store in localStorage
        localStorage.setItem('custom_avatar_image', imageUrl);
        
        // Call callback
        onImageUpload(imageUrl);
        
        console.log('✅ Avatar image uploaded successfully');
        setIsUploading(false);
      };
      
      reader.onerror = () => {
        setError('Failed to read image file');
        setIsUploading(false);
      };
      
      reader.readAsDataURL(file);
    } catch (error) {
      console.error('Error uploading avatar:', error);
      setError('Failed to upload image');
      setIsUploading(false);
    }

    // Reset input
    event.target.value = '';
  };

  const handleRemoveImage = () => {
    localStorage.removeItem('custom_avatar_image');
    onImageUpload('');
    console.log('🗑️ Custom avatar image removed');
  };

  return (
    <div className="w-full">
      <div className="glass p-4 rounded-xl">
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-medium flex items-center gap-2">
            <Camera className="w-4 h-4" />
            Custom Avatar Image
          </label>
          {currentImage && (
            <button
              onClick={handleRemoveImage}
              disabled={disabled}
              className="text-xs text-red-400 hover:text-red-300 transition-colors disabled:opacity-50 flex items-center gap-1"
            >
              <X className="w-3 h-3" />
              Remove
            </button>
          )}
        </div>

        {/* Preview */}
        {currentImage && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-3 flex justify-center"
          >
            <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-accent/30">
              <img
                src={currentImage}
                alt="Custom avatar"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        )}

        {/* Upload Button */}
        <label className={`
          block w-full text-center py-3 px-4 rounded-lg
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:bg-white/10'}
          bg-white/5 border-2 border-dashed border-white/20 hover:border-accent/50
          transition-all duration-300
        `}>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            disabled={disabled || isUploading}
            className="hidden"
          />
          <div className="flex items-center justify-center gap-2">
            <Camera className="w-5 h-5 text-accent" />
            <span className="text-sm">
              {isUploading ? 'Uploading...' : currentImage ? 'Change Image' : 'Upload Image'}
            </span>
          </div>
        </label>

        {/* Error Message */}
        {error && (
          <p className="text-xs text-red-400 mt-2">{error}</p>
        )}

        {/* Info */}
        <p className="text-xs text-white/50 mt-2 text-center">
          Max 5MB • JPG, PNG, GIF, WebP
        </p>
      </div>
    </div>
  );
}
