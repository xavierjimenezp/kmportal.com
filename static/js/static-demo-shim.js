(() => {
  const SITE_DEMO = {"demo_label": "Knowledge Index", "demo_preset_only": false, "demo_types": [{"id": "playbooks", "label": "SOP Playbooks"}, {"id": "runbooks", "label": "Engineering Runbooks"}, {"id": "governance", "label": "Governance & Policies"}], "demo_items": [{"name": "SOC 2 Access Review & Least-Privilege Rotation", "provider": "Security & Trust · Elena Rostova", "detail": "Quarterly audit procedure for IAM roles, SSO groups, and privileged production credentials.", "price": "7 min read", "meta": "DOC-SEC-104 · Verified 4d ago", "badge": "Security", "types": ["playbooks", "governance"]}, {"name": "Customer Success Account Handoff Playbook", "provider": "Revenue Ops · Marcus Vance", "detail": "Structured sales-to-onboarding transition checklist covering stakeholders, SLAs, and kickoff decks.", "price": "5 min read", "meta": "DOC-ONB-209 · Verified 9d ago", "badge": "Onboarding", "types": ["playbooks"]}, {"name": "Enterprise Annual Invoice Proration & Credit Memos", "provider": "Finance Desk · Priya Nair", "detail": "Exact calculation guidelines for mid-term seat upgrades, multi-year adjustments, and net-45 approvals.", "price": "6 min read", "meta": "DOC-BIL-312 · Verified 11d ago", "badge": "Billing", "types": ["playbooks"]}, {"name": "Production Incident Severity Matrix & Escalation Tree", "provider": "Site Reliability · Henrik Lind", "detail": "SEV-1 through SEV-4 response timelines, status page cadence, and incident commander handoffs.", "price": "8 min read", "meta": "DOC-ENG-401 · Verified 2d ago", "badge": "Engineering", "types": ["runbooks"]}, {"name": "Database Schema Migration Pre-Flight Checklist", "provider": "Platform Engineering · Devon Brooks", "detail": "Zero-lock rollout stages, shadow-table validation, and instant rollback triggers for PostgreSQL.", "price": "9 min read", "meta": "DOC-ENG-418 · Verified 6d ago", "badge": "Engineering", "types": ["runbooks"]}, {"name": "Zero-Downtime API Key Revocation Protocol", "provider": "Security & Trust · Elena Rostova", "detail": "Dual-key overlap rotation steps, webhook secret rollover, and partner notification templates.", "price": "4 min read", "meta": "DOC-SEC-119 · Verified 3d ago", "badge": "Security", "types": ["runbooks"]}, {"name": "Quarterly Policy Review & Document Ownership Charter", "provider": "Knowledge Governance · Clara Chen", "detail": "Verification lifecycles, stale-content alerts, and mandatory sign-off rules for regulated docs.", "price": "5 min read", "meta": "DOC-GOV-502 · Verified 1d ago", "badge": "Governance", "types": ["governance"]}, {"name": "First-Week Engineering Environment & SSO Provisioning", "provider": "IT & People Ops · Tariq Al-Mansoor", "detail": "Hardware key enrollment, local container bootstrap, and role-based repository access requests.", "price": "6 min read", "meta": "DOC-ONB-201 · Verified 5d ago", "badge": "Onboarding", "types": ["governance"]}, {"name": "Vendor Security Questionnaire & DPA Evidence Vault", "provider": "Legal & Trust · Clara Chen", "detail": "Pre-approved SIG Lite responses, subprocessor registers, and data residency attestations.", "price": "7 min read", "meta": "DOC-GOV-517 · Verified 8d ago", "badge": "Governance", "types": ["governance"]}]};
  const origFetch = window.fetch ? window.fetch.bind(window) : null;
  if (!origFetch) return;

  function buildDemoPayload(urlString) {
    const parsed = new URL(urlString, window.location.origin);
    const validTypes = new Set(SITE_DEMO.demo_types.map((t) => t.id));
    const kind = (parsed.searchParams.get("type") || SITE_DEMO.demo_types[0].id).toLowerCase();
    if (!validTypes.has(kind)) {
      return { status: 400, body: { error: "Choose one of the available demo categories." } };
    }
    const rawQuery = SITE_DEMO.demo_preset_only
      ? ""
      : (parsed.searchParams.get("query") || "").trim().slice(0, 120);
    let items = SITE_DEMO.demo_items.filter((item) => item.types.includes(kind));
    if (rawQuery && !SITE_DEMO.demo_preset_only) {
      const needle = rawQuery.toLowerCase();
      items = [...items].sort((a, b) => {
        const aHit = Object.values(a).join(" ").toLowerCase().includes(needle) ? 0 : 1;
        const bHit = Object.values(b).join(" ").toLowerCase().includes(needle) ? 0 : 1;
        return aHit - bHit;
      });
      items = items.map((item) => ({ ...item, name: `${rawQuery} · ${item.name}` }));
    }
    return {
      status: 200,
      body: {
        demo: true,
        type: kind,
        query: rawQuery,
        label: SITE_DEMO.demo_label,
        results: items.slice(0, 3),
      },
    };
  }

  window.fetch = function staticDemoFetch(input, init) {
    const urlStr = typeof input === "string" ? input : (input && input.url) || "";
    if (/(^|\/)(api\/demo|api\/search)(\?|$)/.test(urlStr)) {
      const res = buildDemoPayload(urlStr);
      return Promise.resolve(
        new Response(JSON.stringify(res.body), {
          status: res.status,
          headers: { "Content-Type": "application/json" },
        })
      );
    }
    return origFetch(input, init);
  };
})();
