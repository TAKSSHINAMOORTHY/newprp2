import { createHmac, randomBytes, randomUUID } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync, renameSync } from "node:fs";
import { limits, validate } from "../src/validation.js";

const redisURL = process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.UPSTASH_REDIS_REST_TOKEN;
const secret = token || randomBytes(32);
const queue = "portfolio:lanterns:pending";
const published = "portfolio:lanterns:published";
const counters = new Map();

async function redis(...command) {
  const response = await fetch(redisURL, {
    method: "POST",
    headers: {
      Authorization: "Bearer " + token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error("Lantern storage unavailable");
  const data = await response.json();
  if (data.error) throw new Error("Lantern database rejected a command");
  return data.result;
}

// Development and preview use a local queue excluded from the static site.
function local(change) {
  if (process.env.VERCEL)
    throw new Error("Configure Redis for hosted lanterns");
  const dir = process.env.LANTERN_DIR || ".lanterns";
  const file = dir + "/queue.json";
  let data = { pending: [], published: [] };
  try {
    data = JSON.parse(readFileSync(file, "utf8"));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  if (change) {
    mkdirSync(dir, { recursive: true, mode: 0o700 });
    change(data);
    writeFileSync(file + ".tmp", JSON.stringify(data), { mode: 0o600 });
    renameSync(file + ".tmp", file);
  }
  return data;
}
async function allowed(ip) {
  const day = new Date().toISOString().slice(0, 10);
  const key =
    "portfolio:limit:" +
    createHmac("sha256", secret)
      .update(day + ip)
      .digest("hex");
  if (redisURL) {
    const count = await redis("INCR", key);
    if (count === 1) await redis("EXPIRE", key, 86400);
    return count <= limits.perDay;
  }
  const count = (counters.get(key) || 0) + 1;
  counters.set(key, count);
  return count <= limits.perDay;
}
export async function list(pending = false) {
  if (!redisURL) return local()[pending ? "pending" : "published"];
  if (pending) return (await redis("HVALS", queue)).map(JSON.parse);
  return (await redis("LRANGE", published, 0, limits.shown - 1)).map(
    JSON.parse,
  );
}
export async function moderate(id, approve) {
  if (redisURL) {
    const script = `
      local note=redis.call("HGET",KEYS[1],ARGV[1])
      if not note then return 0 end
      if ARGV[2]=="yes" then
        redis.call("LPUSH",KEYS[2],note)
        redis.call("LTRIM",KEYS[2],0,tonumber(ARGV[3])-1)
      end
      return redis.call("HDEL",KEYS[1],ARGV[1])`;
    return redis(
      "EVAL",
      script,
      2,
      queue,
      published,
      id,
      approve ? "yes" : "no",
      limits.shown,
    );
  }
  let found = false;
  local((data) => {
    const note = data.pending.find((item) => item.id === id);
    if (!note) return;
    found = true;
    data.pending = data.pending.filter((item) => item.id !== id);
    if (approve)
      data.published = [note, ...data.published].slice(0, limits.shown);
  });
  return found;
}
async function readBody(req) {
  if (req.body !== undefined) return req.body;
  let raw = "";
  for await (const part of req) {
    raw += part;
    if (Buffer.byteLength(raw) > limits.body) return null;
  }
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
export async function lanterns(req, res) {
  function reply(status, data) {
    res.writeHead(status, {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    });
    res.end(JSON.stringify(data));
  }
  try {
    if (req.method === "GET") return reply(200, { lanterns: await list() });
    if (req.method !== "POST") return reply(405, { error: "method" });
    if (req.headers["content-type"]?.split(";")[0] !== "application/json")
      return reply(415, { error: "type" });
    const body = await readBody(req);
    if (
      typeof body?.message !== "string" ||
      typeof body.name !== "string" ||
      Buffer.byteLength(JSON.stringify(body)) > limits.body
    )
      return reply(400, { error: "empty" });
    const data = validate(body);
    if (!data.ok) return reply(400, { error: data.problem });
    const id = randomUUID();
    if (body.website) return reply(201, { id });
    const ip = process.env.VERCEL
      ? req.headers["x-real-ip"]
      : req.socket.remoteAddress;
    if (!(await allowed(ip || "local"))) return reply(429, { error: "rate" });
    const country = req.headers["x-vercel-ip-country"];
    const note = {
      id,
      message: data.message,
      name: data.name || null,
      country:
        body.flag === true && /^[A-Z]{2}$/.test(country) ? country : null,
      at: new Date().toISOString(),
    };
    if (redisURL) await redis("HSET", queue, id, JSON.stringify(note));
    else local((data) => data.pending.unshift(note));
    reply(201, { id });
  } catch {
    reply(503, { error: "down" });
  }
}
