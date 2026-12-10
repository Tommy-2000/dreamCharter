import { useDreamGraphContext } from '@/hooks/skia/use-dreamgraph-context';
import { useDreamGraphProvider } from '@/hooks/skia/use-dreamgraph-provider';
import {
  DreamGraphLink,
  DreamGraphLinks
} from '@/utils/types/dreamgraph-props';
import { useEffect, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';
import {
  useCompetingGestures,
  usePanGesture,
  useTapGesture
} from 'react-native-gesture-handler';
import { useSharedValue, withSpring } from 'react-native-reanimated';
import {
  Circle,
  Fill,
  Group,
  Path,
  SkColor,
  Skia,
  SkPoint,
  SkSize,
  useCanvasRef
} from 'react-native-skia';
import { SkiaGestureCanvas } from './skia-gesture-canvas';

export default function SkiaDreamGraph() {
  // Ensure the colours are consistent with the theming in colourScheme
  const colorScheme = useColorScheme();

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

  // Reset or initialise the state of the DreamGraph with the values that already exist in its state
  // This is called first when the DreamGraph is rendered on the DreamGraph screen.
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

  const logNodePositions = (links: DreamGraphLinks) => {
    links.map(link => {
      console.log(`Start Node X: ${link.startNode.position.x}`);
      console.log(`Start Node Y: ${link.startNode.position.y}`);
      console.log(`End Node X: ${link.endNode.position.x}`);
      console.log(`End Node X: ${link.endNode.position.y}`);
    });
  };

  logNodePositions(links);

  // Map through the links and retrieve the positions of the starting node and end node
  const useNodeDrag = (links: DreamGraphLinks) => {
    const startNodeX = useSharedValue(0);
    const startNodeY = useSharedValue(0);
    const endNodeX = useSharedValue(0);
    const endNodeY = useSharedValue(0);

    const NodePositionContext = useSharedValue<SkPoint>({ x: 0, y: 0 });

    // Translate the node position values obtained from each mapped array into reanimated values for gesture control
    const mappedStartNodeX = links.map((link: DreamGraphLink) => {
      return link.startNode.position.x;
    });

    for (let x of mappedStartNodeX) {
      startNodeX.set(x);
    }

    const mappedStartNodeY = links.map((link: DreamGraphLink) => {
      return link.startNode.position.y;
    });

    for (let y of mappedStartNodeY) {
      startNodeY.set(y);
    }

    const mappedEndNodeX = links.map((link: DreamGraphLink) => {
      return link.endNode.position.x;
    });

    for (let x of mappedEndNodeX) {
      endNodeX.set(x);
    }

    const mappedEndNodeY = links.map((link: DreamGraphLink) => {
      return link.endNode.position.y;
    });

    for (let y of mappedEndNodeY) {
      endNodeY.set(y);
    }

    // Gestures for interacting with links in the DreamGraph
    const panGestureStartNode = usePanGesture({
      onActivate: gesture => {
        NodePositionContext.set({
          x: startNodeX.get(),
          y: startNodeY.get()
        });
        console.log('Moving Start Node');
      },
      onUpdate: gesture => {
        startNodeX.set(NodePositionContext.get().x + gesture.translationX);
        startNodeY.set(NodePositionContext.get().y + gesture.translationY);
      },
      onDeactivate: gesture => {
        startNodeX.set(
          withSpring(NodePositionContext.get().x, {
            velocity: gesture.velocityX,
            ...{
              mass: 0.4,
              damping: 15, // Added damping for more metallic "bounce" feel
              stiffness: 120 // Added stiffness for metallic rigidity
            }
          })
        );
        startNodeY.set(
          withSpring(NodePositionContext.get().y, {
            velocity: gesture.velocityY,
            ...{
              mass: 0.4,
              damping: 15, // Added damping for more metallic "bounce" feel
              stiffness: 120 // Added stiffness for metallic rigidity
            }
          })
        );
      },
      averageTouches: true, // This only works with Android when getting the average position
      minDistance: 1
    });

    const tapGesture = useTapGesture({
      onActivate: gesture => {
        setCanvasBackgroundColour('red');
      }
    });

    // Combine a pan and tap gesture into a composedGesture to pass to the SkiaGestureCanvas
    const composedGesture = useCompetingGestures(
      panGestureStartNode,
      tapGesture
    );

    return {
      composedGesture
    };
  };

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

        console.log(`Link ${index} is rendering`);
        if (s && e && p)
          // If a starting node, ending node and a path are found in state, it's a link in the DreamGraph...
          // ...and is rendered below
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

  const { composedGesture } = useNodeDrag(links);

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
