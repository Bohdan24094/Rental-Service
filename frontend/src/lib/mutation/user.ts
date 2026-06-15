import { user } from "@/lib/actions/fun";
import { UserReturnProps } from "@/types/api";
import {
  useMutation,
  UseMutationOptions,
  useQueryClient,
} from "@tanstack/react-query";

export default function userMutation({
  opt,
}: {
  opt: UseMutationOptions<boolean, Error, UserReturnProps, unknown>;
}) {
  const queryClient = useQueryClient();
  const update = useMutation({
    ...opt,
    mutationFn: async (data: UserReturnProps) => user.update({ data }), // твоя функция мутации
    onSuccess: (data, variables, context) => {
      // После успешной мутации — сбросить кэш и заново вызвать useQuery
      queryClient.refetchQueries({ queryKey: ["user-me"] });
      opt.onSuccess && opt.onSuccess(data, variables, context);
    },
  });

  return update;
}
