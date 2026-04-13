import { useChat } from '../../hooks/useChat';
import { Button } from '../common/Button';

export function ChatbotUI() {
  const { isOpen, setIsOpen } = useChat();

  return (
    <div className="fixed bottom-4 right-4 z-40">
      {isOpen ? (
        <div className="bg-white rounded-lg shadow-xl w-96 h-96 flex flex-col max-w-96">
          <div className="bg-primary text-white p-4 rounded-t-lg flex justify-between items-center">
            <h3 className="font-semibold">HomeHero Support</h3>
            <button onClick={() => setIsOpen(false)} className="text-xl">✕</button>
          </div>
          <div id="chat-messages" className="flex-1 overflow-y-auto p-4 bg-gray-50">
            {/* Messages will render here */}
          </div>
          <div id="chat-input-area" className="p-4 border-t" />
        </div>
      ) : (
        <Button
          variant="primary"
          className="rounded-full w-16 h-16 flex items-center justify-center text-2xl shadow-lg"
          onClick={() => setIsOpen(true)}
        >
          💬
        </Button>
      )}
    </div>
  );
}
