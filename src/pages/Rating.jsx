import { MainLayout } from '../layouts/MainLayout';
import { Button } from '../components/common/Button';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Rating() {
  const navigate = useNavigate();
  const [bookingData, setBookingData] = useState(null);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [review, setReview] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const booking = JSON.parse(localStorage.getItem('lastBooking') || JSON.stringify({
      workerName: 'Rajesh Singh',
      workerEmoji: '👨‍🔧',
      service: 'Plumbing Service',
      date: new Date().toLocaleDateString()
    }));
    setBookingData(booking);
  }, []);

  const handleSubmitRating = () => {
    if (rating === 0) {
      alert('Please select a rating');
      return;
    }

    const ratingData = {
      id: 'RATING-' + Date.now(),
      rating,
      review,
      worker: bookingData.workerName,
      timestamp: new Date().toLocaleString(),
      helpful: false
    };

    const ratings = JSON.parse(localStorage.getItem('ratings') || '[]');
    ratings.push(ratingData);
    localStorage.setItem('ratings', JSON.stringify(ratings));
    
    setSubmitted(true);
    
    setTimeout(() => {
      navigate('/home');
    }, 3000);
  };

  if (!bookingData) {
    return (
      <MainLayout>
        <div className="max-w-4xl mx-auto text-center py-20 pt-32">
          <p className="text-white text-xl font-bold">Loading rating page...</p>
        </div>
      </MainLayout>
    );
  }

  if (submitted) {
    return (
      <MainLayout>
        <div className="max-w-4xl mx-auto text-center py-20 pt-32">
          <div className="inline-block mb-8">
            <div className="w-24 h-24 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center text-6xl animate-bounce shadow-lg shadow-primary/50">
              ✓
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-4">
            Thank You!
          </h1>
          <p className="text-gray-300 text-xl font-bold mb-8">Your rating helps us improve our services</p>
          <p className="text-gray-400 font-bold">Redirecting to home in a moment...</p>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="min-h-screen bg-slate-900 pt-20 pb-20">
        <div className="max-w-4xl mx-auto px-4">
          {/* Header */}
          <div className="mb-12 text-center">
            <h1 className="text-5xl md:text-6xl font-black text-white mb-4">
              How was your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">experience?</span>
            </h1>
            <p className="text-gray-300 text-xl font-bold">Your feedback helps us maintain high quality service</p>
          </div>

          {/* Main Card */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl border-2 border-primary/30 p-8 md:p-12 space-y-8">
            {/* Professional Card */}
            <div className="bg-gradient-to-r from-slate-700 to-slate-600 rounded-2xl p-6 flex items-center gap-4">
              <div className="text-6xl">{bookingData.workerEmoji}</div>
              <div>
                <p className="text-white font-black text-2xl">{bookingData.workerName}</p>
                <p className="text-gray-300 font-bold">{bookingData.service}</p>
                <p className="text-gray-300 font-bold">Service completed on {bookingData.date}</p>
              </div>
            </div>

          {/* Rating Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-black text-white">⭐ Rate Your Experience</h3>
            <div className="flex justify-center items-center gap-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="transition-transform hover:scale-125"
                >
                  <span className={`text-6xl ${
                    star <= (hoverRating || rating)
                      ? 'text-yellow-400'
                      : 'text-gray-600'
                  }`}>
                    ★
                  </span>
                </button>
              ))}
            </div>
            {rating > 0 && (
              <p className="text-center text-primary font-black text-lg">
                {rating === 1 && '😞 Poor'}
                {rating === 2 && '😐 Fair'}
                {rating === 3 && '😊 Good'}
                {rating === 4 && '😄 Very Good'}
                {rating === 5 && '🤩 Excellent'}
              </p>
            )}
          </div>

          {/* Review Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-black text-white">📝 Share Your Review (Optional)</h3>
            <textarea
              placeholder="Tell us about your experience... (e.g., Professional was punctual, did excellent work, very courteous)"
              value={review}
              onChange={(e) => setReview(e.target.value)}
              rows="5"
              maxLength="500"
              className="w-full bg-slate-700 border-2 border-slate-600 text-white rounded-xl px-6 py-4 placeholder-gray-500 focus:outline-none focus:border-primary resize-none"
            />
            <p className="text-gray-400 text-sm font-bold">{review.length}/500 characters</p>
          </div>

          {/* Feedback Options */}
          <div className="space-y-4">
            <h3 className="text-2xl font-black text-white">👍 Additional Feedback</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                { icon: '✓', label: 'Professional was punctual' },
                { icon: '✓', label: 'Quality of work was excellent' },
                { icon: '✓', label: 'Professional was courteous' },
                { icon: '✓', label: 'Would recommend to others' }
              ].map((option) => (
                <button
                  key={option.label}
                  className="bg-gradient-to-r from-primary/20 to-accent/20 border-2 border-primary/50 hover:border-primary text-white font-bold py-3 px-4 rounded-xl transition-all text-left"
                >
                  {option.icon} {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-8">
            <Button
              onClick={handleSubmitRating}
              className="py-4 bg-gradient-to-r from-primary to-accent text-white font-black rounded-xl hover:shadow-lg hover:shadow-primary/50 transition-all text-lg"
            >
              ✓ Submit Rating
            </Button>
            <Button
              onClick={() => navigate('/home')}
              className="py-4 bg-slate-700 hover:bg-slate-600 text-white font-black rounded-xl transition-all text-lg border-2 border-slate-600"
            >
              Skip for now
            </Button>
          </div>

          {/* Info Box */}
          <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/50 rounded-lg p-4">
            <p className="text-blue-300 font-bold text-sm">
              💡 Your review will be displayed on the professional's profile after verification and helps other users make informed decisions.
            </p>
          </div>
        </div>

        {/* Bottom section */}
        <div className="mt-12 text-center">
          <p className="text-gray-400 font-bold mb-4">Thank you for using HomeHero!</p>
          <Button
            onClick={() => navigate('/home')}
            className="px-8 py-3 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-xl transition-all"
          >
            🏠 Go to Home
          </Button>
        </div>
      </div>
      </div>
    </MainLayout>
  );
}
