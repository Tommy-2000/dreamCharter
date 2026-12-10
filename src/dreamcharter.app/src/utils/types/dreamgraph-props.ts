import { SkColor, SkPath, SkPoint, SkRect, SkSize } from 'react-native-skia';

export interface DreamGraphNode {
  node: SkRect;
  position: SkPoint;
  radius: number;
  colour: string;
}

export interface DreamGraphPath {
  path: SkPath;
  pathStartPosition: SkPoint;
  pathEndPosition: SkPoint;
  strength: number;
  colour: string;
  shape?: 'normal' | 'dashed' | 'discreted';
  strokeWidth?: number;
}

// A link must consist of two nodes to render as a Link, otherwise render separate nodes with the correct type
export interface DreamGraphLink {
  startNode: DreamGraphNode;
  endNode: DreamGraphNode;
  path?: DreamGraphPath;
}

export type DreamGraphLinks = DreamGraphLink[];

// The positions are typechecked accordingly
export interface DreamGraphNodePositions {
  startNodePositionX: number;
  startNodePositionY: number;
  endNodePositionX: number;
  endNodePositionY: number;
}

export interface DreamGraphState {
  links: DreamGraphLinks;
  backgroundColor: SkColor;
  size: SkSize;
  hasNode: boolean;
  hasLinks: boolean;
}

export interface DreamGraphCommands {
  addLink: (
    startNode: DreamGraphNode,
    endNode: DreamGraphNode,
    path: DreamGraphPath
  ) => void;
  setStartNodeInAllLinks: (currentNode: DreamGraphNode) => void;
  setEndNodeInAllLinks: (nextNode: DreamGraphNode) => void;
  setPathInAllLinks: (path: DreamGraphPath) => void;
  checkIfLinksExist: () => boolean;
  setBackgroundColor: (backgroundColor: SkColor) => void;
  deleteSelectedLinks: () => void;
  deleteAllLinks: () => void;
}

export interface DreamGraphContextProps {
  state: DreamGraphState;
  commands: DreamGraphCommands;
  addListener: (
    graphListener: (dreamGraphState: DreamGraphState) => void
  ) => () => void;
}

export type DreamGraphMenu =
  | 'addLink'
  | 'removeLink'
  | 'editLink'
  | 'backgroundColour';

export interface DreamGraphMenuState {
  graphMenu: DreamGraphMenu | undefined;
}

export interface DreamGraphMenuContextProps {
  state: DreamGraphMenuState;
  addListener: (
    graphMenuListener: (dreamGraphMenuState: DreamGraphMenuState) => void
  ) => void;
}
