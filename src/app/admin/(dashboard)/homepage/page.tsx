import React from "react";
import { HomepageManagerClient } from "@/components/admin/HomepageManagerClient";
import {
  getAdminEbooks,
  getAdminPrompts,
  getAdminTools,
} from "@/services/admin";

export default async function AdminHomepagePage() {
  const [{ tools }, ebooks, prompts] = await Promise.all([
    getAdminTools(),
    getAdminEbooks(),
    getAdminPrompts(),
  ]);

  return (
    <HomepageManagerClient tools={tools} ebooks={ebooks} prompts={prompts} />
  );
}
