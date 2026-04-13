import { Button } from '../common/Button';

export function ServiceCard({ service }) {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6">
      <div className="w-full h-40 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
        <span className="text-4xl">{service.icon}</span>
      </div>
      <h3 className="text-xl font-semibold mb-2">{service.name}</h3>
      <p className="text-gray-600 mb-4">{service.description}</p>
      <div className="flex justify-between items-center">
        <span className="text-2xl font-bold text-primary">${service.price}</span>
        <Button variant="primary" size="sm">Book Now</Button>
      </div>
    </div>
  );
}
