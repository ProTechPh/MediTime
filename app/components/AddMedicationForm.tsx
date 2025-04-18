"use client";

import { useState } from 'react';
import { Medication } from '../page';

interface AddMedicationFormProps {
  onAdd: (medication: Omit<Medication, 'id' | 'lastTaken' | 'refillDate'>) => void;
}

const AddMedicationForm = ({ onAdd }: AddMedicationFormProps) => {
  const [form, setForm] = useState({
    name: '',
    dosage: '',
    frequency: '',
    time: '',
    notes: '',
    category: ''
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
    
    onAdd({
      name: form.name,
      dosage: form.dosage,
      frequency: form.frequency,
      time: form.time,
      notes: form.notes || undefined,
      category: form.category || undefined
    });
    
    // Reset form
    setForm({
      name: '',
      dosage: '',
      frequency: '',
      time: '',
      notes: '',
      category: ''
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-100">
      <div className="p-5">
        <div className="mb-4">
          <label htmlFor="name" className="block text-sm font-medium text-text-secondary mb-1">
            Medication Name<span className="text-secondary">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-200 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
            placeholder="Enter medication name"
            required
          />
        </div>
        
        <div className="mb-4">
          <label htmlFor="dosage" className="block text-sm font-medium text-text-secondary mb-1">
            Dosage<span className="text-secondary">*</span>
          </label>
          <input
            type="text"
            id="dosage"
            name="dosage"
            value={form.dosage}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-200 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
            placeholder="e.g. 500mg, 2 tablets"
            required
          />
        </div>

        <div className="mb-4">
          <label htmlFor="category" className="block text-sm font-medium text-text-secondary mb-1">
            Category
          </label>
          <input
            type="text"
            id="category"
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-200 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
            placeholder="e.g. Pain Relief, Vitamins, etc."
          />
        </div>
        
        <div className="mb-4">
          <label htmlFor="frequency" className="block text-sm font-medium text-text-secondary mb-1">
            Frequency<span className="text-secondary">*</span>
          </label>
          <select
            id="frequency"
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
          <label htmlFor="time" className="block text-sm font-medium text-text-secondary mb-1">
            Time<span className="text-secondary">*</span>
          </label>
          <input
            type="time"
            id="time"
            name="time"
            value={form.time}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-200 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
            required
          />
        </div>
        
        <div className="mb-4">
          <label htmlFor="notes" className="block text-sm font-medium text-text-secondary mb-1">
            Notes
          </label>
          <textarea
            id="notes"
            name="notes"
            value={form.notes}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-200 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
            rows={3}
            placeholder="Any special instructions"
          ></textarea>
        </div>
      </div>
      
      <div className="px-5 py-4 bg-gray-50 border-t border-gray-100">
        <button 
          type="submit" 
          className="w-full bg-primary text-white font-medium py-2.5 px-4 rounded-md hover:bg-primary-dark transition-colors duration-200 flex items-center justify-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          Add Medication
        </button>
      </div>
    </form>
  );
};

export default AddMedicationForm; 