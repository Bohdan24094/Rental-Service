"use client";

import { FormData } from "@/components/app-ui/common/nav/top-nav-area/filters-dialog/filters-dialog";
import { SettingsPageTabs } from "@/types/entitis";
import { createScopedStore } from "stan-js";

export const { StoreProvider, useScopedStore, useStore, useStoreEffect } =
  createScopedStore({
    defaultSearchValues: {} as FormData | undefined,
    settingsPage: "my-profile" as SettingsPageTabs,
  });
