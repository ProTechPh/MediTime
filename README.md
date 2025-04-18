# MediTime - Medication Reminder App

MediTime is a web application designed to help users keep track of their medications and never miss a dose. The app provides a beautiful interface for managing medication schedules and reminders, with data stored in the browser's local storage.

![MediTime App Screenshot](app-screenshot.png)

## Features

- Add medications with details (name, dosage, frequency, time, category, and notes)
- View your medication list in a visually appealing card layout
- Edit existing medications with user-friendly forms
- Delete medications when no longer needed
- Mark medications as taken with timestamp tracking
- Search medications by name, category, dosage, frequency, or notes
- Sort medications by name, time, or category
- Color-coded medication categories for better visual organization
- Custom confirmation dialogs for important actions
- Data persistence using browser's local storage
- Modern, responsive design with smooth animations
- Clean and intuitive user interface

## Getting Started

### Prerequisites

- Node.js 18.0.0 or higher
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/meditime.git
cd meditime
```

2. Install dependencies
```bash
npm install
# or
yarn install
```

3. Run the development server
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application

## How to Use

1. **Add Medications**: Fill out the form on the right side of the app to add new medications
2. **View Medications**: See all your medications in the visually organized list on the left
3. **Search & Sort**: Use the search bar to filter medications and the dropdown to sort them
4. **Edit Medications**: Click the edit icon on any medication to modify its details
5. **Mark as Taken**: Click the "Mark as Taken" button to record when you take a medication
6. **Delete Medications**: Click the trash icon to remove medications you no longer need
7. **Clear All**: Use the "Clear All" button to remove all medications (with confirmation)

## UI Features

- Gradient backgrounds for visual appeal
- Color-coded medication categories
- Custom confirmation modals
- Responsive design for all screen sizes
- Intuitive icons and visual cues
- Smooth transitions and hover effects
- Form validation and user feedback

## Technologies Used

- Next.js
- React
- TypeScript
- Tailwind CSS
- date-fns (for date formatting)
- Browser's LocalStorage API
- Modern React patterns (hooks, context)

## Project Structure

- `/app` - Next.js app directory
- `/app/components` - React components
- `/app/globals.css` - Global styles
- `/app/page.tsx` - Main page component

## Future Enhancements

- User accounts and authentication
- Push notifications and reminders
- Mobile app version
- Medical history tracking
- Medication inventory management
- Refill reminders
- Calendar view of medication schedule
- Export/import medication data
- Dark mode support 