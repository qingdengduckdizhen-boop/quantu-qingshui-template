import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { getJson, putJson, updateById, deleteById, insert, nextId } from "./oss-db";

const ANN_KEY = "data/announcements.json";
const BAN_KEY = "data/bans.json";
const SUB_KEY = "data/submissions.json";

interface Announcement {
  id: number;
  title: string;
  content: string;
  author: string | null;
  date: string;
  images?: string[]; // 公告配图（OSS key）
}

interface Ban {
  id: number;
  userId: number;
  reason: string;
  adminName: string | null;
  createdAt: string;
}

interface Submission {
  id: number;
  name: string;
  email: string;
  type: string;
  content: string;
  status: string;
  createdAt: string;
}

export const adminRouter = createRouter({
  getAnnouncements: publicQuery.query(async () => getJson<Announcement>(ANN_KEY)),
  createAnnouncement: publicQuery
    .input(z.object({ title: z.string(), content: z.string(), author: z.string().optional(), images: z.array(z.string()).optional() }))
    .mutation(async ({ input }) => {
      const items = await getJson<Announcement>(ANN_KEY);
      items.push({ id: items.length ? Math.max(...items.map((i) => i.id)) + 1 : 1, title: input.title, content: input.content, author: input.author || null, date: new Date().toISOString(), images: input.images || [] });
      await putJson(ANN_KEY, items);
      return { success: true };
    }),
  updateAnnouncement: publicQuery
    .input(z.object({ id: z.number(), title: z.string(), content: z.string(), images: z.array(z.string()).optional() }))
    .mutation(async ({ input }) => {
      await updateById<Announcement>(ANN_KEY, input.id, { title: input.title, content: input.content, ...(input.images !== undefined ? { images: input.images } : {}) });
      return { success: true };
    }),
  deleteAnnouncement: publicQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await deleteById<Announcement>(ANN_KEY, input.id);
      return { success: true };
    }),

  getBans: publicQuery.query(async () => getJson<Ban>(BAN_KEY)),
  createBan: publicQuery
    .input(z.object({ userId: z.number(), reason: z.string(), adminName: z.string().optional() }))
    .mutation(async ({ input }) => {
      const items = await getJson<Ban>(BAN_KEY);
      items.push({ id: items.length ? Math.max(...items.map((i) => i.id)) + 1 : 1, userId: input.userId, reason: input.reason, adminName: input.adminName || null, createdAt: new Date().toISOString() });
      await putJson(BAN_KEY, items);
      return { success: true };
    }),
  deleteBan: publicQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await deleteById<Ban>(BAN_KEY, input.id);
      return { success: true };
    }),

  listSubmissions: publicQuery.query(async () => getJson<Submission>(SUB_KEY)),
  createSubmission: publicQuery
    .input(z.object({ name: z.string(), email: z.string().email(), type: z.string(), content: z.string() }))
    .mutation(async ({ input }) => {
      await insert<Submission>(SUB_KEY, {
        id: await nextId<Submission>(SUB_KEY),
        name: input.name,
        email: input.email,
        type: input.type,
        content: input.content,
        status: "pending",
        createdAt: new Date().toISOString(),
      });
      return { success: true };
    }),
});
