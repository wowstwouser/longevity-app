export interface TreeNode {
  id: string;
  label: string;
  category: 'diet' | 'exercise' | 'mental' | 'default';
  children: TreeNode[];
  className?: string;
}

/**
 * Determines the category of a node based on keywords in its text
 */
function determineCategory(text: string): 'diet' | 'exercise' | 'mental' | 'default' {
  const lowerText = text.toLowerCase();
  
  // Diet keywords
  if (
    lowerText.includes('diet') ||
    lowerText.includes('food') ||
    lowerText.includes('nutrition') ||
    lowerText.includes('vegetable') ||
    lowerText.includes('fruit') ||
    lowerText.includes('protein') ||
    lowerText.includes('fiber') ||
    lowerText.includes('meal') ||
    lowerText.includes('eating') ||
    lowerText.includes('🥗') ||
    lowerText.includes('🍎') ||
    lowerText.includes('🥦')
  ) {
    return 'diet';
  }
  
  // Exercise keywords
  if (
    lowerText.includes('exercise') ||
    lowerText.includes('training') ||
    lowerText.includes('physical') ||
    lowerText.includes('cardio') ||
    lowerText.includes('strength') ||
    lowerText.includes('walking') ||
    lowerText.includes('running') ||
    lowerText.includes('movement') ||
    lowerText.includes('🏃') ||
    lowerText.includes('💪')
  ) {
    return 'exercise';
  }
  
  // Mental health keywords
  if (
    lowerText.includes('mental') ||
    lowerText.includes('stress') ||
    lowerText.includes('meditation') ||
    lowerText.includes('mindfulness') ||
    lowerText.includes('cognitive') ||
    lowerText.includes('emotional') ||
    lowerText.includes('depression') ||
    lowerText.includes('anxiety') ||
    lowerText.includes('sleep') ||
    lowerText.includes('🧘') ||
    lowerText.includes('🧠')
  ) {
    return 'mental';
  }
  
  return 'default';
}

/**
 * Extracts text content from HTML, preserving basic formatting
 */
function extractTextContent(html: string): string {
  // Remove HTML tags but keep the text
  let text = html
    .replace(/<[^>]*>/g, ' ')
    .replace(/\*\*/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  
  return text;
}

/**
 * Parses HTML content into a tree structure for the mind map
 */
export function parseHtmlToTree(htmlContent: string, topicName: string): TreeNode {
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlContent, 'text/html');
  
  let nodeIdCounter = 0;
  
  function parseElement(element: Element, parentId: string): TreeNode[] {
    const nodes: TreeNode[] = [];
    
    // Process child elements
    Array.from(element.children).forEach((child) => {
      if (child.tagName === 'LI') {
        const nodeId = `${parentId}-${nodeIdCounter++}`;
        
        // Extract the direct text content (not from nested elements)
        let textContent = '';
        const firstChild = child.firstChild;
        if (firstChild && firstChild.nodeType === Node.TEXT_NODE) {
          textContent = firstChild.textContent?.trim() || '';
        } else {
          // Get text from span or other direct children
          const directText: string[] = [];
          child.childNodes.forEach((node) => {
            if (node.nodeType === Node.TEXT_NODE) {
              const text = node.textContent?.trim();
              if (text) directText.push(text);
            } else if (node.nodeName === 'SPAN') {
              const text = (node as HTMLElement).textContent?.trim();
              if (text) directText.push(text);
            }
          });
          textContent = directText.join(' ');
        }
        
        if (!textContent) {
          // Fallback: get all text content
          const tempDiv = document.createElement('div');
          Array.from(child.childNodes).forEach((node) => {
            if (node.nodeName !== 'UL') {
              tempDiv.appendChild(node.cloneNode(true));
            }
          });
          textContent = extractTextContent(tempDiv.innerHTML);
        }
        
        // Find nested ul
        const nestedUl = child.querySelector('ul');
        const children = nestedUl ? parseElement(nestedUl, nodeId) : [];
        
        // Get class names for styling hints
        const className = child.className || '';
        
        const node: TreeNode = {
          id: nodeId,
          label: textContent,
          category: determineCategory(textContent),
          children,
          className,
        };
        
        nodes.push(node);
      } else if (child.tagName === 'UL') {
        // Process nested UL directly
        nodes.push(...parseElement(child, parentId));
      }
    });
    
    return nodes;
  }
  
  // Find the root ul
  const rootUl = doc.querySelector('ul.root');
  if (!rootUl) {
    // Fallback: create a simple structure
    return {
      id: 'root',
      label: topicName,
      category: 'default',
      children: [],
    };
  }
  
  const children = parseElement(rootUl, 'root');
  
  return {
    id: 'root',
    label: topicName,
    category: 'default',
    children,
  };
}

/**
 * Flattens tree structure for ReactFlow nodes
 */
export function flattenTree(tree: TreeNode): Array<TreeNode & { parentId?: string }> {
  const flat: Array<TreeNode & { parentId?: string }> = [];
  
  function traverse(node: TreeNode, parentId?: string) {
    flat.push({ ...node, parentId });
    node.children.forEach((child) => traverse(child, node.id));
  }
  
  traverse(tree);
  return flat;
}

