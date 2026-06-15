import { TabsContent } from "@/components/ui/tabs";
import ProfileHeader from "./profile-header";
import ProfilePersonalInformation from "./profile-personal-information";
import ProfileRoomating from "./profile-roomating";
import { useQuery } from "@tanstack/react-query";
import { user } from "@/lib/actions/fun";

export default function ProfileTab() {
  const { data } = useQuery({
    queryKey: ["user-me"],
    queryFn: async () => await user.getMe(),
    placeholderData: [],
  });

  console.log(data);

  return (
    <TabsContent
      value="my-profile"
      className="!m-0 flex w-full flex-col justify-start gap-6 bg-transparent pl-8 pt-8 *:rounded-3xl *:bg-white *:p-8 *:shadow-[0px_62px_62px_0px_#0000000A,0px_15px_34px_0px_#0000000D,0px_139px_83px_0px_#00000008,0px_246px_99px_0px_#00000003] data-[state=inactive]:hidden"
    >
      <ProfileHeader userInfo={data} />
      <ProfilePersonalInformation userInfo={data} />
      <ProfileRoomating />
    </TabsContent>
  );
}
