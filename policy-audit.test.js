import { test } from "node:test";
import assert from "node:assert/strict";
import { formatAuditEntry } from "./policy-audit.js";

test("formatAuditEntry formats actor and action", () => {
  assert.equal(formatAuditEntry("alice", "read"), "[audit] alice: read");
});

test("formatAuditEntry preserves values as given", () => {
  assert.equal(formatAuditEntry("bob", "write"), "[audit] bob: write");
  assert.equal(formatAuditEntry("", ""), "[audit] : ");
  assert.equal(formatAuditEntry("007", "delete"), "[audit] 007: delete");
});
