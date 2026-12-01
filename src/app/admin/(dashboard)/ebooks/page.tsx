import React from "react";
import { EbooksManagerClient } from "@/components/admin/EbooksManagerClient";
import { getAdminEbooks } from "@/services/admin";

export default async function AdminEbooksPage() {
  const ebooks = await getAdminEbooks();
  return <EbooksManagerClient initialEbooks={ebooks} />;
}
