import { TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import usersChatGroup from "@/svg/users-chat-group.svg";
import Image from "next/image";

export default function ChatTrigger({
  id,
  isGroup,
  content,
}: {
  id: number;
  isGroup?: boolean;
  content: {
    name: string;
    lastActivity: string;
    messagesCount?: number;
    lastMessage?: {
      user?: string;
      message: string;
    };
  };
}) {
  return (
    <TabsTrigger
      value={`chat-${id}`}
      className="w-full items-center gap-3 rounded-none border-b border-input py-3 data-[state=active]:bg-secondary-muted-background data-[state=active]:font-[400] data-[state=active]:text-primary [&>svg]:transition-transform [&>svg]:duration-150 [&>svg]:data-[state=active]:rotate-90"
    >
      <span className="h-[50px] min-w-[50px] rounded-full bg-gray-100" />
      <div className="flex grow flex-col gap-1">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1 font-[600] text-secondary md:text-sm lg:text-base">
            {isGroup ? <Image src={usersChatGroup} alt="" /> : null}
            {content.name}
          </span>
          <span className="font-[400] text-muted-text md:text-xs lg:text-sm">
            {content.lastActivity}
          </span>
        </div>
        <div className="flex items-center justify-between gap-1">
          {isGroup ? (
            <>
              <div className="flex items-center">
                <span className="font-[400] text-primary md:text-xs lg:text-sm">
                  {content.lastMessage?.user}:
                </span>
                <span className="inline-block max-w-[91px] overflow-hidden text-ellipsis font-[400] text-muted-text md:text-xs lg:text-sm">
                  {content.lastMessage?.message}
                </span>
              </div>
              <div className="flex items-center rounded-full bg-gradient-to-t from-[#098EFA] from-[60.85%] to-[#0350A7] to-[213.41%] px-2.5 pb-0.5 pt-[2.8px] font-[500] text-white md:text-xs lg:text-sm">
                {content.messagesCount !== undefined &&
                content.messagesCount >= 100
                  ? "99+"
                  : content.messagesCount}
              </div>
            </>
          ) : (
            <>
              <span
                className={cn(
                  "inline-block overflow-hidden text-ellipsis font-[400] text-muted-text md:text-xs lg:text-sm",
                  content.lastMessage?.message
                    ? "max-w-[190px]"
                    : "max-w-[245.2px]",
                )}
              >
                {content.lastMessage?.message}
              </span>
              <div className="flex items-center rounded-full bg-gradient-to-t from-[#098EFA] from-[60.85%] to-[#0350A7] to-[213.41%] px-2.5 pb-0.5 pt-[2.8px] font-[500] text-white md:text-xs lg:text-sm">
                {content.messagesCount !== undefined &&
                content.messagesCount >= 100
                  ? "99+"
                  : content.messagesCount}
              </div>
            </>
          )}
        </div>
      </div>
    </TabsTrigger>
  );
}
