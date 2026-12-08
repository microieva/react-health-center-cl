import { useRef, useState } from 'react';
import { Box } from '@mui/material';
import { useAuth } from '../utils/AuthProvider';
import { CalendarPlus } from 'lucide-react';
import { PageFooter } from '../components/PageFooter';
import { PageContentWrapper } from '../components/PageContentWrapper';

export type ViewType = 'pending' | 'upcoming' | 'past';

export const AppointmentsPage = () => {
  const [view, setView] = useState<ViewType>('pending');
  const [pageIndex, setPageIndex] = useState(0);
  const { currentUser } = useAuth();
  const title = 'My Appointments';
  const listRef = useRef<HTMLDivElement>(null);

  const handleViewChange = (newView: ViewType) => {
    setView(newView);
    setPageIndex(0);
  };


  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 min-h-screen relative">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-22">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold" style={{ color: 'var(--color-primary-deep-blue)' }}>
            {title}
          </h1>
          <p className="text-sm" style={{ color: 'var(--color-primary-slate-gray)' }}>
            {currentUser?.userRole === 'doctor' ? 'Manage your appointments with patients' : 'View your upcoming and past appointments'}
          </p>
        </div>
        
         {/* Actions */}
        <div className="flex items-center gap-3">
           {currentUser?.userRole === 'patient' && (
            <button
              className="px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-xl flex items-center gap-2"
              style={{
                backgroundColor: 'var(--color-accent-purple)',
                color: 'var(--color-white)',
                boxShadow: '0 4px 20px rgba(175, 111, 174, 0.5)',
              }}
            >
              <CalendarPlus className="w-4 h-4" />
              New Appointment
            </button>
          )}
        </div>
      </div>
    <Box ref={listRef} sx={{ maxWidth: 1200, mx: 'auto', mb:8 }}>
      {/* View Tabs */}
      <Box sx={{  display: 'flex', gap: 1, borderBottom: '0.5px solid var(--color-primary-medium-gray)', py: 2 }}>
        {(['pending', 'upcoming', 'past'] as ViewType[]).map((viewType) => (
          <button
            key={viewType}
            onClick={() => handleViewChange(viewType)}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
              view === viewType
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
            style={view === viewType ? { backgroundColor: 'var(--color-accent-purple)', color: '#fff' } : {}}
          >
            {viewType.charAt(0).toUpperCase() + viewType.slice(1)}
          </button>
        ))}
      </Box>
      <PageContentWrapper view={view} pageIndex={pageIndex}/>
    </Box>
    <div className="absolute bottom-0 left-0 w-full">
      <PageFooter role={currentUser!.userRole} />
    </div>
   </div>
  );
};