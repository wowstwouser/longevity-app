import { useEffect, useMemo, useState } from 'react';
import ReactFlow, {
  type Node,
  type Edge,
  Background,
  Controls,
  MiniMap,
  useReactFlow,
  ReactFlowProvider,
} from 'reactflow';
import ELK, { type ElkNode } from 'elkjs/lib/elk.bundled.js';
import { parseHtmlToTree, flattenTree } from '../utils/htmlParser';
import 'reactflow/dist/style.css';

interface MindMapViewProps {
  htmlContent: string;
  topicName: string;
  layoutType: 'top-down' | 'left-right';
}

const elk = new ELK();

// Color palette based on category
const CATEGORY_COLORS = {
  diet: '#caffbf',        // Green
  exercise: '#ffd6a5',    // Orange
  mental: '#9bf6ff',      // Blue
  default: '#a8dadc',     // Light Blue
};

function MindMapViewInner({ htmlContent, topicName, layoutType }: MindMapViewProps) {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const { fitView } = useReactFlow();

  // Parse HTML to tree structure
  const tree = useMemo(() => {
    return parseHtmlToTree(htmlContent, topicName);
  }, [htmlContent, topicName]);

  // Layout configuration based on type
  const elkOptions = useMemo(() => {
    if (layoutType === 'top-down') {
      return {
        'elk.algorithm': 'layered',
        'elk.direction': 'DOWN',
        'elk.layered.spacing.nodeNodeBetweenLayers': '100',
        'elk.spacing.nodeNode': '80',
        'elk.layered.nodePlacement.strategy': 'NETWORK_SIMPLEX', // Staggered children
      };
    } else {
      return {
        'elk.algorithm': 'layered',
        'elk.direction': 'RIGHT',
        'elk.layered.spacing.nodeNodeBetweenLayers': '100',
        'elk.spacing.nodeNode': '80',
        'elk.layered.nodePlacement.strategy': 'BRANDES_KOEPF', // Aligned children
      };
    }
  }, [layoutType]);

  useEffect(() => {
    const layoutGraph = async () => {
      // Flatten tree to get all nodes
      const flatNodes = flattenTree(tree);

      // Create ELK nodes
      const elkNodes: ElkNode[] = flatNodes.map((node) => {
        // Estimate node width based on label length
        const labelLength = node.label.length;
        const width = Math.max(150, Math.min(300, labelLength * 8));
        const height = 60;

        return {
          id: node.id,
          width,
          height,
        };
      });

      // Create ELK edges
      const elkEdges = flatNodes
        .filter((node) => node.parentId)
        .map((node) => ({
          id: `${node.parentId}-${node.id}`,
          sources: [node.parentId!],
          targets: [node.id],
        }));

      // Build ELK graph
      const graph: ElkNode = {
        id: 'root',
        layoutOptions: elkOptions,
        children: elkNodes,
        edges: elkEdges,
      };

      try {
        // Run ELK layout
        const layoutedGraph = await elk.layout(graph);

        // Convert to ReactFlow nodes
        const reactFlowNodes: Node[] = flatNodes.map((node) => {
          const elkNode = layoutedGraph.children?.find((n) => n.id === node.id);
          
          return {
            id: node.id,
            type: 'default',
            position: {
              x: elkNode?.x ?? 0,
              y: elkNode?.y ?? 0,
            },
            data: {
              label: node.label,
            },
            style: {
              background: CATEGORY_COLORS[node.category],
              border: '2px solid #333',
              borderRadius: '8px',
              padding: '10px',
              fontSize: '14px',
              width: elkNode?.width ?? 150,
              minHeight: elkNode?.height ?? 60,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
            },
          };
        });

        // Convert to ReactFlow edges
        const reactFlowEdges: Edge[] = flatNodes
          .filter((node) => node.parentId)
          .map((node) => ({
            id: `${node.parentId}-${node.id}`,
            source: node.parentId!,
            target: node.id,
            type: 'smoothstep',
            animated: false,
            style: { stroke: '#555', strokeWidth: 2 },
          }));

        setNodes(reactFlowNodes);
        setEdges(reactFlowEdges);

        // Fit view after a short delay to ensure proper rendering
        setTimeout(() => {
          fitView({ padding: 0.2, duration: 200 });
        }, 50);
      } catch (error) {
        console.error('ELK layout error:', error);
      }
    };

    layoutGraph();
  }, [tree, elkOptions, fitView]);

  return (
    <div style={{ width: '100%', height: '600px' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        fitView
        attributionPosition="bottom-left"
        minZoom={0.1}
        maxZoom={2}
      >
        <Background />
        <Controls />
        <MiniMap
          nodeColor={(node) => {
            const style = node.style as any;
            return style?.background || '#a8dadc';
          }}
          maskColor="rgba(0, 0, 0, 0.1)"
        />
      </ReactFlow>
    </div>
  );
}

export default function MindMapView(props: MindMapViewProps) {
  return (
    <ReactFlowProvider>
      <MindMapViewInner {...props} />
    </ReactFlowProvider>
  );
}

