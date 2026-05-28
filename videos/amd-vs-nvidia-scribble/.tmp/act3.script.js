      (function () {
        var S = '[data-composition-id="act3-shift"] ';
        var ROOT = '[data-composition-id="act3-shift"]';
        // Times below are kept as ORIGINAL absolute video times; at() rebases them
        // to this sub-composition's local 0 (the parent clip starts at T0 = 36.684s).
        var T0 = 36.684;
        var at = function (t) { return Math.round((t - T0) * 1000) / 1000; };

        gsap.registerPlugin(CustomEase);
        CustomEase.create("snapIn", "0.22, 1, 0.36, 1");
        CustomEase.create("settle", "0.16, 1, 0.3, 1");
        CustomEase.create("hardIn", "0.6, 0, 0.1, 1");
        CustomEase.create("springSettle", "0.175, 0.885, 0.32, 1.15");
        CustomEase.create("softSettle", "0.25, 1, 0.5, 1");

        window.__timelines = window.__timelines || {};
        var tl = gsap.timeline({ paused: true });

        var CUTS = [
          { id: "#cut-17", start: 36.684, dur: 3.116 },
          { id: "#cut-18", start: 39.800, dur: 4.057 },
          { id: "#cut-19", start: 43.857, dur: 4.445 },
          { id: "#cut-20", start: 48.302, dur: 5.629 },
          { id: "#cut-21", start: 53.931, dur: 3.110 },
          { id: "#cut-22", start: 57.041, dur: 3.676 },
          { id: "#cut-23", start: 60.717, dur: 16.09 }
        ];

        // ── Path-length setup (Act 3 SVG draw-on elements) ──
        var c18ShiftArrow = document.querySelector(S + "#c18-shift-arrow");
        var c18Lasso = document.querySelector(S + "#c18-lasso");
        var c19Underline = document.querySelector(S + "#c19-underline");
        var c18ShiftArrowLen = c18ShiftArrow.getTotalLength();
        var c18LassoLen = c18Lasso.getTotalLength();
        var c19UnderlineLen = c19Underline.getTotalLength();

        gsap.set(S + "#c18-shift-arrow", { strokeDasharray: c18ShiftArrowLen, strokeDashoffset: c18ShiftArrowLen });
        gsap.set(S + "#c18-lasso", { strokeDasharray: c18LassoLen, strokeDashoffset: c18LassoLen });
        gsap.set(S + "#c19-underline", { strokeDasharray: c19UnderlineLen, strokeDashoffset: c19UnderlineLen });
        gsap.set(S + "#c21-slab-top", { y: 0 });
        gsap.set(S + "#c21-slab-bottom", { y: 0 });
        gsap.set(S + "#c21-margin-gap", { height: 320 });
        gsap.set(S + "#c21-metric-peak", { opacity: 1, scale: 1 });
        gsap.set(S + "#c21-metric-squeeze", { opacity: 0, scale: 1.6 });
        gsap.set(S + "#c21-impact-flash", { opacity: 0 });
        gsap.set(S + ".c24-check-path", { strokeDasharray: 30, strokeDashoffset: 30 });

        // ── Cut visibility + camera drift ──
        CUTS.forEach(function (c, i) {
          tl.set(S + c.id, { display: "block", opacity: 1 }, at(c.start));
          var others = CUTS.filter(function (_, j) { return j !== i; }).map(function (o) { return S + o.id; });
          tl.set(others, { display: "none", opacity: 0 }, at(c.start));
          var dir = (i % 2 === 0) ? 1 : -1;
          tl.fromTo(S + c.id + " .drift",
            { scale: 1.00, x: 0 },
            { scale: 1.03, x: 10 * dir, duration: c.dur, ease: "none", overwrite: "auto" },
            at(c.start));
        });

        // Cut 17 — Lisa Su Keynote Stage Reveal
        tl.fromTo(S + "#c17-glass", { y: 150, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, ease: "settle" }, at(37.20));
        tl.fromTo(S + "#cut-17 .c17-pill", { x: 30, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.4, ease: "snapIn" }, at(37.60));

        // Cut 18 — Twin-Card Comparison Mapping
        tl.fromTo([S + "#c18-card-train", S + "#c18-card-infer"],
          { y: 120, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.12, ease: "settle" },
          at(40.00));
        tl.to(S + "#c18-shift-arrow", { strokeDashoffset: 0, duration: 0.5, ease: "snapIn" }, at(40.80));
        tl.to(S + "#c18-lasso", { strokeDashoffset: 0, duration: 0.4, ease: "snapIn" }, at(41.30));
        tl.fromTo(S + ".c18-flow-line.gold", { strokeDashoffset: 0 }, { strokeDashoffset: -120, duration: 4.057, ease: "none" }, at(39.800));
        tl.fromTo(S + ".c18-flow-line.blue", { strokeDashoffset: 0 }, { strokeDashoffset: -120, duration: 4.057, ease: "none" }, at(39.800));

        // Cut 19 — Dynamic Donut Spend Chart
        tl.fromTo(S + "#c19-donut-card-container", { scale: 0.92, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.65, ease: "springSettle" }, at(44.00));
        tl.to(S + "#c19-donut-active", { strokeDashoffset: 94.25, duration: 0.9, ease: "settle" }, at(44.40));
        var c19TickerVal = { val: 0 };
        tl.to(c19TickerVal, {
          val: 90,
          duration: 0.8,
          ease: "settle",
          onUpdate: function () {
            var pctEl = document.querySelector(S + "#c19-percentage-stat .pct");
            if (pctEl) pctEl.textContent = Math.round(c19TickerVal.val) + "%";
          }
        }, at(44.80));
        tl.to(S + "#c19-underline", { opacity: 1, strokeDashoffset: 0, duration: 0.35, ease: "snapIn" }, at(45.60));

        // Cut 20 — Donut Morph & Inference Growth Bars
        tl.fromTo(S + "#c20-bars-card-container", { scale: 0.92, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: "springSettle" }, at(48.50));
        tl.fromTo([S + "#c20-bar-exp", S + "#c20-bar-proj"], { scaleY: 0 }, { scaleY: 1, duration: 0.8, stagger: 0.15, ease: "settle" }, at(48.90));
        tl.fromTo(S + "#c20-growth-tag-stamp", { scale: 2.0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.35, ease: "springSettle" }, at(49.80));

        // Cut 21 — Woven Mechanical Margin Squeeze
        tl.fromTo(S + "#c21-crush-container-wrapper", { y: 1200 }, { y: 0, duration: 0.65, ease: "springSettle" }, at(54.05));

        // THE SQUEEZE IMPACT (t = 55.30s)
        tl.to(S + "#c21-slab-top", { y: 136, duration: 0.15, ease: "snapIn" }, at(55.30));
        tl.to(S + "#c21-slab-bottom", { y: -136, duration: 0.15, ease: "snapIn" }, at(55.30));
        tl.to(S + "#c21-margin-gap", { height: 48, duration: 0.15, ease: "snapIn" }, at(55.30));
        tl.to(S + "#c21-laser", { borderTopColor: "#ff3d00", duration: 0.15 }, at(55.30));
        tl.to(S + "#c21-metric-peak", { opacity: 0, scale: 0.6, duration: 0.15, ease: "snapOut" }, at(55.30));
        tl.to(S + "#c21-metric-squeeze", { opacity: 1, scale: 1.0, duration: 0.25, ease: "springSettle" }, at(55.30));
        tl.fromTo(S + "#c21-impact-flash", { opacity: 0 }, { opacity: 0.4, duration: 0.05 }, at(55.30));
        tl.to(S + "#c21-impact-flash", { opacity: 0, duration: 0.2 }, at(55.35));
        tl.fromTo(ROOT, { y: 0 }, { y: 8, duration: 0.03, repeat: 7, yoyo: true, ease: "sine.inOut" }, at(55.30));
        tl.set(ROOT, { y: 0 }, at(55.55));

        // Cut 22 — AMD MI300X Performance Card & Winner Stamp Climax
        tl.fromTo(S + "#c22-winner-card",
          { scale: 0.6, rotateY: -80, rotateX: 15, opacity: 0, z: -200 },
          { scale: 1, rotateY: 0, rotateX: 0, opacity: 1, z: 0, duration: 0.8, ease: "settle" },
          at(57.15));
        tl.fromTo(S + "#c22-chip-render", { x: 150, opacity: 0 }, { x: 0, opacity: 0.95, duration: 0.6, ease: "settle" }, at(57.50));
        tl.fromTo(S + "#c22-stamp",
          { scale: 3.0, opacity: 0, rotate: -30 },
          { scale: 1, opacity: 0.95, rotate: -15, duration: 0.25, ease: "springSettle" },
          at(58.20));
        tl.fromTo(ROOT, { y: 0 }, { y: 6, duration: 0.04, repeat: 5, yoyo: true, ease: "sine.inOut" }, at(58.45));
        tl.set(ROOT, { y: 0 }, at(58.69));

        // ── COMBINED OUTRO — Cuts 23/24/25 (within cut-23 scene) ──
        tl.from(S + "#c25-logo", { y: -20, opacity: 0, duration: 0.5, ease: "settle" }, at(60.717));

        // PHASE 1: Fractional Trading
        tl.from(S + "#eyebrow-fractional", { y: -10, opacity: 0, duration: 0.5, ease: "settle" }, at(60.85));
        tl.from(S + "#c23-brokerage-card", { y: 500, scale: 0.9, opacity: 0, duration: 0.95, ease: "springSettle" }, at(61.10));
        tl.from(S + "#cut-23 .c23-stock-circle", { scale: 0, rotate: -30, opacity: 0, duration: 0.65, ease: "springSettle", stagger: 0.08 }, at(61.35));
        tl.from(S + "#c23-divider", { scaleX: 0, opacity: 0, duration: 0.65, ease: "softSettle" }, at(61.90));
        tl.from(S + "#c23-dollar-card", { y: 60, scale: 0.8, opacity: 0, duration: 0.75, ease: "springSettle" }, at(62.20));
        tl.from(S + "#c23-dollar-coin", { scale: 0, opacity: 0, duration: 0.75, ease: "springSettle" }, at(62.50));
        tl.fromTo(S + "#c23-dollar-coin", { rotationY: 0 }, { rotationY: 360 * 2, duration: 4.2, ease: "none" }, at(62.20));
        tl.from(S + "#c23-brokerage-card .c23-dollar-sub", { y: 10, opacity: 0, duration: 0.5, ease: "settle" }, at(63.15));
        tl.to(S + "#c23-dollar-card", { scale: 1.02, duration: 0.55, repeat: 1, yoyo: true, ease: "sine.inOut" }, at(63.45));

        // Phase 1 Transition Out
        tl.to(S + "#eyebrow-fractional", { opacity: 0, y: -20, duration: 0.4, ease: "power2.in" }, at(66.4));
        tl.to(S + "#c23-brokerage-card", { opacity: 0, y: -100, scale: 0.9, duration: 0.45, ease: "power2.in" }, at(66.4));

        // PHASE 2: Bite-Sized Learning
        tl.from(S + "#eyebrow-learning", { y: 20, opacity: 0, duration: 0.45, ease: "settle" }, at(66.914));
        tl.from(S + "#c24-bg-card", { y: 80, scale: 0.9, opacity: 0, duration: 0.65, ease: "springSettle" }, at(67.15));
        tl.from(S + "#c24-chat-thread", { y: 80, scale: 0.9, opacity: 0, duration: 0.65, ease: "springSettle" }, at(67.15));
        tl.from(S + "#c24-checklist", { y: 80, opacity: 0, duration: 0.7, ease: "settle" }, at(68.95));
        tl.from(S + "#c24-checklist .c24-checklist-row", { x: -40, opacity: 0, duration: 0.45, ease: "springSettle", stagger: 0.15 }, at(69.15));
        tl.to(S + "#c24-checklist .c24-check-path", { strokeDashoffset: 0, duration: 0.45, ease: "power2.out", stagger: 0.15 }, at(69.45));

        // Phase 2 Transition Out
        tl.to(S + "#eyebrow-learning", { opacity: 0, y: -20, duration: 0.4, ease: "power2.in" }, at(71.2));
        tl.to(S + "#c24-bg-card", { opacity: 0, y: -100, scale: 0.9, duration: 0.45, ease: "power2.in" }, at(71.2));
        tl.to(S + "#c24-chat-thread", { opacity: 0, y: -100, scale: 0.9, duration: 0.45, ease: "power2.in" }, at(71.2));
        tl.to(S + "#c24-checklist", { opacity: 0, y: 100, scale: 0.9, duration: 0.45, ease: "power2.in" }, at(71.25));

        // PHASE 3: Play, Earn, CTA Outro
        tl.from(S + "#eyebrow-wealth", { y: 20, opacity: 0, duration: 0.45, ease: "settle" }, at(71.702));
        tl.from(S + "#c25-mobile-showcase", { opacity: 0, scale: 0.8, duration: 0.6, ease: "springSettle" }, at(72.05));
        tl.from(S + "#cut-23 .c25-phone-left", { x: -180, y: 80, rotate: -25, opacity: 0, duration: 0.85, ease: "springSettle" }, at(72.15));
        tl.from(S + "#cut-23 .c25-phone-right", { x: 180, y: -80, rotate: 25, opacity: 0, duration: 0.85, ease: "springSettle" }, at(72.30));
        tl.from(S + "#c25-cta", { scale: 0.5, opacity: 0, duration: 0.8, ease: "springSettle" }, at(73.35));
        tl.to(S + "#c25-cta .c25-cta-button", { scale: 1.05, duration: 0.8, repeat: 3, yoyo: true, ease: "sine.inOut" }, at(74.20));

        window.__timelines["act3-shift"] = tl;
      })();
