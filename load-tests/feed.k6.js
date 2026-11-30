// Load test: expected traffic against Inkwell's feed.
// The target comes from BASE_URL so the same script runs against staging,
// a local Docker Compose stack, or anywhere else.
import http from "k6/http";
import { check, sleep } from "k6";

const BASE_URL = __ENV.BASE_URL || "http://localhost:3000";

export const options = {
  vus: 20,
  duration: "30s",
  thresholds: {
    http_req_duration: ["p(95)<500"],
  },
};

export function setup() {
  // Wake the free Render instance before timing starts, so cold-start
  // latency does not pollute the P95 measurement.
  http.get(`${BASE_URL}/api/health`, { timeout: "120s" });
}

export default function () {
  const res = http.get(`${BASE_URL}/api/posts`);
  check(res, { "status is 200": (r) => r.status === 200 });
  sleep(1);
}
