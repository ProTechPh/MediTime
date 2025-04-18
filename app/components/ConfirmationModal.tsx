"use client";

import React from 'react';

interface ConfirmationModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4 text-center">
        {/* Overlay */}
        <div 
          className="fixed inset-0 bg-black/50 transition-opacity" 
          onClick={onCancel}
        ></div>

        {/* Modal */}
        <div className="relative transform overflow-hidden rounded-lg bg-white shadow-xl transition-all sm:w-full sm:max-w-md">
          <div className="bg-primary px-4 py-3 text-left">
            <h3 className="text-lg font-medium leading-6 text-white">{title}</h3>
          </div>
          
          <div className="bg-white px-6 py-5">
            <p className="text-text-primary text-base">{message}</p>
          </div>
          
          <div className="bg-gray-50 px-6 py-4 flex justify-end space-x-3">
            <button
              type="button"
              className="border border-gray-300 bg-white rounded-md px-4 py-2 text-text-secondary font-medium hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/30"
              onClick={onCancel}
            >
              Cancel
            </button>
            <button
              type="button"
              className="bg-primary text-white rounded-md px-4 py-2 font-medium hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary/70"
              onClick={onConfirm}
            >
              Confirm
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal; 