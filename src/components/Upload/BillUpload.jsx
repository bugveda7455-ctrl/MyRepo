// src/components/Upload/BillUpload.jsx
import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import Tesseract from 'tesseract.js';
import toast from 'react-hot-toast';

const BillUpload = ({ onDataExtracted }) => {
  const onDrop = useCallback(async (acceptedFiles) => {
    const file = acceptedFiles[0];
    const imageUrl = URL.createObjectURL(file);
    
    toast.loading('Reading bill...', { id: 'ocr' });
    
    try {
      const { data: { text } } = await Tesseract.recognize(imageUrl, 'hin+eng');
      
      // Parse text to extract readings and amount
      const extracted = parseBillText(text);
      onDataExtracted(extracted);
      
      toast.success('Bill data extracted!', { id: 'ocr' });
    } catch (error) {
      toast.error('Failed to read bill', { id: 'ocr' });
    }
  }, []);
  
  const { getRootProps, getInputProps } = useDropzone({ onDrop });
  
  return (
    <div {...getRootProps()} className="border-2 border-dashed rounded-xl p-8 text-center cursor-pointer">
      <input {...getInputProps()} />
      <Camera size={40} className="mx-auto mb-2 text-gray-400" />
      <p>Upload bill photo</p>
    </div>
  );
};