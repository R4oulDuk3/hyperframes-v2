import {makeScene2D, Rect, Txt, Line, Circle, Node, Gradient} from '@motion-canvas/2d';
import {
  createRef,
  createSignal,
  all,
  sequence,
  waitFor,
  easeOutBack,
  easeOutCubic,
  easeInOutCubic,
} from '@motion-canvas/core';
import {COLORS, FONTS} from '../theme';

export default makeScene2D(function* (view) {
  const bg = createRef<Rect>();
  view.add(<Rect ref={bg} size={[1080, 1920]} fill={COLORS.blue} />);

  // ============ Beat 1 — AMD +115% (count-up + green line draw-on) ============
  const beat1 = createRef<Node>();
  const panel = createRef<Rect>();
  const line = createRef<Line>();
  const dot = createRef<Circle>();
  const pct = createSignal(0);

  view.add(
    <Node ref={beat1} opacity={0}>
      {/* soft ambient glow blob behind the panel (depth / mesh feel) */}
      <Circle
        position={[-180, -560]}
        size={1100}
        fill={
          new Gradient({
            type: 'radial',
            from: [0, 0],
            to: [0, 0],
            fromRadius: 0,
            toRadius: 550,
            stops: [
              {offset: 0, color: 'rgba(0,230,118,0.28)'},
              {offset: 1, color: 'rgba(0,230,118,0)'},
            ],
          })
        }
      />
      <Rect
        ref={panel}
        position={[0, -560]}
        size={[900, 360]}
        radius={40}
        // frosted-glass-ish gradient surface
        fill={
          new Gradient({
            type: 'linear',
            from: [0, -180],
            to: [0, 180],
            stops: [
              {offset: 0, color: 'rgba(255,255,255,0.22)'},
              {offset: 1, color: 'rgba(255,255,255,0.08)'},
            ],
          })
        }
        stroke={'rgba(255,255,255,0.45)'}
        lineWidth={2}
        shadowColor={'rgba(0,0,0,0.45)'}
        shadowBlur={70}
        shadowOffset={[0, 35]}
        scale={0.9}
      >
        <Circle position={[-320, 0]} size={130} fill={'#000'}>
          <Txt text={'AMD'} fontFamily={FONTS.sans} fontWeight={800} fontSize={32} fill={COLORS.cream} />
        </Circle>
        <Txt position={[60, -45]} text={'$162.50'} fontFamily={FONTS.display} fontWeight={700} fontSize={88} fill={COLORS.cream} />
        <Txt
          position={[80, 55]}
          text={() => `↑ ${Math.round(pct())}%`}
          fontFamily={FONTS.sans}
          fontWeight={700}
          fontSize={46}
          fill={COLORS.amdGreen}
        />
      </Rect>

      <Line
        ref={line}
        stroke={COLORS.amdGreen}
        lineWidth={12}
        lineCap={'round'}
        lineJoin={'round'}
        radius={20}
        shadowColor={'rgba(0,230,118,0.7)'}
        shadowBlur={28}
        end={0}
        position={[0, 220]}
        points={[
          [-430, 280],
          [-330, 250],
          [-230, 300],
          [-130, 150],
          [-30, 215],
          [70, 60],
          [170, 120],
          [270, -60],
          [370, -20],
          [440, -180],
        ]}
      />
      <Circle ref={dot} position={[440, 40]} size={32} fill={COLORS.amdGreen} opacity={0} scale={0} />
    </Node>,
  );

  view.opacity(0);
  yield* view.opacity(1, 0.4);
  yield* all(beat1().opacity(1, 0.4), panel().scale(1, 0.6, easeOutBack));
  yield* all(pct(115, 1.2, easeOutCubic), line().end(1, 1.2, easeInOutCubic));
  yield* all(dot().opacity(1, 0.35), dot().scale(1, 0.4, easeOutBack));
  yield* waitFor(0.8);
  yield* all(beat1().opacity(0, 0.4), bg().fill(COLORS.cream, 0.4, easeInOutCubic));

  // ============ Beat 2 — 6× outperformance (dual-line comparison) ============
  const beat2 = createRef<Node>();
  const amdLine = createRef<Line>();
  const nvdaLine = createRef<Line>();
  const hero = createRef<Txt>();
  const legend = createRef<Node>();

  view.add(
    <Node ref={beat2} opacity={0}>
      <Txt ref={hero} position={[0, -640]} text={'6× OUTPERFORMANCE'} fontFamily={FONTS.display} fontStyle={'italic'} fontWeight={700} fontSize={92} fill={COLORS.ink} scale={0.85} />
      <Rect
        position={[0, 120]}
        size={[920, 900]}
        radius={44}
        fill={
          new Gradient({
            type: 'linear',
            from: [0, -450],
            to: [0, 450],
            stops: [
              {offset: 0, color: 'rgba(255,255,255,0.82)'},
              {offset: 1, color: 'rgba(245,241,236,0.6)'},
            ],
          })
        }
        stroke={'rgba(255,255,255,0.7)'}
        lineWidth={2}
        shadowColor={'rgba(14,9,5,0.22)'}
        shadowBlur={80}
        shadowOffset={[0, 40]}
      />
      <Line
        ref={nvdaLine}
        stroke={COLORS.nvda}
        lineWidth={10}
        lineCap={'round'}
        radius={16}
        end={0}
        position={[0, 120]}
        points={[
          [-400, 320],
          [-200, 270],
          [0, 230],
          [200, 180],
          [400, 140],
        ]}
      />
      <Line
        ref={amdLine}
        stroke={COLORS.red}
        lineWidth={12}
        lineCap={'round'}
        radius={16}
        end={0}
        position={[0, 120]}
        points={[
          [-400, 330],
          [-200, 230],
          [0, 60],
          [200, -150],
          [400, -340],
        ]}
      />
      <Node ref={legend} opacity={0}>
        <Txt position={[-200, 560]} text={'● AMD'} fontFamily={FONTS.sans} fontWeight={700} fontSize={34} fill={COLORS.red} />
        <Txt position={[180, 560]} text={'● NVIDIA'} fontFamily={FONTS.sans} fontWeight={700} fontSize={34} fill={COLORS.nvda} />
      </Node>
    </Node>,
  );

  yield* all(beat2().opacity(1, 0.4), hero().scale(1, 0.5, easeOutBack));
  yield* all(amdLine().end(1, 1.0, easeInOutCubic), nvdaLine().end(1, 1.0, easeInOutCubic));
  yield* legend().opacity(1, 0.4);
  yield* waitFor(0.9);
  yield* all(beat2().opacity(0, 0.4), bg().fill(COLORS.ink, 0.4, easeInOutCubic));

  // ============ Beat 3 — "Here's why." close ============
  const here = createRef<Txt>();
  const why = createRef<Txt>();
  view.add(
    <Node>
      <Txt ref={here} position={[0, -60]} text={"Here's"} fontFamily={FONTS.display} fontStyle={'italic'} fontWeight={700} fontSize={200} fill={COLORS.cream} opacity={0} scale={0.9} />
      <Txt ref={why} position={[0, 160]} text={'why.'} fontFamily={FONTS.display} fontStyle={'italic'} fontWeight={700} fontSize={200} fill={COLORS.gold} opacity={0} scale={0.9} />
    </Node>,
  );
  yield* sequence(
    0.12,
    all(here().opacity(1, 0.4), here().scale(1, 0.45, easeOutBack)),
    all(why().opacity(1, 0.4), why().scale(1, 0.45, easeOutBack)),
  );
  yield* waitFor(1.2);
});
