(() => {
  "use strict";

  const ARTICLES = [
    {
      id: "sec-104",
      docCode: "DOC-SEC-104",
      title: "SOC 2 Access Review & Least-Privilege Rotation",
      tag: "Security",
      owner: "Elena Rostova · Head of Security",
      readTime: "7 min read",
      verifiedLabel: "Verified 4 days ago",
      verifiedOrder: 2,
      helpful: 42,
      needsUpdate: 1,
      summary: "Quarterly IAM review steps, SSO role revocation checklists, and audit evidence export for SOC 2 Type II.",
      callout: "All privileged production access must be recertified before the 5th business day of each fiscal quarter.",
      sections: [
        {
          id: "scope",
          heading: "1. Audit Scope & Entitlement Export",
          body: "Export active user rosters from Okta, AWS IAM Identity Center, and GitHub Enterprise. Cross-match against the HRIS active directory feed to flag role changes or contractor expirations.",
          steps: [
            "Download CSV snapshots with SHA-256 checksums into the Compliance Evidence Vault.",
            "Filter elevated roles (Admin, Billing Owner, Production SSH, KMS Key Manager).",
            "Assign each department lead a dedicated review ticket with a 72-hour SLA."
          ]
        },
        {
          id: "remediation",
          heading: "2. Revocation & Evidence Sign-Off",
          body: "Any unapproved entitlement is revoked automatically at hour 72. Reviewers record rationale for retained access directly inside the ticket log.",
          steps: [
            "Confirm automated deprovisioning webhooks completed without error.",
            "Capture manager sign-off timestamp and archive bundle for external auditors."
          ]
        }
      ]
    },
    {
      id: "sec-119",
      docCode: "DOC-SEC-119",
      title: "Zero-Downtime API Key Revocation Protocol",
      tag: "Security",
      owner: "Elena Rostova · Head of Security",
      readTime: "4 min read",
      verifiedLabel: "Verified 3 days ago",
      verifiedOrder: 1,
      helpful: 36,
      needsUpdate: 0,
      summary: "Dual-key overlap rotation steps, webhook signing secret rollover, and enterprise partner notification templates.",
      callout: "Never revoke a primary production key before confirming 100% traffic cutover on the secondary key metrics dashboard.",
      sections: [
        {
          id: "issue",
          heading: "1. Issue Secondary Credential",
          body: "Generate a scoped secondary API token with identical RBAC permissions and a 24-hour overlap window so partner integrations migrate cleanly.",
          steps: [
            "Enable dual-signature verification on inbound webhook endpoints.",
            "Monitor API gateway telemetry until legacy key requests drop to zero."
          ]
        },
        {
          id: "retire",
          heading: "2. Retire & Audit Legacy Token",
          body: "Disable the compromised or expiring key, invalidate cached OAuth tokens, and record the incident reference number in the security ledger.",
          steps: [
            "Trigger cache purge across edge gateways.",
            "Send post-rotation confirmation to technical account contacts."
          ]
        }
      ]
    },
    {
      id: "onb-201",
      docCode: "DOC-ONB-201",
      title: "First-Week Engineering Environment & SSO Provisioning",
      tag: "Onboarding",
      owner: "Tariq Al-Mansoor · IT & People Ops",
      readTime: "6 min read",
      verifiedLabel: "Verified 5 days ago",
      verifiedOrder: 3,
      helpful: 58,
      needsUpdate: 2,
      summary: "Hardware security key enrollment, local container bootstrap, and role-based repository access for new engineers.",
      callout: "Hardware passkeys (FIDO2) are required before production staging VPN profiles are unlocked.",
      sections: [
        {
          id: "identity",
          heading: "1. Identity & Hardware Key Enrollment",
          body: "New hires receive two FIDO2 security keys on Day 1. Register both primary and backup keys in the SSO portal before activating developer tools.",
          steps: [
            "Complete Okta Verify and FIDO2 registration.",
            "Verify automatic assignment to team Slack channels and PagerDuty shadow rotation."
          ]
        },
        {
          id: "workspace",
          heading: "2. Local Stack & First PR Checklist",
          body: "Run the bootstrap CLI to pull signed container images, seeded fixtures, and pre-commit lint hooks.",
          steps: [
            "Execute `make bootstrap && make test-smoke` and confirm green status.",
            "Submit a documentation typo or onboarding note update as your Day 2 pull request."
          ]
        }
      ]
    },
    {
      id: "onb-209",
      docCode: "DOC-ONB-209",
      title: "Customer Success Account Handoff Playbook",
      tag: "Onboarding",
      owner: "Marcus Vance · Revenue Operations",
      readTime: "5 min read",
      verifiedLabel: "Verified 9 days ago",
      verifiedOrder: 6,
      helpful: 29,
      needsUpdate: 1,
      summary: "Structured sales-to-onboarding transition checklist covering executive sponsors, success metrics, and kickoff decks.",
      callout: "Handoff notes must be populated in CRM within 24 hours of Closed-Won signature.",
      sections: [
        {
          id: "brief",
          heading: "1. Deal Context & Technical Requirements",
          body: "Account Executives document agreed implementation milestones, SSO/SCIM requirements, and custom SLA commitments prior to the internal sync.",
          steps: [
            "Attach signed order form and security addendum.",
            "Confirm executive sponsor and day-to-day technical administrator contacts."
          ]
        },
        {
          id: "kickoff",
          heading: "2. 30-60-90 Day Launch Plan",
          body: "Customer Success schedules the kickoff call within 4 business days and shares a shared milestone tracker with the buyer team.",
          steps: [
            "Review baseline KPIs and target go-live date.",
            "Schedule weekly deployment office hours for the first 30 days."
          ]
        }
      ]
    },
    {
      id: "bil-312",
      docCode: "DOC-BIL-312",
      title: "Enterprise Annual Invoice Proration & Credit Memos",
      tag: "Billing",
      owner: "Priya Nair · Finance Operations",
      readTime: "6 min read",
      verifiedLabel: "Verified 11 days ago",
      verifiedOrder: 7,
      helpful: 31,
      needsUpdate: 1,
      summary: "Exact calculation guidelines for mid-term seat upgrades, multi-year true-ups, and net-45 credit memo approvals.",
      callout: "Credit memos exceeding $5,000 require Controller sign-off prior to ERP posting.",
      sections: [
        {
          id: "proration",
          heading: "1. Daily Proration Formula",
          body: "Mid-term add-ons are prorated strictly by remaining calendar days in the active subscription term, co-termed to the master renewal date.",
          steps: [
            "Calculate `(Annual Seat Rate / 365) × Remaining Term Days × Added Seats`.",
            "Verify tax exemption certificates before issuing revised PDF invoices."
          ]
        },
        {
          id: "credits",
          heading: "2. Credit Memo Approval Matrix",
          body: "Document root cause (billing adjustment, SLA credit, or contract amendment) and link the original invoice ID inside the accounting ledger.",
          steps: [
            "Under $5,000: Billing Manager approval.",
            "$5,000 and above: Controller + VP Finance dual approval."
          ]
        }
      ]
    },
    {
      id: "eng-401",
      docCode: "DOC-ENG-401",
      title: "Production Incident Severity Matrix & Escalation Tree",
      tag: "Engineering",
      owner: "Henrik Lind · Principal SRE",
      readTime: "8 min read",
      verifiedLabel: "Verified 2 days ago",
      verifiedOrder: 0,
      helpful: 64,
      needsUpdate: 0,
      summary: "SEV-1 through SEV-4 response SLAs, status page communication cadence, and blameless postmortem deadlines.",
      callout: "When in doubt between two severity levels, declare the higher severity first and downgrade once blast radius is verified.",
      sections: [
        {
          id: "matrix",
          heading: "1. Severity Classification & SLAs",
          body: "SEV-1 indicates complete customer-facing outage or data integrity risk (5-minute page response). SEV-2 covers degraded core workflow with workaround available (15-minute response).",
          steps: [
            "Assign Incident Commander (IC) and Communications Lead immediately.",
            "Publish initial external status page note within 15 minutes of SEV-1 declaration."
          ]
        },
        {
          id: "postmortem",
          heading: "2. Blameless Postmortem & Follow-Ups",
          body: "Draft the timeline, contributing factors, and prioritized remediation tickets within 48 business hours of resolution.",
          steps: [
            "Attach every remediation task to an owner and sprint milestone.",
            "Review lessons learned at the Thursday engineering reliability forum."
          ]
        }
      ]
    },
    {
      id: "eng-418",
      docCode: "DOC-ENG-418",
      title: "Database Schema Migration Pre-Flight Checklist",
      tag: "Engineering",
      owner: "Devon Brooks · Platform Engineering",
      readTime: "9 min read",
      verifiedLabel: "Verified 6 days ago",
      verifiedOrder: 4,
      helpful: 47,
      needsUpdate: 1,
      summary: "Zero-lock rollout stages, expand-and-contract pattern, and instant rollback triggers for high-throughput PostgreSQL.",
      callout: "Avoid `ALTER TABLE ... ADD COLUMN ... NOT NULL` without a default or concurrent backfill on tables exceeding 5M rows.",
      sections: [
        {
          id: "expand",
          heading: "1. Expand Phase & Lock Safety",
          body: "Always set `lock_timeout = '3s'` and `statement_timeout = '15s'` in migration scripts so DDL statements never queue behind long analytical queries.",
          steps: [
            "Create indexes with `CREATE INDEX CONCURRENTLY` outside transaction blocks.",
            "Run dry-run explain plans against the sanitized staging replica."
          ]
        },
        {
          id: "contract",
          heading: "2. Backfill & Contract Cleanup",
          body: "Backfill new columns in throttled 5,000-row batches while monitoring replication lag, then remove deprecated columns in a separate release.",
          steps: [
            "Confirm application dual-read parity for 24 hours.",
            "Drop legacy columns only after old container revisions are retired."
          ]
        }
      ]
    },
    {
      id: "gov-502",
      docCode: "DOC-GOV-502",
      title: "Quarterly Policy Review & Document Ownership Charter",
      tag: "Governance",
      owner: "Clara Chen · Knowledge Governance",
      readTime: "5 min read",
      verifiedLabel: "Verified 1 day ago",
      verifiedOrder: 0,
      helpful: 39,
      needsUpdate: 0,
      summary: "Verification lifecycles, automated stale-doc alerts, and mandatory executive sign-off rules for regulated playbooks.",
      callout: "Orphaned documents without an active owner are automatically flagged as 'Needs Review' after 90 days.",
      sections: [
        {
          id: "ownership",
          heading: "1. Named Ownership & Review Cadence",
          body: "Every published article must declare a functional owner (role + named individual) and a review interval of 30, 90, or 180 days depending on regulatory tier.",
          steps: [
            "Tier 1 (Security, Billing, Legal): 90-day mandatory verification.",
            "Tier 2 (Onboarding, Engineering SOPs): 180-day verification or on major release."
          ]
        },
        {
          id: "archival",
          heading: "2. Deprecation & Archival Policy",
          body: "Deprecated SOPs are never silently deleted; they are marked Superseded with a redirect link to the replacement document to preserve audit trails.",
          steps: [
            "Add replacement doc ID banner at top of archived guide.",
            "Exclude archived versions from default employee search while keeping auditor lookup active."
          ]
        }
      ]
    }
  ];

  const state = {
    query: "",
    tag: "All",
    sort: "verified",
    selectedId: ARTICLES[0].id,
    votes: {}
  };

  const els = {
    searchInput: document.getElementById("kb-live-search"),
    searchClear: document.getElementById("kb-search-clear"),
    sortSelect: document.getElementById("kb-sort-select"),
    matchSummary: document.getElementById("kb-match-summary"),
    articleList: document.getElementById("kb-article-list"),
    reader: document.getElementById("kb-reader"),
    readerToc: document.getElementById("kb-reader-toc"),
    toast: document.getElementById("docs-toast"),
    menuToggle: document.querySelector(".docs-menu-toggle"),
    mainNav: document.getElementById("docs-nav")
  };

  let toastTimer = null;
  function showToast(msg) {
    if (!els.toast) return;
    els.toast.textContent = msg;
    els.toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => els.toast.classList.remove("is-visible"), 2600);
  }

  function setupMenu() {
    if (!els.menuToggle || !els.mainNav) return;
    els.menuToggle.addEventListener("click", () => {
      const open = els.mainNav.classList.toggle("is-open");
      els.menuToggle.setAttribute("aria-expanded", String(open));
    });
  }

  function matchesQuery(article, needle) {
    if (!needle) return true;
    const haystack = [
      article.title,
      article.docCode,
      article.tag,
      article.owner,
      article.summary,
      article.callout,
      ...article.sections.map((s) => `${s.heading} ${s.body} ${s.steps.join(" ")}`)
    ].join(" ").toLowerCase();
    return haystack.includes(needle);
  }

  function getFilteredArticles() {
    const needle = state.query.trim().toLowerCase();
    const list = ARTICLES.filter((art) => {
      const tagOk = state.tag === "All" || art.tag === state.tag;
      return tagOk && matchesQuery(art, needle);
    });

    if (state.sort === "helpful") {
      list.sort((a, b) => b.helpful - a.helpful);
    } else if (state.sort === "title") {
      list.sort((a, b) => a.title.localeCompare(b.title));
    } else {
      list.sort((a, b) => a.verifiedOrder - b.verifiedOrder);
    }
    return list;
  }

  function syncTagButtons() {
    document.querySelectorAll("[data-kb-tag]").forEach((btn) => {
      const active = btn.getAttribute("data-kb-tag") === state.tag;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const needle = state.query.trim().toLowerCase();
    const tags = ["All", "Security", "Onboarding", "Billing", "Engineering", "Governance"];
    tags.forEach((tag) => {
      const count = ARTICLES.filter((a) => (tag === "All" || a.tag === tag) && matchesQuery(a, needle)).length;
      const badge = document.querySelector(`[data-count-for="${tag}"]`);
      if (badge) badge.textContent = String(count);
    });
  }

  function renderReader(article) {
    if (!els.reader || !els.readerToc) return;
    els.reader.textContent = "";
    els.readerToc.textContent = "";

    if (!article) {
      const empty = document.createElement("div");
      empty.className = "kb-empty-state";
      const p = document.createElement("p");
      p.textContent = "Select an article from the list or clear your search filter to open a playbook.";
      empty.appendChild(p);
      els.reader.appendChild(empty);
      return;
    }

    const top = document.createElement("div");
    top.className = "kb-reader__top";

    const badges = document.createElement("div");
    badges.className = "kb-reader__badges";
    const docId = document.createElement("span");
    docId.className = "kb-doc-id";
    docId.textContent = article.docCode;
    const tagPill = document.createElement("span");
    tagPill.className = "kb-tag-pill";
    tagPill.textContent = article.tag;
    badges.append(docId, tagPill);

    const verified = document.createElement("span");
    verified.className = "kb-verified-badge";
    verified.textContent = `✓ ${article.verifiedLabel}`;

    top.append(badges, verified);

    const title = document.createElement("h3");
    title.className = "kb-reader__title";
    title.textContent = article.title;

    const lead = document.createElement("p");
    lead.className = "kb-reader__lead";
    lead.textContent = article.summary;

    const byline = document.createElement("div");
    byline.className = "kb-reader__byline";
    const ownerSpan = document.createElement("span");
    ownerSpan.textContent = "Owner: ";
    const ownerStrong = document.createElement("strong");
    ownerStrong.textContent = article.owner;
    ownerSpan.appendChild(ownerStrong);

    const readSpan = document.createElement("span");
    readSpan.textContent = `Estimated read: ${article.readTime}`;
    byline.append(ownerSpan, readSpan);

    const callout = document.createElement("div");
    callout.className = "kb-reader__callout";
    const calloutStrong = document.createElement("strong");
    calloutStrong.textContent = "Policy Note: ";
    callout.append(calloutStrong, document.createTextNode(article.callout));

    els.reader.append(top, title, lead, byline, callout);

    article.sections.forEach((sec) => {
      const secEl = document.createElement("section");
      secEl.className = "kb-reader__section";
      secEl.id = `reader-sec-${article.id}-${sec.id}`;

      const h4 = document.createElement("h4");
      h4.textContent = sec.heading;
      const p = document.createElement("p");
      p.textContent = sec.body;

      const ul = document.createElement("ul");
      ul.className = "kb-reader__steps";
      sec.steps.forEach((step) => {
        const li = document.createElement("li");
        li.textContent = step;
        ul.appendChild(li);
      });

      secEl.append(h4, p, ul);
      els.reader.appendChild(secEl);

      // Populate sidebar TOC
      const tocItem = document.createElement("li");
      const tocBtn = document.createElement("button");
      tocBtn.type = "button";
      tocBtn.textContent = sec.heading;
      tocBtn.addEventListener("click", () => {
        secEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
      tocItem.appendChild(tocBtn);
      els.readerToc.appendChild(tocItem);
    });

    // Feedback bar
    const feedback = document.createElement("div");
    feedback.className = "kb-reader__feedback";

    const prompt = document.createElement("span");
    prompt.className = "kb-feedback-prompt";
    prompt.textContent = "Was this SOP accurate and actionable?";

    const actions = document.createElement("div");
    actions.className = "kb-feedback-actions";

    const currentVote = state.votes[article.id] || null;

    const upBtn = document.createElement("button");
    upBtn.type = "button";
    upBtn.className = `kb-vote-btn${currentVote === "up" ? " is-voted-up" : ""}`;
    upBtn.textContent = `Helpful (${article.helpful})`;
    upBtn.addEventListener("click", () => {
      if (state.votes[article.id] === "up") return;
      if (state.votes[article.id] === "flag") article.needsUpdate = Math.max(0, article.needsUpdate - 1);
      article.helpful += 1;
      state.votes[article.id] = "up";
      showToast(`Marked ${article.docCode} as helpful`);
      render();
    });

    const flagBtn = document.createElement("button");
    flagBtn.type = "button";
    flagBtn.className = `kb-vote-btn${currentVote === "flag" ? " is-voted-flag" : ""}`;
    flagBtn.textContent = `Needs Update (${article.needsUpdate})`;
    flagBtn.addEventListener("click", () => {
      if (state.votes[article.id] === "flag") return;
      if (state.votes[article.id] === "up") article.helpful = Math.max(0, article.helpful - 1);
      article.needsUpdate += 1;
      state.votes[article.id] = "flag";
      showToast(`Flagged ${article.docCode} for owner review`);
      render();
    });

    actions.append(upBtn, flagBtn);
    feedback.append(prompt, actions);
    els.reader.appendChild(feedback);
  }

  function render() {
    if (!els.articleList) return;
    const filtered = getFilteredArticles();
    syncTagButtons();

    if (els.searchClear) {
      els.searchClear.hidden = state.query.trim().length === 0;
    }

    if (els.matchSummary) {
      els.matchSummary.textContent = "";
      const strong = document.createElement("strong");
      strong.textContent = `${filtered.length} of ${ARTICLES.length}`;
      const suffix = state.query.trim()
        ? ` matching “${state.query.trim()}”${state.tag !== "All" ? ` in ${state.tag}` : ""}`
        : state.tag !== "All"
          ? ` verified articles in ${state.tag}`
          : " verified articles";
      els.matchSummary.append(document.createTextNode("Showing "), strong, document.createTextNode(suffix));
    }

    els.articleList.textContent = "";

    if (filtered.length === 0) {
      const empty = document.createElement("div");
      empty.className = "kb-empty-state";
      const p = document.createElement("p");
      p.textContent = "No playbooks matched your current filter.";
      const resetBtn = document.createElement("button");
      resetBtn.type = "button";
      resetBtn.className = "kb-empty-reset";
      resetBtn.textContent = "Reset filters";
      resetBtn.addEventListener("click", () => {
        state.query = "";
        state.tag = "All";
        if (els.searchInput) els.searchInput.value = "";
        render();
      });
      empty.append(p, resetBtn);
      els.articleList.appendChild(empty);
      renderReader(null);
      return;
    }

    if (!filtered.some((a) => a.id === state.selectedId)) {
      state.selectedId = filtered[0].id;
    }

    filtered.forEach((article) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = `kb-article-card${article.id === state.selectedId ? " is-selected" : ""}`;
      card.setAttribute("role", "option");
      card.setAttribute("aria-selected", String(article.id === state.selectedId));

      const meta = document.createElement("div");
      meta.className = "kb-article-card__meta";
      const tag = document.createElement("span");
      tag.className = "kb-tag-pill";
      tag.textContent = article.tag;
      const readTime = document.createElement("span");
      readTime.className = "kb-read-time";
      readTime.textContent = article.readTime;
      meta.append(tag, readTime);

      const title = document.createElement("div");
      title.className = "kb-article-card__title";
      title.textContent = article.title;

      const summary = document.createElement("p");
      summary.className = "kb-article-card__summary";
      summary.textContent = article.summary;

      const foot = document.createElement("div");
      foot.className = "kb-article-card__foot";
      const code = document.createElement("span");
      code.textContent = article.docCode;
      const helpful = document.createElement("span");
      helpful.textContent = `▲ ${article.helpful} helpful`;
      foot.append(code, helpful);

      card.append(meta, title, summary, foot);
      card.addEventListener("click", () => {
        state.selectedId = article.id;
        render();
      });
      els.articleList.appendChild(card);
    });

    const activeArticle = filtered.find((a) => a.id === state.selectedId) || filtered[0];
    renderReader(activeArticle);
  }

  function initPortal() {
    setupMenu();
    if (!els.articleList) return;

    if (els.searchInput) {
      els.searchInput.addEventListener("input", (event) => {
        state.query = event.target.value;
        render();
      });
    }

    if (els.searchClear) {
      els.searchClear.addEventListener("click", () => {
        state.query = "";
        if (els.searchInput) {
          els.searchInput.value = "";
          els.searchInput.focus();
        }
        render();
      });
    }

    if (els.sortSelect) {
      els.sortSelect.addEventListener("change", (event) => {
        state.sort = event.target.value;
        render();
      });
    }

    document.querySelectorAll("[data-kb-tag]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tag = btn.getAttribute("data-kb-tag") || "All";
        render();
      });
    });

    render();
  }

  initPortal();
})();
