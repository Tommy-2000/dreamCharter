import {
  DreamGraphLink,
  DreamGraphNode,
  DreamGraphPath
} from '@/utils/types/dreamgraph-props';
import { SkPath, SkPoint, SkRect } from 'react-native-skia';

export function createDreamGraphNode(
  node: SkRect,
  nodePosition: SkPoint,
  nodeRadius: number,
  nodeColor: string
): DreamGraphNode {
  return {
    node: node,
    position: nodePosition,
    radius: nodeRadius,
    colour: nodeColor
  };
}

export function createDreamGraphPath(
  path: SkPath,
  pathStartPosition: SkPoint,
  pathEndPosition: SkPoint,
  strength: number,
  colour: string,
  shape?: 'normal' | 'dashed' | 'discreted',
  strokeWidth?: number
): DreamGraphPath {
  return {
    path: path,
    pathStartPosition: pathStartPosition,
    pathEndPosition: pathEndPosition,
    strength: strength,
    colour: colour,
    shape: shape,
    strokeWidth: strokeWidth
  };
}

export function createDreamGraphLink(
  {
    node: currentNode,
    position: currentNodePosition,
    radius: currentNodeRadius,
    colour: currentNodeColor
  }: DreamGraphNode,
  {
    node: nextNode,
    position: nextNodePosition,
    radius: nextNodeRadius,
    colour: nextNodeColor
  }: DreamGraphNode,
  {
    path: currentPath,
    pathStartPosition: currentNodePathPosition,
    pathEndPosition: nextNodePathPosition,
    strength: pathStrength,
    colour: pathColour,
    shape: pathShape,
    strokeWidth: pathStrokeWidth
  }: DreamGraphPath
): DreamGraphLink {
  const startDGNode = createDreamGraphNode(
    currentNode,
    currentNodePosition,
    currentNodeRadius,
    currentNodeColor
  );
  const endDGNode = createDreamGraphNode(
    nextNode,
    nextNodePosition,
    nextNodeRadius,
    nextNodeColor
  );
  const linkedPath = createDreamGraphPath(
    currentPath,
    currentNodePathPosition,
    nextNodePathPosition,
    pathStrength,
    pathColour,
    pathShape,
    pathStrokeWidth
  );

  return {
    startNode: startDGNode,
    endNode: endDGNode,
    path: linkedPath
  };
}
