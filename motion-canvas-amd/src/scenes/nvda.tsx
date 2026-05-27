import {makeScene2D, Rect, Txt, Line, Circle, Gradient} from '@motion-canvas/2d';
import {
  createRef,
  all,
  waitFor,
  easeOutBack,
  easeInOutCubic,
} from '@motion-canvas/core';
import {COLORS, FONTS} from '../theme';

export default makeScene2D(function* (view) {
  // soft radial paper background (not a flat fill)
  view.add(
    <Rect
      size={[1080, 1920]}
      fill={
        new Gradient({
          type: 'radial',
          from: [0, -260],
          to: [0, -260],
          fromRadius: 0,
          toRadius: 1250,
          stops: [
            {offset: 0, color: '#fbf8f2'},
            {offset: 1, color: '#e9e1d3'},
          ],
        })
      }
    />,
  );

  const card = createRef<Rect>();
  const line = createRef<Line>();
  const dot = createRef<Circle>();
  const footer = createRef<Rect>();

  view.add(
    <Rect
      ref={card}
      size={[940, 1180]}
      radius={48}
      // subtle top-lit gradient surface instead of a solid fill
      fill={
        new Gradient({
          type: 'linear',
          from: [0, -590],
          to: [0, 590],
          stops: [
            {offset: 0, color: 'rgba(255,255,255,0.98)'},
            {offset: 1, color: 'rgba(243,238,230,0.92)'},
          ],
        })
      }
      stroke={'rgba(255,255,255,0.7)'}
      lineWidth={2}
      // soft floating drop shadow — the biggest "premium" tell
      shadowColor={'rgba(14,9,5,0.28)'}
      shadowBlur={90}
      shadowOffset={[0, 45]}
      opacity={0}
      scale={0.95}
    >
      {/* thin top sheen / inner highlight */}
      <Rect
        position={[0, -588]}
        size={[936, 4]}
        radius={2}
        fill={'rgba(255,255,255,0.9)'}
        opacity={0.6}
      />
      {/* header */}
      <Txt
        text={'NVDA'}
        position={[-300, -470]}
        fontFamily={FONTS.display}
        fontStyle={'italic'}
        fontWeight={700}
        fontSize={92}
        fill={COLORS.ink}
      />
      <Txt
        text={'+18.4%'}
        position={[280, -470]}
        fontFamily={FONTS.display}
        fontStyle={'italic'}
        fontWeight={700}
        fontSize={88}
        fill={COLORS.nvda}
      />
      <Txt
        text={'YTD PERFORMANCE · 2026'}
        position={[-230, -390]}
        fontFamily={FONTS.sans}
        fontWeight={700}
        fontSize={26}
        letterSpacing={3}
        fill={COLORS.muted}
      />

      {/* chart line (draws on via end signal) */}
      <Line
        ref={line}
        stroke={COLORS.nvda}
        lineWidth={12}
        lineCap={'round'}
        lineJoin={'round'}
        radius={20}
        shadowColor={'rgba(118,185,0,0.65)'}
        shadowBlur={26}
        end={0}
        points={[
          [-380, 130],
          [-300, 95],
          [-220, 115],
          [-140, 45],
          [-60, 70],
          [20, 5],
          [100, 30],
          [180, -45],
          [260, -20],
          [360, -95],
        ]}
      />
      <Circle ref={dot} position={[360, -95]} size={34} fill={COLORS.nvda} opacity={0} scale={0} />

      {/* footer */}
      <Rect ref={footer} position={[0, 470]} size={[800, 4]} fill={'rgba(14,9,5,0.1)'} opacity={0} />
      <Txt
        text={'STATUS'}
        position={[-300, 520]}
        fontFamily={FONTS.sans}
        fontWeight={700}
        fontSize={28}
        letterSpacing={5}
        fill={COLORS.muted}
        opacity={0}
      />
      <Rect position={[270, 520]} size={[260, 76]} radius={38} fill={'rgba(118,185,0,0.14)'} stroke={'rgba(118,185,0,0.3)'} lineWidth={2}>
        <Txt text={'DECENT'} fontFamily={FONTS.sans} fontWeight={700} fontSize={30} letterSpacing={4} fill={COLORS.green} />
      </Rect>
    </Rect>,
  );

  view.opacity(0);
  yield* view.opacity(1, 0.4);
  yield* all(card().opacity(1, 0.6), card().scale(1, 0.7, easeOutBack));
  yield* line().end(1, 1.0, easeInOutCubic);
  yield* all(dot().opacity(1, 0.35), dot().scale(1, 0.4, easeOutBack));
  yield* all(footer().opacity(1, 0.4));
  yield* waitFor(1.0);
  yield* view.opacity(0, 0.4);
});
