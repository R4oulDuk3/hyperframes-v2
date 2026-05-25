      (function () {
        var S = '[data-composition-id="act2-checklist"] ';
        var T0 = 24.19;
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
          { id: "#cut-12", start: 24.19, dur: 3.63 },
          { id: "#cut-13", start: 27.83, dur: 8.854 }
        ];

        // ── Path-length setup (Act 2 SVG draw-on elements) ──
        var c12Check1 = document.querySelector(S + "#c12-check-1");
        var c12Check2 = document.querySelector(S + "#c12-check-2");
        var c12Check3 = document.querySelector(S + "#c12-check-3");
        var c13Underline = document.querySelector(S + "#c13-underline");
        var c14Lasso = document.querySelector(S + "#c14-lasso");
        var c14TrendLine = document.querySelector(S + "#c14-trend-line");
        var c14BreakoutLine = document.querySelector(S + "#c14-breakout-line");
        var c15Strike1 = document.querySelector(S + "#c15-strike-1");
        var c15Strike2 = document.querySelector(S + "#c15-strike-2");
        var c13Check1 = document.querySelector(S + "#c13-check-1");
        var c13Check2 = document.querySelector(S + "#c13-check-2");
        var c13Check3 = document.querySelector(S + "#c13-check-3");
        var c13UnderlineUnified = document.querySelector(S + "#c13-underline-unified");
        var c13LassoUnified = document.querySelector(S + "#c13-lasso-unified");

        var c12Check1Len = c12Check1.getTotalLength();
        var c12Check2Len = c12Check2.getTotalLength();
        var c12Check3Len = c12Check3.getTotalLength();
        var c13UnderlineLen = c13Underline.getTotalLength();
        var c14LassoLen = c14Lasso.getTotalLength();
        var c14TrendLineLen = c14TrendLine.getTotalLength();
        var c14BreakoutLineLen = c14BreakoutLine.getTotalLength();
        var c15Strike1Len = c15Strike1.getTotalLength();
        var c15Strike2Len = c15Strike2.getTotalLength();
        var c13Check1Len = c13Check1.getTotalLength();
        var c13Check2Len = c13Check2.getTotalLength();
        var c13Check3Len = c13Check3.getTotalLength();
        var c13UnderlineUnifiedLen = c13UnderlineUnified.getTotalLength();
        var c13LassoUnifiedLen = c13LassoUnified.getTotalLength();

        gsap.set(S + "#c12-check-1", { strokeDasharray: c12Check1Len, strokeDashoffset: c12Check1Len });
        gsap.set(S + "#c12-check-2", { strokeDasharray: c12Check2Len, strokeDashoffset: c12Check2Len });
        gsap.set(S + "#c12-check-3", { strokeDasharray: c12Check3Len, strokeDashoffset: c12Check3Len });
        gsap.set(S + "#c13-underline", { strokeDasharray: c13UnderlineLen, strokeDashoffset: c13UnderlineLen });
        gsap.set(S + "#c14-lasso", { strokeDasharray: c14LassoLen, strokeDashoffset: c14LassoLen });
        gsap.set(S + "#c14-trend-line", { strokeDasharray: c14TrendLineLen, strokeDashoffset: c14TrendLineLen });
        gsap.set(S + "#c14-breakout-line", { strokeDasharray: c14BreakoutLineLen, strokeDashoffset: c14BreakoutLineLen });
        gsap.set(S + "#c15-strike-1", { strokeDasharray: c15Strike1Len, strokeDashoffset: c15Strike1Len });
        gsap.set(S + "#c15-strike-2", { strokeDasharray: c15Strike2Len, strokeDashoffset: c15Strike2Len });
        gsap.set(S + "#c13-check-1", { strokeDasharray: c13Check1Len, strokeDashoffset: c13Check1Len });
        gsap.set(S + "#c13-check-2", { strokeDasharray: c13Check2Len, strokeDashoffset: c13Check2Len });
        gsap.set(S + "#c13-check-3", { strokeDasharray: c13Check3Len, strokeDashoffset: c13Check3Len });
        gsap.set(S + "#c13-underline-unified", { strokeDasharray: c13UnderlineUnifiedLen, strokeDashoffset: c13UnderlineUnifiedLen });
        gsap.set(S + "#c13-lasso-unified", { strokeDasharray: c13LassoUnifiedLen, strokeDashoffset: c13LassoUnifiedLen });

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

        // 12 — Eyebrow and checklist stagger rise
        tl.fromTo(S + "#cut-12 .act2-eyebrow", { y: 20, opacity: 0 }, { y: 0, opacity: 0.55, duration: 0.5, ease: "softSettle" }, at(24.60));
        tl.fromTo(S + "#cut-12 .c12-row", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.18, ease: "springSettle" }, at(25.10));

        // 13 — Row 1 Green checkmark & Underline draws, Expected/Actual Revenue Bars grow
        tl.to(S + "#c13-row-1", { opacity: 1, duration: 0.3 }, at(27.83));
        tl.fromTo(S + "#c13-check-1", { strokeDashoffset: c13Check1Len }, { strokeDashoffset: 0, duration: 0.4, ease: "snapIn" }, at(27.83));
        tl.fromTo(S + "#c13-underline-unified", { strokeDashoffset: c13UnderlineUnifiedLen }, { strokeDashoffset: 0, duration: 0.3, ease: "softSettle" }, at(27.83));
        tl.fromTo(S + "#unified-card", { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "springSettle" }, at(28.10));
        tl.set(S + "#c13-card", { opacity: 1 }, at(28.10));
        tl.fromTo(S + "#c13-bar-exp", { scaleY: 0 }, { scaleY: 1, duration: 0.4, ease: "softSettle" }, at(28.30));
        tl.fromTo(S + "#c13-bar-act", { scaleY: 0 }, { scaleY: 1, duration: 0.5, ease: "softSettle" }, at(28.50));
        tl.fromTo(S + "#c13-beat-badge", { scale: 0.5, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: "springSettle" }, at(29.00));

        // Animate out visuals of Card 13 graph (frosted card container remains static)
        tl.to([S + "#c13-bar-exp", S + "#c13-bar-act"], { scaleY: 0, duration: 0.3, ease: "power2.in" }, at(29.35));
        tl.to([S + "#c13-beat-badge", S + "#c13-card .c13-chart-title", S + "#c13-card .c13-bar-label", S + "#c13-card .c13-chart-line"], { opacity: 0, y: 30, duration: 0.3, ease: "power2.in" }, at(29.35));

        // 14 — Row 2 Gold checkmark & Lasso draws, MI300X standard & gold breakout lines draw
        tl.to(S + "#c13-row-1", { opacity: 0.35, duration: 0.3 }, at(29.65));
        tl.to(S + "#c13-row-2", { opacity: 1, duration: 0.3 }, at(29.65));
        tl.fromTo(S + "#c13-check-2", { strokeDashoffset: c13Check2Len }, { strokeDashoffset: 0, duration: 0.4, ease: "snapIn" }, at(29.65));
        tl.fromTo(S + "#c13-lasso-unified", { strokeDashoffset: c13LassoUnifiedLen }, { strokeDashoffset: 0, duration: 0.5, ease: "softSettle" }, at(29.65));

        // Swap Card 13 with Card 14 instantly
        tl.set(S + "#c13-card", { opacity: 0 }, at(29.65));
        tl.set(S + "#c14-card", { y: 0, opacity: 1 }, at(29.65));

        // Animate in static elements of Card 14 graph
        tl.fromTo([S + "#c14-card .c13-chart-title", S + "#c14-card svg text", S + "#c14-card svg circle", S + "#c14-card svg line"], { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.4, ease: "softSettle" }, at(29.70));
        tl.fromTo(S + "#c14-trend-line", { strokeDashoffset: c14TrendLineLen }, { strokeDashoffset: 0, duration: 0.5, ease: "softSettle" }, at(30.10));
        tl.fromTo(S + "#c14-breakout-line", { strokeDashoffset: c14BreakoutLineLen }, { strokeDashoffset: 0, duration: 0.6, ease: "softSettle" }, at(30.30));
        tl.fromTo(S + "#c14-forecast-badge", { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: "springSettle" }, at(30.80));

        // Animate out visuals of Card 14 graph
        tl.to([S + "#c14-trend-line", S + "#c14-breakout-line"], { opacity: 0, duration: 0.3, ease: "power2.in" }, at(31.00));
        tl.to([S + "#c14-forecast-badge", S + "#c14-card .c13-chart-title", S + "#c14-card svg text", S + "#c14-card svg circle", S + "#c14-card svg line"], { opacity: 0, y: 30, duration: 0.3, ease: "power2.in" }, at(31.00));

        // 15 — Row 3 Blue checkmark draws, Old story strikethrough, New premium AI card slides in
        tl.to(S + "#c13-row-2", { opacity: 0.35, duration: 0.3 }, at(31.33));
        tl.to(S + "#c13-row-3", { opacity: 1, duration: 0.3 }, at(31.33));
        tl.fromTo(S + "#c13-check-3", { strokeDashoffset: c13Check3Len }, { strokeDashoffset: 0, duration: 0.4, ease: "snapIn" }, at(31.33));

        // Swap Card 14 with Card 15 instantly
        tl.set(S + "#c14-card", { opacity: 0 }, at(31.33));
        tl.set(S + "#c15-card", { y: 0, opacity: 1 }, at(31.33));

        tl.fromTo(S + "#c15-card-discount", { y: 60, rotate: -2, opacity: 0, scale: 0.95 }, { y: 0, rotate: -1, opacity: 1, scale: 1, duration: 0.45, ease: "softSettle" }, at(31.65));
        tl.fromTo(S + "#c15-strike-1", { strokeDashoffset: c15Strike1Len }, { strokeDashoffset: 0, duration: 0.25, ease: "snapIn" }, at(31.85));
        tl.fromTo(S + "#c15-strike-2", { strokeDashoffset: c15Strike2Len }, { strokeDashoffset: 0, duration: 0.25, ease: "snapIn" }, at(32.00));

        // Slap & crumple physics on stroke 2 impact
        tl.to(S + "#c15-card-discount", { rotate: -4, y: 15, scale: 0.94, opacity: 0.45, filter: "grayscale(100%)", duration: 0.4, ease: "bounce.out" }, at(32.00));

        // 3D Spring Entrance for AI Engine card
        tl.fromTo(S + "#c15-card-engine",
          { opacity: 0, scale: 0.75, z: -250, rotateY: -80, rotateX: 12, rotate: -12, y: 80 },
          { opacity: 1, scale: 1, z: 0, rotateY: 0, rotateX: 0, rotate: 2, y: 0, duration: 0.8, ease: "springSettle" },
          at(32.10));
        tl.fromTo(S + "#c15-card-engine", { boxShadow: "0 0 0px rgba(22, 88, 255, 0)" }, { boxShadow: "0 0 50px rgba(22, 88, 255, 0.45)", duration: 0.6, ease: "softSettle" }, at(32.15));
        tl.to(S + "#c15-card-engine", { scale: 1.03, duration: 0.15, yoyo: true, repeat: 1, ease: "sine.inOut" }, at(32.15));

        // 16 — Stamp Climax: Lisa Su fades in, Giant APPROVED stamp slams, Canvas Shakes
        tl.to([S + "#c13-row-1", S + "#c13-row-2", S + "#c13-row-3"], { opacity: 1, duration: 0.4 }, at(33.07));
        tl.fromTo(S + "#c16-lisa-su", { opacity: 0 }, { opacity: 0.12, duration: 0.5, ease: "softSettle" }, at(33.50));
        tl.fromTo(S + "#c16-stamp", { scale: 3.5, rotate: -25, opacity: 0, xPercent: -50, yPercent: -50 }, { scale: 1, rotate: -6, opacity: 1, xPercent: -50, yPercent: -50, duration: 0.4, ease: "springSettle" }, at(33.85));
        tl.fromTo(S + "#c16-shake-container", { x: 0 }, { x: 8, duration: 0.04, repeat: 7, yoyo: true, ease: "sine.inOut" }, at(33.85));
        tl.set(S + "#c16-shake-container", { x: 0 }, at(34.20));

        window.__timelines["act2-checklist"] = tl;
      })();
