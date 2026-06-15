"use client";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Image from "next/image";
import search from "@/svg/search.svg";
import chatSearch from "@/svg/chat-search.svg";
import chatSettings from "@/svg/chat-settings.svg";
import chatTab from "@/svg/chat-tab.svg";
import clip from "@/svg/clip.svg";
import emoji from "@/svg/emoji.svg";
import mic from "@/svg/mic.svg";
import ChatTrigger from "./chat-ui/chat-trigger";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function Chats() {
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <div className="relative flex h-full w-full gap-8 overflow-y-scroll rounded-tl-4xl !pb-2 pl-8 pt-8">
      <section className="flex grow overflow-hidden rounded-3xl bg-white shadow-[0px_62px_62px_0px_#0000000A,0px_15px_34px_0px_#0000000D,0px_139px_83px_0px_#00000008,0px_246px_99px_0px_#00000003]">
        <div className="relative flex w-[332px] flex-col border-r border-input">
          <div className="relative flex w-full items-center p-6">
            <Input
              placeholder="Search chats"
              className="border-secondary-button min-w-[228px] justify-between rounded-full border bg-white pl-[37px] text-[#ACACAC] transition-all placeholder:font-[300] hover:bg-transparent"
            />
            <Image
              src={search}
              width={0}
              height={0}
              className="absolute left-[39px] mb-[1px] object-cover"
              alt=""
            />
          </div>

          <Tabs defaultValue="chat-id" className="grow">
            <TabsList className="flex h-full w-full flex-col justify-start rounded-none border-t border-input bg-transparent p-0">
              <ChatTrigger
                id={1}
                isGroup
                content={{
                  name: "Brookwood",
                  lastActivity: "05.11.2024",
                  messagesCount: 243,
                  lastMessage: {
                    user: "Stony Creek",
                    message: "In harmony with nature's heart.",
                  },
                }}
              />

              <ChatTrigger
                id={2}
                content={{
                  name: "Iron Hollow",
                  lastActivity: "06:34 p.m.",
                  messagesCount: 34,
                  lastMessage: {
                    message: "Historic, rustic charm awaits.",
                  },
                }}
              />
            </TabsList>
          </Tabs>
        </div>

        <div className="relative flex grow flex-col border-input">
          <div className="relative flex w-full items-center justify-between border-b border-input p-6">
            <div className="flex flex-col">
              <h2 className="font-[600] md:text-sm lg:text-base">Brookwood</h2>
              <h3 className="text-xs font-[400] text-muted-text">
                23 members, 6 online
              </h3>
            </div>

            <div className="flex gap-6 *:h-[18px] *:w-[18px] *:transition hover:*:opacity-60">
              <button>
                <Image src={chatSearch} alt="" />
              </button>
              <button onClick={() => setSettingsOpen(false)}>
                <Image src={chatTab} alt="" />
              </button>
              <button onClick={() => setSettingsOpen(true)}>
                <Image src={chatSettings} alt="" />
              </button>
            </div>
          </div>
          <div className="grow"></div>
          <div className="flex items-center gap-6 border-t border-input p-6">
            <button className="transition hover:opacity-60">
              <Image src={clip} alt="" />
            </button>
            <Input
              placeholder="Write a message..."
              className="h-fit rounded-none border-none bg-white p-0"
            />
            <div className="flex items-center gap-6 *:h-5 *:w-5 *:transition hover:*:opacity-60">
              <button>
                <Image src={emoji} alt="" />
              </button>
              <button>
                <Image src={mic} alt="" />
              </button>
            </div>
          </div>
        </div>

        <div
          className={cn(
            "min-w-[0px] border-l transition-all duration-500",
            settingsOpen && "min-w-[335px]",
          )}
        ></div>
      </section>
    </div>
  );
}
