import { usePendingAppointments, useUpcomingAppointments, usePastAppointments } from "../hooks/useAppointments";
import type { ViewType } from "../pages/AppointmentsPage";
import { StepperContent } from "./appointments/StepperContent";

export const PageContentWrapper = ({ view, pageIndex }: { view: ViewType, pageIndex: number }) => {
  const pageLimit = 10;
  
  const pending = usePendingAppointments({ 
    skip: view !== 'pending', 
    pageIndex: 0, 
    pageLimit, 
    filterInput: null,  });
  const upcoming = useUpcomingAppointments({ 
    skip: view !== 'upcoming', 
    pageIndex: 0, 
    pageLimit, 
    filterInput: null, });
  const past = usePastAppointments({ 
    skip: view !== 'past', 
    pageIndex: 0, 
    pageLimit, 
    filterInput: null, });

  const current = view === 'pending' ? pending : view === 'upcoming' ? upcoming : past;

  const loadMore = (selected:string | null) => {
    current.fetchMore({
      variables: {
        pageIndex: (current.variables.pageIndex ?? 0) + 1,
        pageLimit: current.variables.pageLimit,
        filterInput: selected ?? current.variables.filterInput,
      },
    });
  };

  return <StepperContent 
    data={current.data} 
    isLoading={current.loading} 
    onLoadMore={loadMore} 
    view={view}
    hasMore={current.data.length>current.data.slice.length}
  />;
};