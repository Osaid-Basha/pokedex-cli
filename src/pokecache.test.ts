import { Cache } from "./pokecache";

test.concurrent.each([
  { key: "string", val: "pikachu" },
  { key: "object", val: { name: "kanto", size: 151 } },
])("stores and retrieves '$key' entries", ({ key, val }) => {
  const cache = new Cache(1_000);
  try {
    cache.add(key, val);
    expect(cache.get<typeof val>(key)).toEqual(val);
    expect(cache.get("missing")).toBeUndefined();
  } finally {
    cache.stopReapLoop();
  }
});

test("reaps old entries", async () => {
  const cache = new Cache(20);
  try {
    cache.add("stale", "data");
    await new Promise((resolve) => setTimeout(resolve, 70));
    expect(cache.get("stale")).toBeUndefined();
  } finally {
    cache.stopReapLoop();
  }
});
