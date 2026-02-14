import { useInternetIdentity } from './useInternetIdentity';
import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { UserProfile, UserRole } from '../backend';

export function useCurrentUser() {
  const { identity, isInitializing } = useInternetIdentity();
  const { actor, isFetching: actorFetching } = useActor();

  const isAuthenticated = !!identity && !identity.getPrincipal().isAnonymous();

  const profileQuery = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile', identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor || !isAuthenticated) return null;
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching && isAuthenticated,
    retry: false,
  });

  const roleQuery = useQuery<UserRole>({
    queryKey: ['currentUserRole', identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor) return 'guest' as UserRole;
      return actor.getCallerUserRole();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    isAuthenticated,
    userProfile: profileQuery.data,
    userRole: roleQuery.data || 'guest',
    isLoading: isInitializing || actorFetching || profileQuery.isLoading || roleQuery.isLoading,
    isFetched: profileQuery.isFetched && roleQuery.isFetched,
  };
}
