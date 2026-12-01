import React from "react";
import { ToolsManagerClient } from "@/components/admin/ToolsManagerClient";
import { getAdminTools } from "@/services/admin";

export default async function AdminToolsPage() {
  const { tools, categories } = await getAdminTools();

  return <ToolsManagerClient initialTools={tools} categories={categories} />;
}
