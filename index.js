import { useState } from 'react';
import { Sparkles } from 'lucide-react';

export default function ProcurementAssistantApp() {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');

  const handleAsk = async () => {
    const mockResponse = `🔎 Searching for: "${query}"

✅ Found 3 suppliers with quotes for Brook House fire doors:
- ABC Joinery (£4,200, 2-week lead time)
- TimberTech Ltd (£4,050, 3-week lead time)
- DoorsDirect (£3,980, 4-week lead time)

📄 PO draft created with best value supplier.`;
    setResponse(mockResponse);
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>
        <Sparkles style={{ color: '#14b8a6', marginRight: '0.5rem' }} />
        HG Offsite Procurement Assistant
      </h1>

      <input
        type="text"
        value={query}
        placeholder="Ask me anything about your procurement data..."
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: '0.5rem', width: '100%', marginBottom: '1rem' }}
      />
      <button onClick={handleAsk} style={{ padding: '0.5rem 1rem', backgroundColor: '#14b8a6', color: 'white' }}>
        Ask
      </button>

      {response && (
        <pre style={{ marginTop: '1rem', backgroundColor: '#f4f4f4', padding: '1rem', borderRadius: '5px' }}>
          {response}
        </pre>
      )}
    </div>
  );
}