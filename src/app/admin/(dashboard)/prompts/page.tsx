import React from "react";
import { PromptsManagerClient } from "@/components/admin/PromptsManagerClient";
import { getAdminPrompts } from "@/services/admin";

export default async function AdminPromptsPage() {
  const prompts = await getAdminPrompts();
  return <PromptsManagerClient initialPrompts={prompts} />;
}
