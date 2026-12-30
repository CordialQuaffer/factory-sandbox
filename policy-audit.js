// Policy audit helpers used as factory test targets.

/** Format an audit entry for an actor and action. */
export function formatAuditEntry(actor, action) {
  return "[audit] " + actor + ": " + action;
}
