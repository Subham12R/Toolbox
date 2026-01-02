'use client';

import { useState, useCallback } from 'react';

interface UseFileUploadOptions {
  maxSize?: number;
  allowedTypes?: string[];
  multiple?: boolean;
}

interface FileWithPreview extends File {
  preview?: string;
}

export function useFileUpload(options: UseFileUploadOptions = {}) {
  const [files, setFiles] = useState<FileWithPreview[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const validateFile = useCallback(
    (file: File): boolean => {
      setError(null);

      if (options.maxSize && file.size > options.maxSize) {
        setError(`File size must be less than ${options.maxSize / 1024 / 1024}MB`);
        return false;
      }

      if (options.allowedTypes) {
        const extension = file.name.split('.').pop()?.toLowerCase();
        if (!extension || !options.allowedTypes.includes(extension)) {
          setError(`File type must be one of: ${options.allowedTypes.join(', ')}`);
          return false;
        }
      }

      return true;
    },
    [options.maxSize, options.allowedTypes]
  );

  const handleFiles = useCallback(
    (fileList: FileList | File[]) => {
      const newFiles = Array.from(fileList);
      const validFiles: FileWithPreview[] = [];

      for (const file of newFiles) {
        if (validateFile(file)) {
          const fileWithPreview = file as FileWithPreview;
          if (file.type.startsWith('image/')) {
            fileWithPreview.preview = URL.createObjectURL(file);
          }
          validFiles.push(fileWithPreview);
        }
      }

      if (options.multiple) {
        setFiles((prev) => [...prev, ...validFiles]);
      } else {
        setFiles(validFiles);
      }
    },
    [options.multiple, validateFile]
  );

  const removeFile = useCallback((index: number) => {
    setFiles((prev) => {
      const file = prev[index];
      if (file.preview) {
        URL.revokeObjectURL(file.preview);
      }
      return prev.filter((_, i) => i !== index);
    });
  }, []);

  const clearFiles = useCallback(() => {
    files.forEach((file) => {
      if (file.preview) {
        URL.revokeObjectURL(file.preview);
      }
    });
    setFiles([]);
    setError(null);
  }, [files]);

  return {
    files,
    error,
    uploading,
    handleFiles,
    removeFile,
    clearFiles,
    setUploading,
  };
}
