"use client";

import { useState } from 'react';
import { Medication } from '../page';

interface EditMedicationFormProps {
  medication: Medication;
  onUpdate: (medication: Medication) => void;
  onCancel: () => void;
}

const EditMedicationForm = ({ medication, onUpdate, onCancel }: EditMedicationFormProps) => {
  const [form, setForm] = useState({
    name: medication.name,
    dosage: medication.dosage,
    frequency: medication.frequency,
    time: medication.time,
    notes: medication.notes || '',
    category: medication.category || ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    if (!form.name || !form.dosage || !form.frequency || !form.time) {
      alert('Please fill in all required fields');
      return;
    }
    
    onUpdate({
      ...medication,
      name: form.name,
      dosage: form.dosage,
      frequency: form.frequency,
      time: form.time,
      notes: form.notes || undefined,
      category: form.category || undefined
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-100">
      <div className="bg-primary-light/10 border-b border-primary-light/20 px-4 py-3 flex justify-between items-center">
        <h3 className="font-medium text-text-primary">Edit Medication</h3>
        <button 
          type="button" 
          onClick={onCancel}
          className="text-text-secondary hover:text-text-primary"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      
      <div className="p-5">
        <div className="mb-4">
          <label htmlFor="edit-name" className="block text-sm font-medium text-text-secondary mb-1">
            Medication Name<span className="text-secondary">*</span>
          </label>
          <input
            type="text"
            id="edit-name"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-200 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
            required
          />
        </div>
        
        <div className="mb-4">
          <label htmlFor="edit-dosage" className="block text-sm font-medium text-text-secondary mb-1">
            Dosage<span className="text-secondary">*</span>
          </label>
          <input
            type="text"
            id="edit-dosage"
            name="dosage"
            value={form.dosage}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-200 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
            required
          />
        </div>

        <div className="mb-4">
          <label htmlFor="edit-category" className="block text-sm font-medium text-text-secondary mb-1">
            Category
          </label>
          <input
            type="text"
            id="edit-category"
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-200 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
            placeholder="e.g. Pain Relief, Vitamins, etc."
          />
        </div>
        
        <div className="mb-4">
          <label htmlFor="edit-frequency" className="block text-sm font-medium text-text-secondary mb-1">
            Frequency<span className="text-secondary">*</span>
          </label>
          <select
            id="edit-frequency"
            name="frequency"
            value={form.frequency}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-200 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
            required
          >
            <option value="">Select frequency</option>
            <option value="Once daily">Once daily</option>
            <option value="Twice daily">Twice daily</option>
            <option value="Three times daily">Three times daily</option>
            <option value="Every other day">Every other day</option>
            <option value="Once weekly">Once weekly</option>
            <option value="As needed">As needed</option>
          </select>
        </div>
        
        <div className="mb-4">
          <label htmlFor="edit-time" className="block text-sm font-medium text-text-secondary mb-1">
            Time<span className="text-secondary">*</span>
          </label>
          <input
            type="time"
            id="edit-time"
            name="time"
            value={form.time}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-200 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
            required
          />
        </div>
        
        <div className="mb-4">
          <label htmlFor="edit-notes" className="block text-sm font-medium text-text-secondary mb-1">
            Notes
          </label>
          <textarea
            id="edit-notes"
            name="notes"
            value={form.notes}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-200 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
            rows={3}
          ></textarea>
        </div>
      </div>
      
      <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end space-x-3">
        <button 
          type="button" 
          onClick={onCancel}
          className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 text-text-secondary font-medium"
        >
          Cancel
        </button>
        <button 
          type="submit" 
          className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary-dark transition-colors duration-200 font-medium"
        >
          Save Changes
        </button>
      </div>
    </form>
  );
};

export default EditMedicationForm; 