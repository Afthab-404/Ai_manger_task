import { Router, type IRouter } from "express";
import { db, projectsTable, tasksTable, membersTable, activityTable } from "@workspace/db";
import { GetDashboardSummaryResponse, GetRecentActivityResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/dashboard/summary", async (_req, res): Promise<void> => {
  const projects = await db.select().from(projectsTable);
  const tasks = await db.select().from(tasksTable);
  const members = await db.select().from(membersTable);

  const today = new Date().toISOString().split("T")[0];
  const totalProjects = projects.length;
  const activeProjects = projects.filter((p) => p.status === "active").length;
  const totalTasks = tasks.length;
  const todo = tasks.filter((t) => t.status === "todo").length;
  const in_progress = tasks.filter((t) => t.status === "in_progress").length;
  const in_review = tasks.filter((t) => t.status === "in_review").length;
  const done = tasks.filter((t) => t.status === "done").length;
  const overdueCount = tasks.filter((t) => t.dueDate && t.dueDate < today && t.status !== "done").length;

  res.json(
    GetDashboardSummaryResponse.parse({
      totalProjects,
      activeProjects,
      totalTasks,
      tasksByStatus: { todo, in_progress, in_review, done },
      overdueCount,
      totalMembers: members.length,
    })
  );
});

router.get("/dashboard/activity", async (_req, res): Promise<void> => {
  const activity = await db
    .select()
    .from(activityTable)
    .orderBy(activityTable.createdAt)
    .limit(20);

  // Sort descending in-memory
  const sorted = [...activity].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  res.json(GetRecentActivityResponse.parse(sorted));
});

export default router;
