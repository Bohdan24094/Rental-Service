"use client";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { SettingsPageTabs } from "@/types/entitis";
import { TabsTriggerProps } from "@radix-ui/react-tabs";
import { ChevronRight } from "lucide-react";
import { ReactNode } from "react";
import AccountManagementTab from "./settings-tabs/account-management-tab";
import LegalTab from "./settings-tabs/legal-tab";
import MyListningsTab from "./settings-tabs/my-listnings-tab";
import NotificationsTab from "./settings-tabs/notifications-tab";
import ProfileTab from "./settings-tabs/profile-tab/profile-tab";
import SecurityAndPrivacy from "./settings-tabs/security-&-privacy";

const ParentTabsTrigger = ({
  children,
  activeTabs,
  currentTab,
  ...rest
}: {
  currentTab: string;
  activeTabs: string[];
  children: ReactNode | ReactNode[];
} & TabsTriggerProps) => {
  return (
    <TabsTrigger
      {...rest}
      className={cn(
        "w-full justify-between font-[600] text-secondary-foreground data-[state=active]:bg-secondary-muted-background data-[state=active]:font-[400] data-[state=active]:text-primary [&>svg]:transition-transform [&>svg]:duration-150 [&>svg]:data-[state=active]:rotate-90",
        activeTabs.includes(currentTab) &&
          "font-[400] text-primary [&>svg]:rotate-90",
      )}
    >
      {children}
    </TabsTrigger>
  );
};

const SubTabsTrigger = ({
  children,
  activeTabs,
  currentTab,
  ...rest
}: {
  currentTab: string;
  activeTabs: string[];
  children: ReactNode | ReactNode[];
} & TabsTriggerProps) => {
  return (
    <TabsTrigger
      {...rest}
      className={cn(
        "h-0 w-full justify-between overflow-hidden py-0 font-[600] text-primary transition-all data-[state=active]:bg-secondary-muted-background data-[state=active]:font-[400] data-[state=active]:text-primary [&>svg]:transition-all [&>svg]:duration-150 [&>svg]:data-[state=active]:rotate-90",
        activeTabs.includes(currentTab) && "h-8 py-1.5",
      )}
    >
      {children}
    </TabsTrigger>
  );
};

export default function Settings() {
  const { settingsPage, setSettingsPage } = useStore();

  return (
    <Tabs
      value={settingsPage}
      onValueChange={(value) => {
        window?.scrollTo({ top: 0 });
        setSettingsPage(value as SettingsPageTabs);
      }}
      className="relative grid h-full w-full overflow-y-scroll rounded-tl-4xl !pb-2 !pt-[88px] will-change-scroll md:grid-cols-[260px,_1fr] lg:grid-cols-[304px,_1fr]"
    >
      <div className="fixed left-nav-offset-left top-nav-offset-top z-10 flex h-[calc(100%-127px)] md:min-w-[260px] lg:min-w-[304px]">
        <TabsList className="h-full grow flex-col justify-start gap-1.5 rounded-3xl bg-transparent bg-white p-6 shadow-[0px_62px_62px_0px_#0000000A,0px_15px_34px_0px_#0000000D] *:rounded-lg *:will-change-[background-color,_font-weight]">
          <span className="flex w-full flex-col *:rounded-lg *:pr-2">
            <ParentTabsTrigger
              value="my-profile"
              currentTab={settingsPage}
              activeTabs={["my-listings", "profile-preview"]}
            >
              <span>My profile</span>
              <ChevronRight size={18} className="pl-0.5" />
            </ParentTabsTrigger>

            {/* <SubTabsTrigger
              currentTab={currentTab}
              value="profile-preview"
              activeTabs={["my-profile", "my-listings", "profile-preview"]}
            >
              <span>Profile preview</span>
            </SubTabsTrigger> */}

            <SubTabsTrigger
              value="my-listings"
              currentTab={settingsPage}
              activeTabs={["my-profile", "my-listings", "profile-preview"]}
            >
              <span>Listings</span>
            </SubTabsTrigger>
          </span>

          <TabsTrigger
            value="notifications"
            className="w-full justify-between pr-2 font-[600] text-secondary-foreground data-[state=active]:bg-secondary-muted-background data-[state=active]:font-[400] data-[state=active]:text-primary [&>svg]:transition-transform [&>svg]:duration-150 [&>svg]:data-[state=active]:rotate-90"
          >
            <span>Notifications</span>
            <ChevronRight size={18} className="pl-0.5 will-change-transform" />
          </TabsTrigger>

          <TabsTrigger
            value="security-&-privacy"
            className="w-full justify-between pr-2 font-[600] text-secondary-foreground data-[state=active]:bg-secondary-muted-background data-[state=active]:font-[400] data-[state=active]:text-primary [&>svg]:transition-transform [&>svg]:duration-150 [&>svg]:data-[state=active]:rotate-90"
          >
            <span>Security & Privacy</span>
            <ChevronRight size={18} className="pl-0.5 will-change-transform" />
          </TabsTrigger>

          <TabsTrigger
            value="legal"
            className="w-full justify-between pr-2 font-[600] text-secondary-foreground data-[state=active]:bg-secondary-muted-background data-[state=active]:font-[400] data-[state=active]:text-primary [&>svg]:transition-transform [&>svg]:duration-150 [&>svg]:data-[state=active]:rotate-90"
          >
            <span>Legal</span>
            <ChevronRight size={18} className="pl-0.5 will-change-transform" />
          </TabsTrigger>

          <TabsTrigger
            value="account-management"
            className="w-full justify-between pr-2 font-[600] text-secondary-foreground data-[state=active]:bg-secondary-muted-background data-[state=active]:font-[400] data-[state=active]:text-primary [&>svg]:transition-transform [&>svg]:duration-150 [&>svg]:data-[state=active]:rotate-90"
          >
            <span>Account Management</span>
            <ChevronRight size={18} className="pl-0.5 will-change-transform" />
          </TabsTrigger>

          <button className="w-full rounded-lg bg-white px-3 py-1.5 text-start font-[600] text-wrong transition-all hover:bg-black/5 hover:text-red-500 md:text-xs lg:text-sm">
            Log out
          </button>
        </TabsList>
      </div>

      <div className="col-start-2 flex grow *:mb-0.5 *:mt-8">
        <ProfileTab />
        <MyListningsTab />
        <NotificationsTab />
        <SecurityAndPrivacy />
        <LegalTab />
        <AccountManagementTab />
      </div>
    </Tabs>
  );
}
