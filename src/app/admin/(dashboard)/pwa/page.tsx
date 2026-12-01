import React from "react";
import { PwaManagerClient } from "@/components/admin/PwaManagerClient";
import { getAdminPwaSettings } from "@/services/admin";

export default async function AdminPwaPage() {
  const settings = await getAdminPwaSettings();
  return <PwaManagerClient initialSettings={settings} />;
}
