import React from "react";
import { SettingsManagerClient } from "@/components/admin/SettingsManagerClient";
import { getAdminSiteSettings } from "@/services/admin";

export default async function AdminSettingsPage() {
  const settings = await getAdminSiteSettings();
  return <SettingsManagerClient initialSettings={settings} />;
}
