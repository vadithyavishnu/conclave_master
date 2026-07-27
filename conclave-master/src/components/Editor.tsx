import { useEffect, useState, useMemo } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Collaboration from '@tiptap/extension-collaboration';
import CollaborationCursor from '@tiptap/extension-collaboration-cursor';
import * as Y from 'yjs';
import { WebsocketProvider } from 'y-websocket';
import { Users, Wifi, WifiOff } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

const COLORS = [
  '#ef4444', '#f97316', '#f59e0b', '#84cc16', '#22c55e', 
  '#06b6d4', '#3b82f6', '#6366f1', '#a855f7', '#ec4899'
];

const NAMES = [
  'Alice', 'Bob', 'Charlie', 'Diana', 'Eve', 'Frank', 'Grace', 'Heidi', 'Ivan', 'Judy'
];

function getRandomItem(arr: string[]) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function Editor({ documentId = 'conclave-demo-doc' }: { documentId?: string }) {
  const [status, setStatus] = useState('connecting');
  const [users, setUsers] = useState<any[]>([]);

  // Setup Yjs Doc and WebSocket Provider
  const { ydoc, provider } = useMemo(() => {
    const ydoc = new Y.Doc();
    // Connect to our local server
    const provider = new WebsocketProvider('ws://localhost:1234', documentId, ydoc);
    return { ydoc, provider };
  }, [documentId]);

  // Handle connection status and awareness
  useEffect(() => {
    provider.on('status', ({ status }: { status: string }) => {
      setStatus(status);
    });

    const userColor = getRandomItem(COLORS);
    const userName = getRandomItem(NAMES) + ' ' + Math.floor(Math.random() * 100);

    // Set local awareness state (Presence)
    provider.awareness.setLocalStateField('user', {
      name: userName,
      color: userColor,
    });

    // Listen to changes in awareness to update the users list
    const updateUsers = () => {
      const awarenessStates = Array.from(provider.awareness.getStates().values());
      const activeUsers = awarenessStates
        .filter((state: any) => state.user)
        .map((state: any) => state.user);
      setUsers(activeUsers);
    };

    provider.awareness.on('change', updateUsers);
    updateUsers(); // initial call

    return () => {
      provider.awareness.off('change', updateUsers);
      provider.destroy();
      ydoc.destroy();
    };
  }, [provider, ydoc]);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        history: false, // Collaboration extension comes with its own history handling
      }),
      Collaboration.configure({
        document: ydoc,
      }),
      CollaborationCursor.configure({
        provider: provider,
        user: provider.awareness.getLocalState()?.user,
      }),
    ],
    content: '<p>Start collaborating...</p>',
    editorProps: {
      attributes: {
        class: 'prose prose-invert max-w-none focus:outline-none min-h-[400px]',
      },
    },
  });

  return (
    <div className="w-full max-w-4xl mx-auto p-6 space-y-6">
      {/* Top Bar with Connection and Presence */}
      <div className="flex items-center justify-between bg-card text-card-foreground p-4 rounded-xl border shadow-sm">
        <div className="flex items-center gap-2">
          {status === 'connected' ? (
            <Wifi className="w-5 h-5 text-green-500" />
          ) : (
            <WifiOff className="w-5 h-5 text-destructive" />
          )}
          <span className="text-sm font-medium capitalize">{status}</span>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-medium">{users.length} Online</span>
          </div>
          
          <div className="flex -space-x-2 overflow-hidden">
            {users.map((user, idx) => (
              <div
                key={idx}
                className="inline-block h-8 w-8 rounded-full ring-2 ring-background flex items-center justify-center text-xs font-bold text-white shadow-sm"
                style={{ backgroundColor: user.color }}
                title={user.name}
              >
                {user.name.charAt(0).toUpperCase()}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Editor Surface */}
      <div className="bg-card text-card-foreground p-8 rounded-xl border shadow-sm prose-p:my-2 cursor-text tiptap-wrapper">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
