import { ChatInterface } from '@/components/chat/chat-interface';

export default function ChatPage() {
  return (
    <div className="h-screen flex flex-col bg-white">
      <header className="flex-shrink-0 border-b border-gray-200 px-6 py-4 flex items-center gap-3">
        <span className="text-2xl">🎁</span>
        <div>
          <h1 className="font-semibold text-gray-900">Gift Finder AI</h1>
          <p className="text-xs text-gray-500">Powered by Gemini — suggests only curated products</p>
        </div>
      </header>
      <div className="flex-1 overflow-hidden">
        <ChatInterface />
      </div>
    </div>
  );
}
