// client/src/lib/__tests__/auth.test.js (new, Lecture 22)

import { test, expect, beforeEach } from "vitest";
import { getUser, saveUser } from "../auth";

beforeEach(() => {
  localStorage.clear();
});

test("getUser returns the saved user", () => {
  saveUser({ id: "u1", displayName: "Ada" });
  expect(getUser()).toEqual({ id: "u1", displayName: "Ada" });
});

test("getUser treats a corrupted stored value as signed out instead of crashing", () => {
  localStorage.setItem("inkwell_user", "{not valid json");
  expect(getUser()).toBeNull();
});
