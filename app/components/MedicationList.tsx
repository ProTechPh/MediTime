"use client";

import { useState } from 'react';
import { Medication } from '../page';
import { format } from 'date-fns';
import EditMedicationForm from './EditMedicationForm';

interface MedicationListProps {
  medications: Medication[];
  onDelete: (id: string) => void;
  onUpdate: (medication: Medication) => void;
  onMarkTaken: (id: string) => void;
}

const MedicationList = ({ medications, onDelete, onUpdate, onMarkTaken }: MedicationListProps) => {
  const [editingId, setEditingId] = useState<string | null>(null);

  if (medications.length === 0) {
    return (
      <div className="bg-white/50 backdrop-blur-sm rounded-lg shadow-md border border-gray-100 p-8 text-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 00-3.7-3.7 48.678 48.678 0 00-7.324 0 4.006 4.006 0 00-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3l-3-3m-12 3c0 1.232.046 2.453.138 3.662a4.006 4.006 0 003.7 3.7 48.656 48.656 0 007.324 0 4.006 4.006 0 003.7-3.7c.017-.22.032-.441.046-.662M4.5 12l3 3m-3-3l-3 3" />
        </svg>
        <p className="text-text-secondary mt-4">No medications found</p>
        <p className="text-sm text-text-disabled mt-1">Add your first medication using the form</p>
      </div>
    );
  }

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'Never';
    try {
      return format(new Date(dateString), 'MMM dd, yyyy h:mm a');
    } catch (e) {
      return 'Invalid date';
    }
  };

  const getCategoryColor = (category?: string) => {
    if (!category) return 'bg-gray-100 text-gray-600';
    
    const categories: Record<string, string> = {
      'Pain Relief': 'bg-red-100 text-red-600',
      'Supplements': 'bg-green-100 text-green-600',
      'Antibiotics': 'bg-blue-100 text-blue-600',
      'Vitamins': 'bg-amber-100 text-amber-600',
      'Heart': 'bg-rose-100 text-rose-600',
      'Diabetes': 'bg-purple-100 text-purple-600',
      'Allergy': 'bg-teal-100 text-teal-600'
    };
    
    return categories[category] || 'bg-gray-100 text-gray-600';
  };

  return (
    <div className="space-y-5">
      {medications.map(medication => (
        <div key={medication.id}>
          {editingId === medication.id ? (
            <EditMedicationForm 
              medication={medication} 
              onUpdate={(updatedMed) => {
                onUpdate(updatedMed);
                setEditingId(null);
              }}
              onCancel={() => setEditingId(null)}
            />
          ) : (
            <div className="bg-white rounded-lg shadow-md border-l-4 border-l-primary hover:shadow-lg transition-shadow duration-200">
              <div className="p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-lg text-text-primary">{medication.name}</h3>
                    {medication.category && (
                      <span className={`inline-block ${getCategoryColor(medication.category)} text-xs px-2 py-1 rounded-full mt-1`}>
                        {medication.category}
                      </span>
                    )}
                  </div>
                  <div className="flex space-x-1">
                    <button 
                      onClick={() => setEditingId(medication.id)}
                      className="p-1.5 rounded-full text-primary hover:bg-primary-light/10 hover:text-primary-dark transition-colors"
                      title="Edit"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                      </svg>
                    </button>
                    <button 
                      onClick={() => onDelete(medication.id)}
                      className="p-1.5 rounded-full text-secondary hover:bg-secondary-light/10 hover:text-secondary-dark transition-colors"
                      title="Delete"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                </div>
                
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="bg-gray-50 p-2 rounded">
                    <p className="text-xs text-text-secondary">Dosage</p>
                    <p className="text-sm font-medium">{medication.dosage}</p>
                  </div>
                  <div className="bg-gray-50 p-2 rounded">
                    <p className="text-xs text-text-secondary">Frequency</p>
                    <p className="text-sm font-medium">{medication.frequency}</p>
                  </div>
                  <div className="bg-gray-50 p-2 rounded">
                    <p className="text-xs text-text-secondary">Time</p>
                    <p className="text-sm font-medium">{medication.time}</p>
                  </div>
                  <div className="bg-gray-50 p-2 rounded">
                    <p className="text-xs text-text-secondary">Last Taken</p>
                    <p className="text-sm font-medium">{formatDate(medication.lastTaken)}</p>
                  </div>
                </div>
                
                {medication.notes && (
                  <div className="mt-3 bg-gray-50 p-2 rounded">
                    <p className="text-xs text-text-secondary">Notes</p>
                    <p className="text-sm">{medication.notes}</p>
                  </div>
                )}

                <div className="mt-4">
                  <button 
                    onClick={() => onMarkTaken(medication.id)}
                    className="bg-primary w-full text-white px-4 py-2 rounded-md text-sm hover:bg-primary-dark transition-colors flex items-center justify-center space-x-2"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Mark as Taken</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default MedicationList; 