import { list, moderate } from "./lanterns.js";
const [action = "list", id] = process.argv.slice(2);
if (action === "list") console.table(await list(true));
else if (["approve", "reject"].includes(action) && id) {
  if (!(await moderate(id, action === "approve")))
    throw new Error("No pending lantern with that ID");
  console.log("Updated the lantern queue.");
} else throw new Error("Use list, approve <id> or reject <id>");
