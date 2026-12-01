import { useDreamGraphContext } from '@/hooks/skia/use-dreamgraph-context';
import { useDreamGraphProvider } from '@/hooks/skia/use-dreamgraph-provider';
import { DreamGraphLinks } from '@/utils/types/dreamgraph-props';
import { useEffect, useMemo, useState } from 'react';
import {
  useCompetingGestures,
  usePanGesture,
  useTapGesture
} from 'react-native-gesture-handler';
import {
  Circle,
  Fill,
  Group,
  Path,
  SkColor,
  Skia,
  SkSize,
  useCanvasRef
} from 'react-native-skia';
import { SkiaGestureCanvas } from './skia-gesture-canvas';

export default function SkiaDreamGraph() {
  // Get the RefObject containing the ref to the Skia Canvas
  // This preserves the state of the Skia canvas when navigating across different tabs
  const canvasRef = useCanvasRef();

  // Set the state for the DreamChart Skia component including context, links, backgroundColor and size
  const dreamGraphContext = useDreamGraphContext();
  const [links, setLinksInState] = useState<DreamGraphLinks>(
    dreamGraphContext.state.links
  );
  const [backgroundColor, setBackgroundColorInState] = useState<SkColor>(
    dreamGraphContext.state.backgroundColor
  );
  const [size, setSizeInState] = useState<SkSize>(dreamGraphContext.state.size);

  function setCanvasBackgroundColour(bkColour: string) {
    dreamGraphContext.commands.setBackgroundColor(Skia.Color(bkColour));
    console.log('Background Colour Changed');
  }

  // Reset or initialise the state of the DreamChart with the values that already exist in its state
  // This is called first before any other calls to Skia components
  // Think about the link between this and the canvasRef
  useEffect(() => {
    const initState = dreamGraphContext.addListener(state => {
      setLinksInState(state.links);
      setBackgroundColorInState(state.backgroundColor);
      setSizeInState(state.size);
    });
    return () => {
      initState;
    };
  }, [dreamGraphContext, canvasRef]);

  const panGesture = usePanGesture({
    onActivate: gesture => {},
    onUpdate: gesture => {
      links.map(link => {
        link.startNode;
      });
    },
    onFinalize: gesture => {},
    averageTouches: true, // This only works with Android when getting the average position
    minDistance: 1
  });

  const tapGesture = useTapGesture({
    onActivate: gesture => {
      setCanvasBackgroundColour('black');
    }
  });

  const composedGesture = useCompetingGestures(panGesture, tapGesture);

  const renderDreamGraphLinks = useMemo(
    () =>
      links.map((dreamGraphLink, index) => {
        const s = dreamGraphLink.startNode;
        const e = dreamGraphLink.endNode;
        const p = dreamGraphLink.path;
        const renderedPath = Skia.PathBuilder.Make()
          .moveTo(s.position.x, s.position.y)
          .addPath(Skia.Path.Make())
          .lineTo(e!.position.x, e!.position.y)
          .close()
          .build();
        console.log('Links Rendering');
        if (s && e && p)
          return (
            <Group key={index}>
              <Circle
                key={index}
                cx={s.position.x}
                cy={s.position.y}
                r={s.radius}
                color={s.colour}
              />
              <Circle
                key={index + 1}
                cx={e.position.x}
                cy={e.position.y}
                r={e.radius}
                color={e.colour}
              />
              <Path
                key={index + 2}
                path={renderedPath}
                color={p.colour}
                style="stroke"
                strokeCap="round"
                strokeWidth={p.strokeWidth}
              />
            </Group>
          );
      }),
    [links]
  );

  const DreamGraphProvider = useDreamGraphProvider();

  return (
    <DreamGraphProvider>
      <SkiaGestureCanvas
        ref={canvasRef}
        gesture={composedGesture}
        style={{ height: 600, width: 1150 }}>
        <Fill color={backgroundColor} />
        {renderDreamGraphLinks}
      </SkiaGestureCanvas>
    </DreamGraphProvider>
  );
}
