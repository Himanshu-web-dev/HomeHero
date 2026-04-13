import { useState } from 'react';
import { Button } from '../common/Button';

export function ChatInput({ onSubmit, disabled }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onSubmit(input);
      setInput('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type your message..."
        disabled={disabled}
        className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:border-primary"
      />
      <Button type="submit" variant="primary" disabled={disabled}>
        Send
      </Button>
    </form>
  );
}
