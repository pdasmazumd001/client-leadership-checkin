import fs from "fs";
import path from "path";
import type { ProjectMeta, WeeklyUpdate, WeeklyUpdateIndex } from "./types";

const contentDir = path.join(process.cwd(), "content");
const updatesDir = path.join(contentDir, "updates");

export function getProjectMeta(): ProjectMeta {
  const filePath = path.join(contentDir, "project.json");
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as ProjectMeta;
}

export function getUpdateIndex(): WeeklyUpdateIndex {
  const filePath = path.join(contentDir, "index.json");
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as WeeklyUpdateIndex;
}

export function getAllWeekIds(): string[] {
  const index = getUpdateIndex();
  return index.updates
    .map((u) => u.weekOf)
    .sort((a, b) => b.localeCompare(a));
}

export function getLatestWeekId(): string {
  const weeks = getAllWeekIds();
  if (weeks.length === 0) {
    throw new Error("No weekly updates found in content/index.json");
  }
  return weeks[0];
}

export function getWeeklyUpdate(weekOf: string): WeeklyUpdate {
  const filePath = path.join(updatesDir, `${weekOf}.json`);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Weekly update not found: ${weekOf}`);
  }
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as WeeklyUpdate;
}

export function getLatestUpdate(): WeeklyUpdate {
  return getWeeklyUpdate(getLatestWeekId());
}
