import { TabsContent } from "@/components/ui/tabs";
import NotificationSettingsCard from "./settings-ui/notification-settings-card";

export default function NotificationsTab() {
  return (
    <TabsContent
      value="notifications"
      className="!m-0 flex grow flex-col justify-start gap-6 bg-transparent pl-8 pt-8 *:rounded-3xl *:bg-white *:p-8 *:shadow-[0px_62px_62px_0px_#0000000A,0px_15px_34px_0px_#0000000D] data-[state=inactive]:hidden"
    >
      <NotificationSettingsCard
        title="Comments"
        description="These are notifications for comments on your posts and replies to your comments."
      />
      <NotificationSettingsCard
        title="Tags"
        description="These are notifications for when someone tags you in a comment, post or story."
      />
      <NotificationSettingsCard
        title="Reminders"
        description="These are notifications to remind you of updates you might have missed."
      />
      <NotificationSettingsCard
        title="More activity about you"
        description="These are notifications for post on your profile likes and other reactions to your."
      />
    </TabsContent>
  );
}
