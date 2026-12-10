import { createDreamGraphLink } from '@/components/skia/create-dreamgraph-objects';
import {
  DreamGraphContextProps,
  DreamGraphLink,
  DreamGraphNode,
  DreamGraphPath,
  DreamGraphState
} from '@/utils/types/dreamgraph-props';
import React, { PropsWithChildren, useMemo } from 'react';
import { size, SkColor, Skia } from 'react-native-skia';

// Think of a way to use a SkMatrix as an adjecency matrix and translate it into a Skia graph
// What algorithm works best for finding the closest distance?
// Matrix first, then render the graph
// Is every node in the graph connected? Or can you allow nodes that are not connected?

const createDreamGraphProvider = (): DreamGraphContextProps => {
  const initDreamGraphLinks = [
    createDreamGraphLink(
      {
        node: Skia.XYWHRect(500, 300, 1, 1),
        position: Skia.Point(500, 300),
        radius: 20,
        colour: 'blue'
      },
      {
        node: Skia.XYWHRect(100, 100, 1, 1),
        position: Skia.Point(100, 100),
        radius: 20,
        colour: 'red'
      },
      {
        path: Skia.Path.Make(),
        pathStartPosition: Skia.Point(300, 300),
        pathEndPosition: Skia.Point(400, 400),
        strength: 100,
        colour: 'yellow'
      }
    ),
    createDreamGraphLink(
      {
        node: Skia.XYWHRect(300, 300, 1, 1),
        position: Skia.Point(300, 300),
        radius: 20,
        colour: 'grey'
      },
      {
        node: Skia.XYWHRect(500, 500, 1, 1),
        position: Skia.Point(500, 500),
        radius: 20,
        colour: 'green'
      },
      {
        path: Skia.Path.Make(),
        pathStartPosition: Skia.Point(300, 300),
        pathEndPosition: Skia.Point(400, 400),
        strength: 100,
        colour: 'yellow'
      }
    )
  ];

  // This is the initial state of the DreamGraph that is called by the useEffect hook
  // This would need to remember the placement of links based on the user's previous interactions
  const dreamGraphState: DreamGraphState = {
    links: initDreamGraphLinks,
    hasNode: true,
    hasLinks: false,
    backgroundColor: Skia.Color('#000000'),
    size: size(24, 24)
  };

  const dreamGraphListeners = [] as ((
    dreamGraphState: DreamGraphState
  ) => void)[];
  const notifyDreamGraphListeners = (dreamChartState: DreamGraphState) =>
    dreamGraphListeners.forEach(l => l(dreamChartState));

  const dreamGraphCommands = {
    addLink: (
      startNode: DreamGraphNode,
      endNode: DreamGraphNode,
      path: DreamGraphPath
    ) => {
      dreamGraphState.links.forEach((stateLink: DreamGraphLink) => {
        // If the link doesn't exist with the same nodes and path in state then add it to the state
        if (
          stateLink.startNode != startNode &&
          stateLink.endNode != endNode &&
          stateLink.path != path
        ) {
          dreamGraphState.links.push({
            startNode: startNode,
            endNode: endNode,
            path
          });
        }
      });
      notifyDreamGraphListeners(dreamGraphState);
    },
    setStartNodeInAllLinks: (startNode: DreamGraphNode) => {
      dreamGraphState.links.map(link => {
        if (startNode !== link.startNode) {
          link.startNode = startNode;
        }
      });
      notifyDreamGraphListeners(dreamGraphState);
    },
    setEndNodeInAllLinks: (endNode: DreamGraphNode) => {
      dreamGraphState.links.map(link => {
        if (endNode !== link.endNode) {
          link.endNode = endNode;
        }
      });
      notifyDreamGraphListeners(dreamGraphState);
    },
    setPathInAllLinks: (path: DreamGraphPath) => {
      dreamGraphState.links.map(link => {
        if (path !== link.path) {
          link.path = path;
        }
      });
      notifyDreamGraphListeners(dreamGraphState);
    },
    findNodesInLinks: (inputNode: DreamGraphNode) => {
      dreamGraphState.links.map(link => {
        if (
          link.startNode.position.x === inputNode.position.x &&
          link.startNode.position.y === inputNode.position.y
        ) {
          return link.startNode;
        } else if (
          link.endNode &&
          link.endNode.position.x === inputNode.position.x &&
          link.endNode.position.y
        ) {
          return link.endNode;
        }
      });
    },
    checkIfLinksExist: (): boolean => {
      if (dreamGraphState.links.length <= 1) {
        dreamGraphState.hasNode = true;
        dreamGraphState.hasLinks = false;
        notifyDreamGraphListeners(dreamGraphState);
        return dreamGraphState.hasLinks;
      } else {
        dreamGraphState.hasNode = true;
        dreamGraphState.hasLinks = true;
        notifyDreamGraphListeners(dreamGraphState);
        return dreamGraphState.hasLinks;
      }
    },
    setBackgroundColor: (backgroundColor: SkColor) => {
      dreamGraphState.backgroundColor = backgroundColor;
      notifyDreamGraphListeners(dreamGraphState);
    },
    deleteSelectedLinks: () => {
      dreamGraphState.links.filter(l => !dreamGraphState.links.includes(l));
      dreamGraphState.links = [];
      notifyDreamGraphListeners(dreamGraphState);
    },
    deleteAllLinks: () => {
      dreamGraphState.links = [];
      notifyDreamGraphListeners(dreamGraphState);
    }
  };
  return {
    state: dreamGraphState,
    commands: dreamGraphCommands,
    addListener: (cds: (dreamGraphState: DreamGraphState) => void) => {
      dreamGraphListeners.push(cds);
      return () =>
        dreamGraphListeners.splice(dreamGraphListeners.indexOf(cds), 1);
    }
  };
};

export const DreamGraphContext = React.createContext<DreamGraphContextProps>(
  createDreamGraphProvider()
);

export const useDreamGraphProvider = () => {
  // Memoize the object from createDreamGraphProvider as a part of the provider
  const providerValue = useMemo(() => createDreamGraphProvider(), []);
  const dreamGraphProviderComponent = ({ children }: PropsWithChildren) => (
    <DreamGraphContext.Provider value={providerValue}>
      {children}
    </DreamGraphContext.Provider>
  );
  return dreamGraphProviderComponent;
};
