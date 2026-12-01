import { SkColor, SkPath, SkPoint, SkRect, SkSize } from 'react-native-skia';

export type DreamGraphNode = {
  node: SkRect;
  position: SkPoint;
  radius: number;
  colour: string;
};

export type DreamGraphPath = {
  path: SkPath;
  pathStartPosition: SkPoint;
  pathEndPosition: SkPoint;
  strength: number;
  colour: string;
  shape?: 'normal' | 'dashed' | 'discreted';
  strokeWidth?: number;
};

// A Link is allowed have one node without a second node and a path connecting them
export type DreamGraphLink = {
  startNode: DreamGraphNode;
  endNode?: DreamGraphNode;
  path?: DreamGraphPath;
};

export type DreamGraphLinks = DreamGraphLink[];

export type DreamGraphState = {
  links: DreamGraphLinks;
  backgroundColor: SkColor;
  size: SkSize;
  hasNode: boolean;
  hasLinks: boolean;
};

export type DreamGraphCommands = {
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
};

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

export type DreamGraphMenuState = {
  graphMenu: DreamGraphMenu | undefined;
};

export interface DreamGraphMenuContextProps {
  state: DreamGraphMenuState;
  addListener: (
    graphMenuListener: (dreamGraphMenuState: DreamGraphMenuState) => void
  ) => void;
}
