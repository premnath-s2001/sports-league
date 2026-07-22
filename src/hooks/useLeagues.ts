import { useQuery } from '@tanstack/react-query';
import { fetchAllLeagues } from '../api/leagues';

export function useLeagues() {
  return useQuery({
    queryKey: ['leagues'],
    queryFn: fetchAllLeagues,
    select: (data) => data.leagues ?? [],
    staleTime: Infinity,
  });
}
