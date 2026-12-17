var limits = {
  message: 80,
  name: 20,
  perDay: 3,
  shown: 30,
  body: 2048,
};
var problems = ["empty", "long", "name", "link", "words", "rate", "down"];
var isProblem = (e) => typeof e == "string" && problems.includes(e);
var invisible =
  /[\u00AD\u180E\u200B\u200E\u200F\u202A-\u202E\u2060-\u2064\u2066-\u2069\uFEFF]/g;
var controls = /[\u0000-\u001F\u007F-\u009F\u2028\u2029]/g;
function clean(e) {
  return e
    .normalize("NFC")
    .replace(invisible, "")
    .replace(controls, " ")
    .replace(/\s+/gu, " ")
    .trim();
}
var length = (e) => [...e].length;
var validName = /^[\p{L}\p{M}]+(?:[ '’.-]{1,2}[\p{L}\p{M}]+)*\.?$/u;
var blockedPatterns = [
  /\b(?:https?|ftp)\s*:/i,
  /\bwww\s*\./i,
  RegExp(
    "[\\p{L}\\p{N}-]\\.(?:com|net|org|io|in|co|xyz|info|biz|ru|cn|app|dev|ly|gg|tk|ml|ga|cf|site|online|link|click|live|shop|store|top|club|tv|uk|ai)(?![\\p{L}\\p{N}])",
    "iu",
  ),
  /[^\s@]+@[^\s@]+\.[^\s@]+/u,
  /(?:^|[\s(])@[\p{L}\p{N}_.]{2,}/u,
  /\d(?:[\s().+-]*\d){9,}/,
];
var containsLink = (e) => blockedPatterns.some((t) => t.test(e));
function validate(e) {
  let t = clean(e.message);
  let n = clean(e.name);
  return t
    ? length(t) > limits.message
      ? {
          ok: false,
          problem: "long",
        }
      : n && (length(n) > limits.name || !validName.test(n))
        ? {
            ok: false,
            problem: "name",
          }
        : containsLink(t) || containsLink(n)
          ? {
              ok: false,
              problem: "link",
            }
          : {
              ok: true,
              message: t,
              name: n,
            }
    : {
        ok: false,
        problem: "empty",
      };
}
export { limits, validate, isProblem, length };
