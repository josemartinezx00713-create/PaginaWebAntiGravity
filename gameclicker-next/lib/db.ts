import fs from "fs";
import path from "path";

const dbPath = path.join(process.cwd(), "data.json");

function readDB() {
  if (!fs.existsSync(dbPath)) {
    fs.writeFileSync(dbPath, JSON.stringify({ users: [], progress: [] }));
  }
  return JSON.parse(fs.readFileSync(dbPath, "utf-8"));
}

function writeDB(data: any) {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

export const db = {
  read: readDB,
  write: writeDB
};
