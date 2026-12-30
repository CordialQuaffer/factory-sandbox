import { test } from "node:test";
import assert from "node:assert/strict";
import { isAllowedRole } from "./policy-check.js";

test("isAllowedRole accepts admin and operator", () => {
  assert.equal(isAllowedRole("admin"), true);
  assert.equal(isAllowedRole("operator"), true);
});

test("isAllowedRole rejects other role strings", () => {
  assert.equal(isAllowedRole("reader"), false);
  assert.equal(isAllowedRole("writer"), false);
  assert.equal(isAllowedRole("guest"), false);
  assert.equal(isAllowedRole(""), false);
});

test("isAllowedRole rejects whitespace and casing variants", () => {
  assert.equal(isAllowedRole(" admin"), false);
  assert.equal(isAllowedRole("admin "), false);
  assert.equal(isAllowedRole(" admin "), false);
  assert.equal(isAllowedRole("Admin"), false);
  assert.equal(isAllowedRole("OPERATOR"), false);
  assert.equal(isAllowedRole("admin\n"), false);
  assert.equal(isAllowedRole("\toperator"), false);
});

test("isAllowedRole rejects non-string and nullish inputs without coercion", () => {
  assert.equal(isAllowedRole(null), false);
  assert.equal(isAllowedRole(undefined), false);
  assert.equal(isAllowedRole({}), false);
  assert.equal(isAllowedRole({ role: "admin" }), false);
  assert.equal(isAllowedRole(["admin"]), false);
  assert.equal(isAllowedRole(new String("admin")), false);
  assert.equal(isAllowedRole(0), false);
  assert.equal(isAllowedRole(true), false);
  assert.equal(isAllowedRole(Symbol("admin")), false);
  assert.equal(isAllowedRole(() => "admin"), false);
});
