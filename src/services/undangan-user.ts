import "server-only";

import { createTableActions } from "@/lib/database/actions";

export type UndanganUser = {
  id: string;
  id_user: string;
  id_template: string;
  mempelai: string;
  tanggal_dibuat: string;
  tanggal_update: string;
  tanggal_terbit: string | null;
};

const table = createTableActions("invitation_user");
const pageSize = 100;

export const undanganUserService = {
  async list(): Promise<UndanganUser[]> {
    const invitations: UndanganUser[] = [];

    for (let offset = 0; ; offset += pageSize) {
      const { data, error } = await table.get.list({
        offset,
        limit: pageSize,
        orderBy: "tanggal_update",
        ascending: false,
      });
      if (error) throw error;
      invitations.push(...(data as UndanganUser[]));
      if (data.length < pageSize) return invitations;
    }
  },

  async get(id: string): Promise<UndanganUser | null> {
    const { data, error } = await table.get.byId(id);
    if (error) throw error;
    return data as UndanganUser | null;
  },

  async create(id: string, templateId: string, mempelai: string) {
    const { error } = await table.post.execute({
      id,
      id_template: templateId,
      mempelai,
    });
    if (!error) return;

    if (error.code === "23505") {
      const existing = await undanganUserService.get(id);
      if (
        existing?.id_template === templateId &&
        existing.mempelai === mempelai
      ) {
        return;
      }
    }

    throw error;
  },

  async update(id: string, mempelai: string) {
    const { data, error } = await table.put.execute(id, { mempelai });
    if (error) throw error;
    return data as UndanganUser | null;
  },

  async delete(id: string) {
    const { data, error } = await table.delete.execute(id);
    if (error) throw error;
    return data as UndanganUser | null;
  },
};
