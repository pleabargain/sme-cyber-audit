/* SME Cyber Audit — small, dependency-free interactions. */
(() => {
  "use strict";

  const doc = document;
  const $ = (selector, scope = doc) => scope.querySelector(selector);
  const $$ = (selector, scope = doc) => Array.from(scope.querySelectorAll(selector));

  /* ------------------------------------------------------------------------
     Mobile navigation
     ------------------------------------------------------------------------ */

  const navToggle = $(".nav-toggle");
  const mobileNav = $("#mobile-nav");

  if (navToggle && mobileNav) {
    const closeNav = ({ returnFocus = false } = {}) => {
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open menu");
      mobileNav.hidden = true;
      doc.body.classList.remove("nav-open");
      if (returnFocus) navToggle.focus();
    };

    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
      mobileNav.hidden = isOpen;
      doc.body.classList.toggle("nav-open", !isOpen);
    });

    $$("a", mobileNav).forEach((link) => link.addEventListener("click", () => closeNav()));

    doc.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !mobileNav.hidden) closeNav({ returnFocus: true });
    });

    doc.addEventListener("click", (event) => {
      if (!mobileNav.hidden && !event.target.closest(".site-header")) closeNav();
    });

    const desktopQuery = window.matchMedia("(min-width: 981px)");
    const handleDesktop = (event) => {
      if (event.matches) closeNav();
    };
    if (typeof desktopQuery.addEventListener === "function") {
      desktopQuery.addEventListener("change", handleDesktop);
    } else if (typeof desktopQuery.addListener === "function") {
      desktopQuery.addListener(handleDesktop);
    }
  }

  /* ------------------------------------------------------------------------
     Tool filter
     ------------------------------------------------------------------------ */

  const filterButtons = $$(".filter-btn");
  const toolCards = $$(".tool-card");
  const toolCount = $("#tool-count");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter || "all";
      filterButtons.forEach((other) => other.setAttribute("aria-pressed", String(other === button)));

      let visible = 0;
      toolCards.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.hidden = !show;
        if (show) visible += 1;
      });

      if (toolCount) {
        toolCount.textContent = `Showing ${visible} of ${toolCards.length} tools`;
      }
    });
  });

  /* ------------------------------------------------------------------------
     Self-audit: 12 questions across the six NIST CSF 2.0 functions
     ------------------------------------------------------------------------ */

  const AUDIT = [
    {
      id: "govern",
      num: "01",
      name: "Govern",
      desc: "Set direction, roles, risk appetite and supplier oversight.",
      questions: [
        { id: "g1", cis: ["14.1", "17.1"], text: "Does one named person own cybersecurity, with a written policy approved by leadership?" },
        { id: "g2", cis: ["15.1"], text: "Have you reviewed the cyber risks of key suppliers and business-critical systems in the last 12 months?" }
      ]
    },
    {
      id: "identify",
      num: "02",
      name: "Identify",
      desc: "Know your assets, data, services and exposure.",
      questions: [
        { id: "i1", cis: ["1.1", "2.1", "3.2"], text: "Do you keep a current list of hardware, software, cloud services and the data each one holds?" },
        { id: "i2", cis: ["1.1", "5.1", "5.4"], text: "Do you know which assets are reachable from the internet and who can administer them?" }
      ]
    },
    {
      id: "protect",
      num: "03",
      name: "Protect",
      desc: "Put guardrails on access, configuration and change.",
      questions: [
        { id: "p1", cis: ["6.3", "6.4", "6.5"], text: "Is multifactor authentication (MFA) enforced on email, remote access and every admin account?" },
        { id: "p2", cis: ["4.1", "7.1", "7.3", "7.4", "12.1"], text: "Is there a named owner and a monthly routine for critical patches and secure configuration?" }
      ]
    },
    {
      id: "detect",
      num: "04",
      name: "Detect",
      desc: "Collect the right signals and find the unusual.",
      questions: [
        { id: "d1", cis: ["8.1", "8.2", "8.3"], text: "Are logs from endpoints, servers, firewalls and identity systems collected in one place?" },
        { id: "d2", cis: ["10.1", "10.2"], text: "Is at least one alert tested for suspicious admin, malware or network behavior?" }
      ]
    },
    {
      id: "respond",
      num: "05",
      name: "Respond",
      desc: "Turn an alert into clear, practiced action.",
      questions: [
        { id: "r1", cis: ["17.1", "17.2", "17.3"], text: "Is there a written incident plan with roles, contacts and an offline copy?" },
        { id: "r2", cis: ["4.4", "8.3", "17.1", "17.2"], text: "Can someone isolate a host, preserve evidence and reach a decision without the network?" }
      ]
    },
    {
      id: "recover",
      num: "06",
      name: "Recover",
      desc: "Restore services and learn from the event.",
      questions: [
        { id: "c1", cis: ["11.1", "11.2", "11.3", "11.4"], text: "Are backups kept separate from the network and offline, and was a restore tested in the last 6 months?" },
        { id: "c2", cis: ["3.1", "11.1"], text: "Are recovery time and acceptable data loss written down for critical systems?" }
      ]
    }
  ];

  const LEVELS = [
    {
      max: 8,
      label: "Foundation first.",
      copy: "Start with ownership, asset inventory, MFA and tested backups. Do not buy sensors yet."
    },
    {
      max: 16,
      label: "Gaps are visible.",
      copy: "Pick the two lowest-scoring functions. Fix those before adding more tools."
    },
    {
      max: 20,
      label: "The routine is forming.",
      copy: "Now test it: run a tabletop, restore a backup and validate one alert end to end."
    },
    {
      max: 24,
      label: "Prove and improve.",
      copy: "Keep the rhythm. Test detections, review suppliers and exercise recovery each quarter."
    }
  ];

  const NEXT_ACTIONS = {
    govern: "Name an owner and write a one-page policy this week.",
    identify: "Export a list of every device, service and internet-facing asset you can find.",
    protect: "Turn on MFA for email, remote access and admin accounts, then patch the most exposed systems.",
    detect: "Send endpoint, firewall and identity logs to one place and review them twice a week.",
    respond: "Write a one-page incident card with roles, contacts and the first three actions.",
    recover: "Test one restore from an offline backup and record how long it took."
  };

  const auditForm = $("#audit-form");
  const questionsRoot = $("#audit-questions");

  if (auditForm && questionsRoot) {
    const STORAGE_KEY = "sme-cyber-audit-v1";
    const QUESTION_COUNT = AUDIT.reduce((total, fn) => total + fn.questions.length, 0);
    const MAX_SCORE = QUESTION_COUNT * 2;
    const allowedIds = new Set(AUDIT.flatMap((fn) => fn.questions.map((question) => question.id)));

    const elements = {
      progress: $("#score-progress"),
      value: $("#score-value"),
      statusTag: $("#status-tag"),
      statusTitle: $("#status-title"),
      statusCopy: $("#status-copy"),
      next: $("#score-next"),
      reset: $("#audit-reset")
    };

    let answers = loadAnswers();

    function loadAnswers() {
      try {
        const raw = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "{}");
        const clean = {};
        if (raw && typeof raw === "object") {
          Object.keys(raw).forEach((key) => {
            const value = raw[key];
            if (allowedIds.has(key) && (value === 0 || value === 1 || value === 2)) {
              clean[key] = value;
            }
          });
        }
        return clean;
      } catch (error) {
        return {};
      }
    }

    function saveAnswers() {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
      } catch (error) {
        /* Storage can be blocked or full. The score still works for this visit. */
      }
    }

    function clearAnswers() {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch (error) {
        /* Nothing else to do. */
      }
    }

    function buildAudit() {
      const fragment = doc.createDocumentFragment();

      AUDIT.forEach((fn) => {
        const group = doc.createElement("section");
        group.className = "audit-group";
        group.dataset.function = fn.id;
        group.setAttribute("aria-labelledby", `fn-title-${fn.id}`);

        const head = doc.createElement("div");
        head.className = "func-head";
        head.innerHTML =
          `<div class="func-title">` +
            `<span class="func-num" aria-hidden="true">${fn.num}</span>` +
            `<h3 id="fn-title-${fn.id}">${fn.name}</h3>` +
            `<span class="func-desc">${fn.desc}</span>` +
          `</div>` +
          `<span class="func-score" data-score="${fn.id}">0 / 4</span>`;
        group.appendChild(head);

        fn.questions.forEach((question) => {
          const fieldset = doc.createElement("fieldset");
          fieldset.className = "question";

          const legend = doc.createElement("legend");
          legend.textContent = question.text;
          fieldset.appendChild(legend);

          const cis = doc.createElement("p");
          cis.className = "q-cis";
          const cisLabel = doc.createElement("span");
          cisLabel.className = "q-cis-label";
          cisLabel.textContent = "CIS v8.1 IG1";
          const cisNums = doc.createElement("span");
          cisNums.className = "q-cis-nums";
          cisNums.textContent = question.cis.join(" · ");
          cis.append(cisLabel, cisNums);
          fieldset.appendChild(cis);

          const segmented = doc.createElement("div");
          segmented.className = "segmented";

          [
            { value: 2, label: "Yes" },
            { value: 1, label: "Partly" },
            { value: 0, label: "No" }
          ].forEach((option) => {
            const label = doc.createElement("label");
            const input = doc.createElement("input");
            input.type = "radio";
            input.name = question.id;
            input.value = String(option.value);
            input.checked = answers[question.id] === option.value;

            const text = doc.createElement("span");
            text.append(doc.createTextNode(`${option.label} `));
            const points = doc.createElement("small");
            points.textContent = String(option.value);
            points.setAttribute("aria-hidden", "true");
            text.appendChild(points);

            label.append(input, text);
            segmented.appendChild(label);
          });

          fieldset.appendChild(segmented);
          group.appendChild(fieldset);
        });

        fragment.appendChild(group);
      });

      questionsRoot.appendChild(fragment);
    }

    function levelFor(score) {
      return LEVELS.find((level) => score <= level.max) || LEVELS[LEVELS.length - 1];
    }

    function updateAudit() {
      let total = 0;
      let answered = 0;
      const functionScores = [];

      AUDIT.forEach((fn) => {
        let fnTotal = 0;
        let fnAnswered = 0;

        fn.questions.forEach((question) => {
          if (Object.prototype.hasOwnProperty.call(answers, question.id)) {
            fnTotal += answers[question.id];
            fnAnswered += 1;
          }
        });

        total += fnTotal;
        answered += fnAnswered;
        functionScores.push({
          id: fn.id,
          name: fn.name,
          total: fnTotal,
          answered: fnAnswered,
          count: fn.questions.length
        });

        const bar = $(`[data-bar="${fn.id}"]`);
        const barValue = $(`[data-bar-value="${fn.id}"]`);
        const score = $(`[data-score="${fn.id}"]`);
        const group = $(`.audit-group[data-function="${fn.id}"]`);

        if (bar) bar.style.width = `${(fnTotal / 4) * 100}%`;
        if (barValue) barValue.textContent = fnAnswered ? String(fnTotal) : "–";
        if (score) score.textContent = `${fnTotal} / 4`;
        if (group) group.classList.toggle("is-complete", fnAnswered === fn.questions.length);
      });

      if (elements.progress) {
        elements.progress.textContent = `${answered} of ${QUESTION_COUNT} answered`;
      }
      if (elements.value) {
        elements.value.textContent = answered ? String(total) : "—";
      }

      if (answered === 0) {
        if (elements.statusTag) elements.statusTag.textContent = "Not started";
        if (elements.statusTitle) elements.statusTitle.textContent = "Answer what you know.";
        if (elements.statusCopy) {
          elements.statusCopy.textContent = "Skip anything you cannot confirm. A low score is a starting point, not a verdict.";
        }
        if (elements.next) {
          elements.next.innerHTML = "<strong>Next move</strong> Answer a few questions to see your first action.";
        }
        return;
      }

      const level = levelFor(total);
      const complete = answered === QUESTION_COUNT;
      const scored = functionScores.filter((fn) => fn.answered > 0);
      const weakest = scored.reduce((lowest, fn) => {
        if (!lowest || fn.total < lowest.total) return fn;
        return lowest;
      }, null);

      if (elements.statusTag) {
        elements.statusTag.textContent = complete
          ? "Complete · full picture"
          : `Provisional · ${answered} of ${QUESTION_COUNT}`;
      }
      if (elements.statusTitle) elements.statusTitle.textContent = level.label;
      if (elements.statusCopy) elements.statusCopy.textContent = level.copy;

      if (elements.next && weakest) {
        const partial = weakest.answered < weakest.count ? " so far" : "";
        elements.next.innerHTML =
          `<strong>Next move</strong> ${NEXT_ACTIONS[weakest.id]}` +
          `<span class="score-next-meta">Lowest lens: ${weakest.name} · ${weakest.total}/4${partial}</span>`;
      }
    }

    buildAudit();

    auditForm.addEventListener("change", (event) => {
      const input = event.target.closest('input[type="radio"]');
      if (!input || !allowedIds.has(input.name)) return;
      answers[input.name] = Number(input.value);
      saveAnswers();
      updateAudit();
    });

    auditForm.addEventListener("submit", (event) => event.preventDefault());

    if (elements.reset) {
      elements.reset.addEventListener("click", () => {
        answers = {};
        clearAnswers();
        auditForm.reset();
        updateAudit();
      });
    }

    updateAudit();
  }
})();
