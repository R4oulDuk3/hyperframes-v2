import {makeScene2D, Rect, Txt, Layout} from '@motion-canvas/2d';
import {
  createRef,
  createRefArray,
  all,
  sequence,
  waitFor,
  easeOutBack,
  easeInOutCubic,
} from '@motion-canvas/core';
import {COLORS, FONTS} from '../theme';

type Word = {t: string; e?: boolean};

function buildRow(words: Word[], refs: ReturnType<typeof createRefArray<Txt>>) {
  return (
    <Layout
      layout
      direction={'row'}
      wrap={'wrap'}
      gap={18}
      justifyContent={'center'}
      alignItems={'center'}
      width={980}
    >
      {words.map(w => (
        <Txt
          ref={refs}
          text={w.t}
          fontFamily={w.e ? FONTS.serif : FONTS.sans}
          fontStyle={w.e ? 'italic' : 'normal'}
          fontWeight={w.e ? 800 : 500}
          fontSize={w.e ? 98 : 56}
          fill={w.e ? COLORS.gold : COLORS.cream}
          opacity={0}
          scale={0.9}
        />
      ))}
    </Layout>
  );
}

export default makeScene2D(function* (view) {
  const bg = createRef<Rect>();
  view.add(<Rect ref={bg} size={[1080, 1920]} fill={COLORS.blue} />);

  // ---- Line 1 (cut 0a): "Everyone and their mom is buying NVIDIA." ----
  const l1 = createRefArray<Txt>();
  const block1 = createRef<Layout>();
  view.add(
    <Layout ref={block1} layout direction={'column'} gap={20} alignItems={'center'}>
      {buildRow(
        [{t: 'Everyone'}, {t: 'and'}, {t: 'their'}, {t: 'mom'}],
        l1,
      )}
      {buildRow([{t: 'is'}, {t: 'buying'}, {t: 'NVIDIA.', e: true}], l1)}
    </Layout>,
  );

  view.opacity(0);
  yield* view.opacity(1, 0.4);
  yield* sequence(
    0.13,
    ...l1.map(r => all(r.opacity(1, 0.2), r.scale(1, 0.26, easeOutBack))),
  );
  yield* waitFor(0.7);
  yield* block1().opacity(0, 0.35);

  // ---- Line 2 (cut 0b): "But it was the wrong trade." (bg flips dark) ----
  yield* bg().fill(COLORS.ink, 0.4, easeInOutCubic);

  const l2 = createRefArray<Txt>();
  const block2 = createRef<Layout>();
  view.add(
    <Layout ref={block2} layout direction={'column'} gap={20} alignItems={'center'}>
      {buildRow([{t: 'But'}, {t: 'it'}, {t: 'was'}, {t: 'the'}], l2)}
      {buildRow([{t: 'wrong'}, {t: 'trade.', e: true}], l2)}
    </Layout>,
  );

  yield* sequence(
    0.12,
    ...l2.map(r => all(r.opacity(1, 0.2), r.scale(1, 0.26, easeOutBack))),
  );
  yield* waitFor(0.9);
  yield* view.opacity(0, 0.4);
});
