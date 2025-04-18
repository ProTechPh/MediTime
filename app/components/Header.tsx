"use client";

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-primary-light via-primary to-primary-dark text-white rounded-lg shadow-lg py-6 px-4">
      <div className="flex flex-col md:flex-row items-center justify-between">
        <div className="flex items-center">
          <div className="bg-white rounded-full w-14 h-14 flex items-center justify-center shadow-md">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="ml-3">
            <h1 className="text-3xl font-bold text-white">MediTime</h1>
            <p className="text-white font-medium">Medication Reminder App</p>
          </div>
        </div>
        <div className="mt-4 md:mt-0 bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
          <p className="text-white font-medium">Never miss your medication again</p>
        </div>
      </div>
    </header>
  );
};

export default Header; 