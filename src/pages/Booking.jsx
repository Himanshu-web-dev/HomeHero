import { MainLayout } from '../layouts/MainLayout';
import { Button } from '../components/common/Button';

export default function Booking() {
  return (
    <MainLayout>
      <div>
        <h1 className="text-4xl font-bold mb-8">Book a Service</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6">
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Service Type</label>
                  <select className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:border-primary">
                    <option>Select a service...</option>
                    <option>Plumbing</option>
                    <option>Electrical</option>
                    <option>Cleaning</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Date</label>
                  <input type="date" className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:border-primary" />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Time</label>
                  <input type="time" className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:border-primary" />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Address</label>
                  <textarea className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:border-primary" rows="3" />
                </div>

                <Button variant="primary" className="w-full">Confirm Booking</Button>
              </form>
            </div>
          </div>

          {/* Summary */}
          <div>
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
              <h3 className="font-semibold text-lg mb-4">Booking Summary</h3>
              <div className="space-y-3 border-b pb-4 mb-4">
                <div className="flex justify-between"><span>Service:</span><span className="font-semibold">Plumbing</span></div>
                <div className="flex justify-between"><span>Date:</span><span className="font-semibold">TBD</span></div>
                <div className="flex justify-between"><span>Time:</span><span className="font-semibold">TBD</span></div>
              </div>
              <div className="flex justify-between text-lg font-bold">
                <span>Total:</span>
                <span className="text-primary">$50.00</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
