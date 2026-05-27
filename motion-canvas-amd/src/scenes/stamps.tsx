import {makeScene2D, Rect, Txt, Line, Layout, Gradient} from '@motion-canvas/2d';
import {
  createRef,
  all,
  waitFor,
  easeOutBack,
  easeInOutCubic,
  easeOutCubic,
} from '@motion-canvas/core';
import {COLORS, FONTS} from '../theme';

export default makeScene2D(function* (view) {
  const bg = createRef<Rect>();
  // bg is tweened dark -> cream later, so keep it a plain (interpolatable) color.
  view.add(<Rect ref={bg} size={[1080, 1920]} fill={COLORS.ink} />);
  // a separate radial vignette glow adds depth without blocking the bg tween
  view.add(
    <Rect
      size={[1080, 1920]}
      fill={
        new Gradient({
          type: 'radial',
          from: [0, 0],
          to: [0, 0],
          fromRadius: 200,
          toRadius: 1150,
          stops: [
            {offset: 0, color: 'rgba(0,0,0,0)'},
            {offset: 1, color: 'rgba(0,0,0,0.55)'},
          ],
        })
      }
    />,
  );

  // ---- "Decent." editorial slam (cut 2) ----
  const stampBox = createRef<Rect>();
  view.add(
    <Rect
      ref={stampBox}
      layout
      direction={'column'}
      alignItems={'center'}
      gap={24}
      padding={[60, 100]}
      radius={28}
      stroke={COLORS.cream}
      lineWidth={14}
      rotation={-4}
      opacity={0}
      scale={3.4}
    >
      <Txt text={'Decent.'} fontFamily={FONTS.display} fontStyle={'italic'} fontWeight={700} fontSize={180} fill={COLORS.cream} />
      <Txt text={'WALL STREET BASELINE'} fontFamily={FONTS.sans} fontWeight={700} fontSize={30} letterSpacing={8} fill={'rgba(245,241,236,0.65)'} />
    </Rect>,
  );

  view.opacity(0);
  yield* view.opacity(1, 0.3);
  yield* all(
    stampBox().opacity(1, 0.4),
    stampBox().scale(1, 0.45, easeOutBack),
    stampBox().rotation(-4, 0.45, easeOutBack),
  );
  yield* waitFor(0.7);
  yield* all(stampBox().opacity(0, 0.3), bg().fill(COLORS.cream, 0.4, easeInOutCubic));

  // ---- "Not the best." with red strike-through (cut 3) ----
  const notText = createRef<Txt>();
  const bestText = createRef<Txt>();
  const strike = createRef<Line>();
  view.add(
    <Layout layout direction={'column'} alignItems={'center'} gap={6}>
      <Txt ref={notText} text={'Not'} fontFamily={FONTS.display} fontStyle={'italic'} fontWeight={700} fontSize={200} fill={COLORS.ink} opacity={0} scale={0.9} />
      <Layout>
        <Txt ref={bestText} text={'the best.'} fontFamily={FONTS.display} fontStyle={'italic'} fontWeight={700} fontSize={200} fill={COLORS.red} opacity={0} scale={0.9} />
      </Layout>
    </Layout>,
  );
  // strike line sits over the second word (absolute, on top)
  view.add(
    <Line
      ref={strike}
      stroke={COLORS.red}
      lineWidth={18}
      lineCap={'round'}
      end={0}
      position={[0, 120]}
      points={[
        [-360, 20],
        [0, -10],
        [360, 15],
      ]}
      radius={40}
    />,
  );

  yield* all(
    notText().opacity(1, 0.35),
    notText().scale(1, 0.4, easeOutBack),
    bestText().opacity(1, 0.4, easeOutCubic),
    bestText().scale(1, 0.45, easeOutBack),
  );
  yield* strike().end(1, 0.45, easeInOutCubic);
  yield* waitFor(0.9);
  yield* view.opacity(0, 0.4);
});
