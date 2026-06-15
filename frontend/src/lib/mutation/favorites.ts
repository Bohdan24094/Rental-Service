import {
  useMutation,
  UseMutationOptions,
  useQueryClient,
} from "@tanstack/react-query";
import { UUID } from "crypto";
import { user } from "@/lib/actions/fun";

export default function favorites({
  addOpt,
  removeOpt,
}: {
  addOpt: UseMutationOptions<
    boolean,
    Error,
    `${string}-${string}-${string}-${string}-${string}`,
    unknown
  >;
  removeOpt: UseMutationOptions<
    boolean,
    Error,
    `${string}-${string}-${string}-${string}-${string}`,
    unknown
  >;
}) {
  const queryClient = useQueryClient();

  const addMutation = useMutation({
    ...addOpt,
    mutationFn: async (id: UUID) => user.addFromFavorites(id), // твоя функция мутации
    onSuccess: (data, variables, context) => {
      // После успешной мутации — сбросить кэш и заново вызвать useQuery
      queryClient.refetchQueries({ queryKey: ["saved-ids"] });
      queryClient.invalidateQueries({ queryKey: ["saved"] });
      addOpt.onSuccess && addOpt.onSuccess(data, variables, context);
    },
  });

  const removeMutation = useMutation({
    ...removeOpt,
    mutationFn: async (id: UUID) => user.removeFromFavorites(id), // твоя функция мутации
    onSuccess: (data, variables, context) => {
      // После успешной мутации — сбросить кэш и заново вызвать useQuery
      queryClient.refetchQueries({ queryKey: ["saved-ids"] });
      queryClient.invalidateQueries({ queryKey: ["saved"] });
      removeOpt.onSuccess && removeOpt.onSuccess(data, variables, context);
    },
  });

  return { favoritesAdd: addMutation, favoritesRemove: removeMutation };
}
