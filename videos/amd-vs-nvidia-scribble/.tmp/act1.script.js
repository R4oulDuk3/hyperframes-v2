      (function () {
        var S = '[data-composition-id="act1-hook"] ';

        // Initialize Grid Pixelate Wipe cells programmatically
        var overlay = document.querySelector(S + "#grid-pixelate-overlay");
        if (overlay) {
          for (var gi = 0; gi < 16 * 9; gi++) {
            var cell = document.createElement("div");
            cell.className = "grid-cell";
            overlay.appendChild(cell);
          }
        }
        // Allow intentional camera drift overflow to satisfy the linter's layout inspector
        var drifts = document.querySelectorAll(S + ".drift");
        for (var dj = 0; dj < drifts.length; dj++) {
          drifts[dj].setAttribute("data-layout-allow-overflow", "true");
        }

        gsap.registerPlugin(CustomEase);
        CustomEase.create("snapIn", "0.22, 1, 0.36, 1");
        CustomEase.create("settle", "0.16, 1, 0.3, 1");
        CustomEase.create("hardIn", "0.6, 0, 0.1, 1");
        CustomEase.create("springSettle", "0.175, 0.885, 0.32, 1.15");
        CustomEase.create("softSettle", "0.25, 1, 0.5, 1");

        window.__timelines = window.__timelines || {};
        var tl = gsap.timeline({ paused: true });

        var CUTS = [
          { id: "#cut-0a", start: 0.00, dur: 2.25 },
          { id: "#cut-0b", start: 2.26, dur: 1.23 },
          { id: "#cut-1", start: 3.50, dur: 2.21 },
          { id: "#cut-2", start: 5.72, dur: 1.01 },
          { id: "#cut-3", start: 6.74, dur: 1.03 },
          { id: "#cut-4", start: 7.78, dur: 3.15 },
          { id: "#cut-5", start: 10.94, dur: 1.83 },
          { id: "#cut-6", start: 12.78, dur: 1.61 },
          { id: "#cut-7", start: 14.40, dur: 0.99 },
          { id: "#cut-8", start: 15.40, dur: 0.95 },
          { id: "#cut-9", start: 16.36, dur: 1.1 },
          { id: "#cut-10", start: 17.46, dur: 0.68 },
          { id: "#cut-10b", start: 18.14, dur: 1.03 },
          { id: "#cut-11", start: 19.17, dur: 5.03 }
        ];

        // ── Path-length setup (Act 1 SVG draw-on elements) ──
        var nvdaSpark = document.querySelector(S + "#nvda-spark");
        var nvdaChartPath = document.querySelector(S + "#nvda-chart-path");
        var amdChartPath = document.querySelector(S + "#amd-chart-path");
        var c5SaasSpark = document.querySelector(S + "#c5-saas-spark");

        var nvdaSparkLength = nvdaSpark.getTotalLength();
        var nvdaChartLength = nvdaChartPath.getTotalLength();
        var amdChartLength = amdChartPath.getTotalLength();
        var c5SaasSparkLength = c5SaasSpark.getTotalLength();

        gsap.set(S + "#nvda-spark", { strokeDasharray: nvdaSparkLength, strokeDashoffset: nvdaSparkLength });
        gsap.set(S + "#nvda-chart-path", { strokeDasharray: nvdaChartLength, strokeDashoffset: nvdaChartLength });
        gsap.set(S + "#amd-chart-path", { strokeDasharray: amdChartLength, strokeDashoffset: amdChartLength });
        gsap.set(S + "#c5-saas-spark", { strokeDasharray: c5SaasSparkLength, strokeDashoffset: c5SaasSparkLength });

        // ── Cut visibility + camera drift ──
        CUTS.forEach(function (c, i) {
          tl.set(S + c.id, { display: "block", opacity: 1 }, c.start);
          var others = CUTS.filter(function (_, j) { return j !== i; }).map(function (o) { return S + o.id; });
          tl.set(others, { display: "none", opacity: 0 }, c.start);
          var dir = (i % 2 === 0) ? 1 : -1;
          tl.fromTo(S + c.id + " .drift",
            { scale: 1.00, x: 0 },
            { scale: 1.03, x: 10 * dir, duration: c.dur, ease: "none", overwrite: "auto" },
            c.start);
        });

        // Jae talking head video entrance
        tl.fromTo(S + "#jae-overlay-wrapper", { scale: 1.05, opacity: 0 }, { scale: 1.0, opacity: 1, duration: 0.6, ease: "power2.out" }, 0.20);
        // At 2.26s, Jae zooms in instantly (slight jump-cut camera zoom)
        tl.set(S + "#jae-overlay-wrapper", { scale: 1.18 }, 2.26);

        // Grid Pixelate Wipe transition between Cut 0b and Cut 1 — cover then reveal
        tl.to(S + "#grid-pixelate-overlay .grid-cell", { scale: 1, duration: 0.25, stagger: { amount: 0.25, from: "center" }, ease: "power2.in" }, 3.00);
        tl.to(S + "#grid-pixelate-overlay .grid-cell", { scale: 0, duration: 0.25, stagger: { amount: 0.25, from: "edges" }, ease: "power2.out" }, 3.50);

        // Jae talking head video shrink down to portrait card on Cut 1
        tl.to(S + "#jae-overlay-wrapper", {
          left: 60, top: 100, width: 260, height: 330, scale: 1.0,
          borderRadius: 24, borderWidth: 3, borderColor: "#f0c14b",
          boxShadow: "0 20px 50px rgba(0, 0, 0, 0.5)", duration: 0.7, ease: "springSettle"
        }, 3.50);

        // 1 — NVDA up 18% (cream chart)
        tl.from(S + "#cut-1 .chart-card", { y: 100, scale: 0.95, opacity: 0, duration: 0.7, ease: "springSettle" }, 3.60);

        var nvdaIconC1 = document.querySelector(S + "#nvda-icon-c1");
        tl.to(S + "#nvda-spark", {
          strokeDashoffset: 0, duration: 1.0, ease: "softSettle",
          onUpdate: function () {
            var dashoffset = parseFloat(gsap.getProperty(S + "#nvda-spark", "strokeDashoffset"));
            var L = nvdaSparkLength;
            var fraction = (L - dashoffset) / L;
            if (fraction < 0) fraction = 0;
            if (fraction > 1) fraction = 1;
            var p = nvdaSpark.getPointAtLength(fraction * L);
            var scale = fraction < 0.1 ? (fraction / 0.1) : 1;
            nvdaIconC1.setAttribute("transform", "translate(" + p.x + ", " + p.y + ") scale(" + scale + ") translate(-18, -18)");
            nvdaIconC1.setAttribute("opacity", fraction > 0.02 ? 1 : 0);
          }
        }, 3.90);

        tl.fromTo(S + "#nvda-dot", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "springSettle" }, 4.70);
        tl.fromTo(S + "#nvda-dot-glow", { scale: 0, opacity: 0 }, { scale: 1, opacity: 0.6, duration: 0.5, ease: "springSettle" }, 4.75);
        tl.to(S + "#nvda-dot-glow", { scale: 1.3, opacity: 0.2, duration: 0.4, repeat: 2, yoyo: true, ease: "sine.inOut" }, 5.25);

        tl.from(S + "#cut-1 .benchmark-pill", { x: -30, opacity: 0, duration: 0.5, ease: "softSettle" }, 4.20);
        tl.from(S + "#cut-1 .card-footer", { y: 30, opacity: 0, duration: 0.5, ease: "softSettle" }, 4.40);

        // 2 — DECENT (rapid, heavy editorial stamp)
        gsap.set(S + "#cut-2 .stamp-border", { xPercent: -50, yPercent: -50 });
        tl.from(S + "#cut-2 .stamp-border", { scale: 3.5, rotate: -25, opacity: 0, xPercent: -50, yPercent: -50, duration: 0.45, ease: "springSettle" }, 5.75);
        tl.from(S + "#cut-2 .stamp-text", { letterSpacing: "0.3em", duration: 0.5, ease: "softSettle" }, 5.80);

        // 3 — NOT THE BEST (strike-through SVG line path drawing)
        tl.from(S + "#cut-3 .stamp", { scale: 0.9, opacity: 0, duration: 0.4, ease: "springSettle" }, 6.78);
        tl.to(S + "#strike-line", { strokeDashoffset: 0, duration: 0.45, ease: "softSettle" }, 7.15);

        // 4 — Lisa Su AMD CEO (dark photo, Ken Burns drift)
        tl.fromTo(S + "#cut-4 .photo", { scale: 1.15, y: 15 }, { scale: 1.0, y: 0, duration: 3.15, ease: "power1.out" }, 7.78);
        tl.from(S + "#cut-4 .name-tag", { x: -80, opacity: 0, duration: 0.6, ease: "springSettle" }, 8.04);

        // 5 — +115% AMD giant glass card
        tl.fromTo(S + "#cut-5 .c5-b1", { x: -30, y: -20 }, { x: 30, y: 20, duration: 1.83, ease: "none" }, 10.94);
        tl.fromTo(S + "#cut-5 .c5-b2", { x: 20, y: 30 }, { x: -20, y: -30, duration: 1.83, ease: "none" }, 10.94);
        tl.fromTo(S + "#cut-5 .c5-b3", { x: -10, y: -30 }, { x: 20, y: 20, duration: 1.83, ease: "none" }, 10.94);
        tl.from(S + "#cut-5 .amd-hero-card", { y: 100, scale: 0.9, opacity: 0, duration: 0.65, ease: "springSettle" }, 11.02);
        tl.fromTo(S + "#cut-5 .c5-spotlight", { left: -400 }, { left: 900, duration: 1.1, ease: "power2.inOut" }, 11.20);
        tl.from(S + "#cut-5 .price-header-row", { x: -30, opacity: 0, duration: 0.5, ease: "springSettle" }, 11.10);
        tl.from(S + "#cut-5 .saas-chart-container", { scale: 0.95, opacity: 0, duration: 0.5, ease: "springSettle" }, 11.20);
        tl.to(S + "#c5-saas-spark", { strokeDashoffset: 0, duration: 0.8, ease: "softSettle" }, 11.35);
        tl.fromTo(S + "#c5-saas-dot", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: "springSettle" }, 12.10);
        tl.fromTo(S + "#c5-saas-dot-glow", { scale: 0, opacity: 0 }, { scale: 1, opacity: 0.6, duration: 0.4, ease: "springSettle" }, 12.15);

        // 6 — 6x OUTPERFORMANCE comparative dual line chart
        tl.from(S + "#cut-6 .hero-stats", { scale: 0.8, opacity: 0, duration: 0.5, ease: "springSettle" }, 12.82);
        tl.from(S + "#cut-6 .dual-chart-card", { y: 80, opacity: 0, duration: 0.6, ease: "springSettle" }, 12.90);

        var nvdaIconC6 = document.querySelector(S + "#nvda-icon-c6");
        tl.to(S + "#nvda-chart-path", {
          strokeDashoffset: 0, duration: 0.7, ease: "softSettle",
          onUpdate: function () {
            var dashoffset = parseFloat(gsap.getProperty(S + "#nvda-chart-path", "strokeDashoffset"));
            var L = nvdaChartLength;
            var fraction = (L - dashoffset) / L;
            if (fraction < 0) fraction = 0;
            if (fraction > 1) fraction = 1;
            var p = nvdaChartPath.getPointAtLength(fraction * L);
            var scale = fraction < 0.1 ? (fraction / 0.1) : 1;
            nvdaIconC6.setAttribute("transform", "translate(" + p.x + ", " + p.y + ") scale(" + scale + ") translate(-16, -16)");
            nvdaIconC6.setAttribute("opacity", fraction > 0.02 ? 1 : 0);
          }
        }, 13.00);

        var amdIconC6 = document.querySelector(S + "#amd-icon-c6");
        tl.to(S + "#amd-chart-path", {
          strokeDashoffset: 0, duration: 0.9, ease: "softSettle",
          onUpdate: function () {
            var dashoffset = parseFloat(gsap.getProperty(S + "#amd-chart-path", "strokeDashoffset"));
            var L = amdChartLength;
            var fraction = (L - dashoffset) / L;
            if (fraction < 0) fraction = 0;
            if (fraction > 1) fraction = 1;
            var p = amdChartPath.getPointAtLength(fraction * L);
            var scale = fraction < 0.1 ? (fraction / 0.1) : 1;
            amdIconC6.setAttribute("transform", "translate(" + p.x + ", " + p.y + ") scale(" + scale + ") translate(-16, -16)");
            amdIconC6.setAttribute("opacity", fraction > 0.02 ? 1 : 0);
          }
        }, 13.05);

        tl.fromTo(S + "#amd-dot-c6", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "springSettle" }, 13.75);
        tl.fromTo(S + "#amd-dot-c6-glow", { scale: 0, opacity: 0 }, { scale: 1, opacity: 0.8, duration: 0.5, ease: "springSettle" }, 13.80);
        tl.to(S + "#break-line", { opacity: 1, duration: 0.3, ease: "springSettle" }, 13.50);
        tl.to(S + "#break-pill-c6", { opacity: 1, scale: 1, duration: 0.35, ease: "springSettle" }, 13.58);
        tl.from(S + "#cut-6 .legend-item", { y: 15, opacity: 0, duration: 0.4, stagger: 0.1, ease: "softSettle" }, 13.70);

        // 7 — Same AI boom (NYSE floor, Ken Burns drift)
        tl.fromTo(S + "#cut-7 .photo", { scale: 1.15 }, { scale: 1.0, duration: 0.99, ease: "power1.out" }, 14.40);
        tl.from(S + "#cut-7 .stamp", { scale: 1.25, opacity: 0, duration: 0.4, ease: "springSettle" }, 14.44);

        // 8 & 9 — Jae full screen talking head expansion
        tl.to(S + "#jae-overlay-wrapper", {
          left: 0, top: 0, width: 1080, height: 1920, borderRadius: 0, borderWidth: 0, boxShadow: "none",
          duration: 0.45, ease: "power2.out"
        }, 15.40);

        // 10 — "I'm Jae" authority screen
        tl.set(S + "#jae-overlay-wrapper", { autoAlpha: 0 }, 17.46);
        tl.fromTo(S + "#cut-10 .jae-portrait-border", { scale: 0.88, rotate: -2, opacity: 0 }, { scale: 1.0, rotate: 0, opacity: 1, duration: 0.6, ease: "springSettle" }, 17.46);
        tl.to(S + "#cut-10 .im-text", { opacity: 1, y: 0, duration: 0.4, ease: "snapIn" }, 17.46);
        tl.to(S + "#cut-10 .jae-text", { opacity: 1, y: 0, duration: 0.5, ease: "springSettle" }, 17.70);

        // 10b — "founder of Bloom" authority screen
        tl.fromTo(S + "#cut-10b .blob-blue", { x: -40, y: -30 }, { x: 40, y: 30, duration: 1.03, ease: "none" }, 18.14);
        tl.fromTo(S + "#cut-10b .blob-gold", { x: 30, y: 40 }, { x: -30, y: -40, duration: 1.03, ease: "none" }, 18.14);
        tl.to(S + "#cut-10b .founder-eyebrow", { opacity: 1, y: 0, duration: 0.45, ease: "snapIn" }, 18.14);
        tl.to(S + "#cut-10b .bloom-glass-card", { opacity: 1, scale: 1.0, y: 0, duration: 0.6, ease: "springSettle" }, 18.568);
        tl.fromTo(S + "#cut-10b .bloom-logo-svg", { filter: "drop-shadow(0 0px 0px rgba(22, 88, 255, 0))" }, { filter: "drop-shadow(0 15px 35px rgba(22, 88, 255, 0.18))", duration: 0.6, ease: "softSettle" }, 18.70);

        // 11 — iPhone: stage 1 (counter) -> stage 2 (AI chat)
        tl.fromTo(S + "#cut-11 .blob-blue", { x: -30, y: -20 }, { x: 30, y: 20, duration: 5.02, ease: "none" }, 19.17);
        tl.fromTo(S + "#cut-11 .blob-gold", { x: 20, y: 30 }, { x: -20, y: -30, duration: 5.02, ease: "none" }, 19.17);
        tl.fromTo(S + "#c11-phone", { y: 220, opacity: 0, scale: 0.94 }, { y: 0, opacity: 1, scale: 1.0, duration: 0.80, ease: "springSettle" }, 19.20);

        var c11Obj = { val: 0 };
        var c11El = document.querySelector(S + "#c11ScreenCount");
        tl.to(c11Obj, {
          val: 1000000, duration: 1.1, ease: "power2.out",
          onUpdate: function () {
            if (c11El) c11El.textContent = Math.floor(c11Obj.val).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
          }
        }, 20.074);

        tl.to(S + "#c11-stage1", { y: -80, autoAlpha: 0, duration: 0.38, ease: "power2.in" }, 21.1);
        tl.to(S + "#c11-stage2", { autoAlpha: 1, duration: 0.30, ease: "power1.out" }, 21.32);
        tl.to(S + "#c11MsgUser", { autoAlpha: 1, y: 0, duration: 0.38, ease: "springSettle" }, 21.50);
        tl.to(S + "#c11MsgAi1", { autoAlpha: 1, y: 0, duration: 0.42, ease: "springSettle" }, 21.90);
        tl.to(S + "#c11MsgAi2", { autoAlpha: 1, y: 0, duration: 0.45, ease: "springSettle" }, 22.40);
        tl.to(S + "#c11-amd-path", { strokeDashoffset: 0, duration: 0.5, ease: "power2.out" }, 22.45);
        tl.to(S + "#c11-nvda-path", { strokeDashoffset: 0, duration: 0.5, ease: "power2.out" }, 22.45);
        tl.to(S + "#c11-amd-wheel-fill", { strokeDashoffset: 50, duration: 0.4, ease: "power2.out" }, 23.10);
        tl.to(S + "#c11-nvda-wheel-fill", { strokeDashoffset: 50, duration: 0.4, ease: "power2.out" }, 23.10);
        tl.to(S + "#c11-amd-fill", { opacity: 1, duration: 0.3, ease: "power1.out" }, 23.15);
        tl.to(S + "#c11-nvda-fill", { opacity: 1, duration: 0.3, ease: "power1.out" }, 23.15);
        tl.to([S + "#c11-amd-dot", S + "#c11-amd-glow", S + "#c11-nvda-dot", S + "#c11-nvda-glow"], { opacity: 1, duration: 0.2, ease: "power1.out" }, 23.15);
        tl.fromTo(S + "#c11FreePill", { scale: 0.5, autoAlpha: 0, rotate: 8 }, { scale: 1.0, autoAlpha: 1, rotate: -3, duration: 0.50, ease: "springSettle" }, 23.25);

        window.__timelines["act1-hook"] = tl;
      })();
