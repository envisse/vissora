import "server-only";

import { createSupabaseServerClient } from "@/lib/supabase/server";

type Table = Readonly<{
  name: string;
  primaryKey: string;
}>;

type RecordId = string | number;
type RecordValues = Record<string, unknown>;
type ListOptions = {
  offset?: number;
  limit?: number;
  orderBy?: string;
  ascending?: boolean;
};

async function getAuthenticatedClient() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) throw new Error("Konfigurasi Supabase belum diisi.");

  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims.sub) {
    throw new Error("Sesi diperlukan untuk mengakses database.");
  }

  return supabase;
}

export class Get {
  constructor(private readonly table: Table) {}

  async list({
    offset = 0,
    limit = 25,
    orderBy = this.table.primaryKey,
    ascending = true,
  }: ListOptions = {}) {
    const end = offset + limit - 1;

    if (
      !Number.isSafeInteger(offset) ||
      !Number.isSafeInteger(limit) ||
      !Number.isSafeInteger(end) ||
      offset < 0 ||
      limit < 1
    ) {
      throw new RangeError("Offset dan limit tidak valid.");
    }

    const supabase = await getAuthenticatedClient();
    const query = supabase
      .from(this.table.name)
      .select()
      .order(orderBy, { ascending });
    if (orderBy !== this.table.primaryKey) query.order(this.table.primaryKey);
    return query.range(offset, end);
  }

  async byId(id: RecordId) {
    const supabase = await getAuthenticatedClient();
    return supabase
      .from(this.table.name)
      .select()
      .eq(this.table.primaryKey, id)
      .maybeSingle();
  }
}

export class Post {
  constructor(private readonly table: Table) {}

  async execute(values: RecordValues) {
    const supabase = await getAuthenticatedClient();
    return supabase.from(this.table.name).insert(values).select().single();
  }
}

export class Put {
  constructor(private readonly table: Table) {}

  async execute(id: RecordId, values: RecordValues) {
    const supabase = await getAuthenticatedClient();
    return supabase
      .from(this.table.name)
      .update(values)
      .eq(this.table.primaryKey, id)
      .select()
      .maybeSingle();
  }
}

export class Delete {
  constructor(private readonly table: Table) {}

  async execute(id: RecordId) {
    const supabase = await getAuthenticatedClient();
    return supabase
      .from(this.table.name)
      .delete()
      .eq(this.table.primaryKey, id)
      .select()
      .maybeSingle();
  }
}

export function createTableActions(name: string, primaryKey = "id") {
  const table = { name, primaryKey };

  return {
    get: new Get(table),
    post: new Post(table),
    put: new Put(table),
    delete: new Delete(table),
  };
}
