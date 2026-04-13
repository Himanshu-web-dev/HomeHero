import { Button } from '../common/Button';

export function WorkerCard({ worker }) {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6">
      <div className="w-full h-40 bg-gradient-to-br from-primary to-accent rounded-lg mb-4 flex items-center justify-center">
        <span className="text-5xl">👤</span>
      </div>
      <h3 className="text-lg font-semibold mb-1">{worker.name}</h3>
      <p className="text-gray-600 mb-2">{worker.specialty}</p>
      <div className="flex items-center mb-4">
        <span className="text-yellow-400">★★★★★</span>
        <span className="ml-2 text-sm text-gray-600">({worker.reviews} reviews)</span>
      </div>
      <Button variant="primary" className="w-full">Hire Worker</Button>
    </div>
  );
}
