---
title: "Stop Shipping Regressions: A Pragmatic Testing Strategy for Small SaaS Teams"
description: "You don't need 80% coverage. You need the right 20%. A layered testing strategy for small teams — what to test, what to skip, and the CI setup that catches bugs before users do."
pubDate: 2026-12-10
category: saas-dev
tags: ["testing", "ci", "quality", "engineering"]
---

Small teams don't fail at testing because they lack skill. They fail because they copy strategies built for 100-engineer organizations — then burn out maintaining tests for code that changes every week. Here's the layered approach that works when the team is 1–5 people.

## The pyramid, resized

For a small SaaS, think in three layers with a hard budget:

**Layer 1 — Pure unit tests (cheap, many).** Test business logic with zero I/O: pricing calculations, date math, permission checks, input validation. If a function takes money from a user, it gets unit tests. If it renders a button, it doesn't.

**Layer 2 — API integration tests (medium, focused).** Spin up a real test database, call your actual HTTP handlers, assert on responses. This layer catches the bugs users actually file: serialization mismatches, missing auth checks, transaction rollbacks.

**Layer 3 — A handful of end-to-end smoke tests (expensive, few).** Sign up → create project → invite teammate → see it on the dashboard. **Four to six of these, total.** They run on every deploy, and they exist to answer one question: *is the product fundamentally up?*

## What NOT to test

- **Component rendering snapshots.** They break on every design tweak and catch nothing.
- **Third-party SDK internals.** Mock at the boundary; don't test Stripe's code.
- **Simple getters and configuration.** Test cost exceeds defect cost.
- **Coverage percentage as a goal.** 40% coverage of the *right* code beats 80% coverage padded with tests of trivial getters.

## The auth test that pays for itself

If you only write one integration test suite, write the **authorization matrix**:

```ts
describe('workspace access', () => {
  const roles = ['owner', 'admin', 'member', 'guest', 'anonymous'];

  for (const role of roles) {
    it(`${role} cannot delete the workspace unless owner/admin`, async () => {
      const res = await request(app)
        .delete(`/api/workspaces/${ws.id}`)
        .set('Authorization', bearer(role));

      const allowed = ['owner', 'admin'].includes(role);
      expect(res.status).toBe(allowed ? 204 : 403);
    });
  }
});
```

Every permission bug is a security bug, and this pattern — roles × actions, generated programmatically — catches them all in one place. When you add a new endpoint, adding it to the matrix is minutes; finding the hole in production is a breach report.

## CI that small teams actually keep

1. **PR checks:** typecheck → lint → unit + integration tests. Under 5 minutes or people start skipping them.
2. **Deploy preview:** every PR gets a live preview URL (Cloudflare Pages does this natively).
3. **Post-deploy smoke:** the E2E suite runs against the real deployment. If it fails, roll back automatically — before any user sees it.
4. **Flaky tests get deleted, not retried.** A test you re-run until green tests nothing.

## The discipline that matters more than tools

**Fix every production bug by writing the test first.** Reproduce the bug as a failing test, then fix it. Within a year, your test suite maps exactly to your product's *actual* history of failures — which is the highest-signal test suite you could have designed.

Coverage theater is how big companies waste time. Targeted tests on money, auth, and data integrity — plus a smoke suite and the bug-test-first discipline — is how small teams ship fast *and* sleep at night.
