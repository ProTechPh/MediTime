"use client";

import { useState, useEffect } from 'react';
import MedicationList from './components/MedicationList';
import AddMedicationForm from './components/AddMedicationForm';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import ConfirmationModal from './components/ConfirmationModal';

export default function Home() {
  const [medications, setMedications] = useState<Medication[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredMedications, setFilteredMedications] = useState<Medication[]>([]);
  const [sortOption, setSortOption] = useState<SortOption>('name');
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

  // Force clear localStorage on component mount
  useEffect(() => {
    // Clear all stored medications and set to empty array
    localStorage.setItem('medications', JSON.stringify([]));
    setMedications([]);
  }, []);

  // Filter and sort medications when medications, searchTerm or sortOption changes
  useEffect(() => {
    let result = [...medications];
    
    // Apply search filter
    if (searchTerm) {
      result = result.filter(med => 
        med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        med.category?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        med.dosage.toLowerCase().includes(searchTerm.toLowerCase()) ||
        med.frequency.toLowerCase().includes(searchTerm.toLowerCase()) ||
        med.notes?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Apply sorting
    switch(sortOption) {
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'time':
        result.sort((a, b) => a.time.localeCompare(b.time));
        break;
      case 'category':
        result.sort((a, b) => (a.category || '').localeCompare(b.category || ''));
        break;
      default:
        break;
    }
    
    setFilteredMedications(result);
  }, [medications, searchTerm, sortOption]);

  const addMedication = (medication: Omit<Medication, 'id' | 'lastTaken' | 'refillDate'>) => {
    const newMedication = {
      ...medication,
      id: Date.now().toString(),
      lastTaken: null,
      refillDate: null
    };
    const updatedMedications = [...medications, newMedication];
    setMedications(updatedMedications);
    
    // Save to localStorage
    localStorage.setItem('medications', JSON.stringify(updatedMedications));
  };

  const deleteMedication = (id: string) => {
    const updatedMedications = medications.filter(med => med.id !== id);
    setMedications(updatedMedications);
    
    // Save to localStorage
    localStorage.setItem('medications', JSON.stringify(updatedMedications));
  };

  const updateMedication = (updatedMed: Medication) => {
    const updatedMedications = medications.map(med => 
      med.id === updatedMed.id ? updatedMed : med
    );
    setMedications(updatedMedications);
    
    // Save to localStorage
    localStorage.setItem('medications', JSON.stringify(updatedMedications));
  };

  const markAsTaken = (id: string) => {
    const updatedMedications = medications.map(med => {
      if (med.id === id) {
        return {
          ...med,
          lastTaken: new Date().toISOString()
        };
      }
      return med;
    });
    
    setMedications(updatedMedications);
    localStorage.setItem('medications', JSON.stringify(updatedMedications));
  };

  const promptClearAllMedications = () => {
    setIsConfirmModalOpen(true);
  };

  const clearAllMedications = () => {
    setMedications([]);
    localStorage.setItem('medications', JSON.stringify([]));
    setIsConfirmModalOpen(false);
  };

  const handleSortChange = (option: SortOption) => {
    setSortOption(option);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-white">
      <div className="max-w-5xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <Header />
        
        <div className="mt-8">
          <SearchBar 
            searchTerm={searchTerm} 
            setSearchTerm={setSearchTerm} 
            sortOption={sortOption}
            onSortChange={handleSortChange}
          />
        </div>
        
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-text-primary flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                Your Medications
              </h2>
              {medications.length > 0 && (
                <button 
                  onClick={promptClearAllMedications}
                  className="text-sm text-secondary hover:text-secondary-dark flex items-center"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Clear All
                </button>
              )}
            </div>
            <MedicationList 
              medications={filteredMedications} 
              onDelete={deleteMedication}
              onUpdate={updateMedication}
              onMarkTaken={markAsTaken}
            />
          </div>
          
          <div>
            <h2 className="text-2xl font-bold text-text-primary mb-4 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Add New Medication
            </h2>
            <AddMedicationForm onAdd={addMedication} />
          </div>
        </div>
      </div>

      {/* Custom Confirmation Modal */}
      <ConfirmationModal
        isOpen={isConfirmModalOpen}
        title="Clear All Medications"
        message="Are you sure you want to clear all medications? This action cannot be undone."
        onConfirm={clearAllMedications}
        onCancel={() => setIsConfirmModalOpen(false)}
      />
    </div>
  );
}

export type SortOption = 'name' | 'time' | 'category';

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  time: string;
  notes?: string;
  category?: string;
  lastTaken: string | null;
  refillDate: string | null;
} 