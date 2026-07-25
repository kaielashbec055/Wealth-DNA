import React, { useMemo, useCallback } from 'react';
import ReactFlow, {
  Background,
  Controls,
  BackgroundVariant,
  useNodesState,
  useEdgesState,
  MarkerType
} from 'reactflow';
import type { Edge, Node } from 'reactflow';
import 'reactflow/dist/style.css';
import { CustomNode } from './CustomNode';
import type { FinancialGoalNode } from '../types';
import { Sparkles, Dna } from 'lucide-react';

interface FinancialNodeGraphProps {
  goalNodes: FinancialGoalNode[];
  onSelectNode: (node: FinancialGoalNode) => void;
}

const nodeTypes = {
  customGoalNode: CustomNode,
};

export const FinancialNodeGraph: React.FC<FinancialNodeGraphProps> = ({
  goalNodes,
  onSelectNode
}) => {
  // Generate initial React Flow nodes in a radial balance around YOU
  const initialNodes: Node[] = useMemo(() => {
    const centerNode: Node = {
      id: 'center_you',
      type: 'customGoalNode',
      position: { x: 450, y: 320 },
      data: { isCenter: true },
    };

    const radiusX = 380;
    const radiusY = 260;
    const totalNodes = goalNodes.length;

    const subNodes: Node[] = goalNodes.map((goal, idx) => {
      const angle = (idx / totalNodes) * 2 * Math.PI - Math.PI / 2;
      const x = 450 + radiusX * Math.cos(angle);
      const y = 320 + radiusY * Math.sin(angle);

      return {
        id: goal.id,
        type: 'customGoalNode',
        position: { x, y },
        data: {
          isCenter: false,
          ...goal
        },
      };
    });

    return [centerNode, ...subNodes];
  }, [goalNodes]);

  // Generate animated edge connections from center node to all financial goals
  const initialEdges: Edge[] = useMemo(() => {
    return goalNodes.map((goal) => ({
      id: `edge-center-${goal.id}`,
      source: 'center_you',
      target: goal.id,
      animated: true,
      style: {
        stroke: goal.color,
        strokeWidth: 2,
        opacity: 0.85
      },
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color: goal.color,
        width: 16,
        height: 16
      }
    }));
  }, [goalNodes]);

  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, , onEdgesChange] = useEdgesState(initialEdges);

  const handleNodeClick = useCallback(
    (_: React.MouseEvent, node: Node) => {
      if (node.data.isCenter) return;
      const matched = goalNodes.find((g) => g.id === node.id);
      if (matched) {
        onSelectNode(matched);
      }
    },
    [goalNodes, onSelectNode]
  );

  return (
    <div className="relative w-full h-[650px] rounded-3xl glass-panel border border-zinc-800/80 overflow-hidden mb-8 bg-[#09090B]/90 shadow-2xl">
      
      {/* Header overlay inside Graph Canvas */}
      <div className="absolute top-5 left-6 z-10 flex items-center space-x-3 pointer-events-none">
        <div className="p-2.5 rounded-xl bg-purple-500/20 border border-purple-500/30 text-purple-400">
          <Dna className="w-5 h-5 animate-spin" style={{ animationDuration: '10s' }} />
        </div>
        <div>
          <h3 className="text-base font-bold text-white flex items-center space-x-2">
            <span>Interactive Financial Node Ecosystem</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40">
              Live Flow
            </span>
          </h3>
          <p className="text-xs text-zinc-400">
            Click any financial milestone node to open its animated Life Blueprint panel
          </p>
        </div>
      </div>

      {/* Instructions badge */}
      <div className="absolute top-5 right-6 z-10 hidden sm:flex items-center space-x-2 px-3.5 py-1.5 rounded-xl bg-zinc-900/80 border border-zinc-800 text-xs text-zinc-400">
        <Sparkles className="w-3.5 h-3.5 text-purple-400" />
        <span>Drag canvas to explore • Scroll to zoom</span>
      </div>

      {/* React Flow Canvas */}
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={handleNodeClick}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        minZoom={0.5}
        maxZoom={1.5}
        defaultEdgeOptions={{ animated: true }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={24}
          size={1.5}
          color="rgba(124, 58, 237, 0.2)"
        />
        <Controls className="bg-zinc-900 border border-zinc-800 text-white rounded-xl shadow-xl" />
      </ReactFlow>
    </div>
  );
};
