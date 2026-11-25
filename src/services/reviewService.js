import { apiClient, isBackendConnected } from './api';
import { INITIAL_REVIEWS } from './mockExtendedData';
import authService from './authService';

let memoryReviews = [...INITIAL_REVIEWS];
let reviewCounter = 305;

const notifyReviewListeners = () => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('carepulse_reviews_updated'));
  }
};

/**
 * Submit Patient Review
 */
export async function submitPatientReview(reviewData) {
  if (isBackendConnected()) {
    return await apiClient('/api/reviews', {
      method: 'POST',
      body: JSON.stringify(reviewData),
    });
  }

  await new Promise((r) => setTimeout(r, 600));

  const currentUser = authService.getCurrentUser();
  const now = new Date();
  const formattedDate = now.toISOString().split('T')[0];

  const newReview = {
    id: `REV-${reviewCounter++}`,
    userId: currentUser?.id || 'guest',
    userName: currentUser?.name || currentUser?.fullName || reviewData.userName || 'Verified Patient',
    nurseId: reviewData.nurseId || 'agt-1',
    nurseName: reviewData.nurseName.trim(),
    serviceName: reviewData.serviceName.trim(),
    rating: Number(reviewData.rating),
    description: reviewData.description.trim(),
    submissionDate: formattedDate,
    status: 'Approved',
  };

  memoryReviews.unshift(newReview);
  notifyReviewListeners();
  return { success: true, review: newReview };
}

/**
 * Get Reviews with search & filters
 */
export async function getReviews(filters = {}) {
  if (isBackendConnected()) {
    const query = new URLSearchParams(filters).toString();
    return await apiClient(`/api/reviews${query ? `?${query}` : ''}`);
  }

  await new Promise((r) => setTimeout(r, 250));
  let results = [...memoryReviews];

  if (filters.rating && filters.rating !== 'All') {
    results = results.filter((r) => r.rating === Number(filters.rating));
  }

  if (filters.nurse && filters.nurse !== 'All') {
    results = results.filter((r) => r.nurseName.toLowerCase().includes(filters.nurse.toLowerCase()));
  }

  if (filters.service && filters.service !== 'All') {
    results = results.filter((r) => r.serviceName.toLowerCase().includes(filters.service.toLowerCase()));
  }

  if (filters.search) {
    const q = filters.search.toLowerCase();
    results = results.filter(
      (r) =>
        r.nurseName.toLowerCase().includes(q) ||
        r.serviceName.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.userName.toLowerCase().includes(q) ||
        r.id.toLowerCase().includes(q)
    );
  }

  return results;
}

/**
 * Get Review Statistics
 */
export async function getReviewStats() {
  const reviews = await getReviews();
  const totalReviews = reviews.length;
  const avg = totalReviews > 0 ? (reviews.reduce((acc, r) => acc + r.rating, 0) / totalReviews).toFixed(1) : 0;
  const fiveStars = reviews.filter((r) => r.rating === 5).length;
  const lowRatings = reviews.filter((r) => r.rating <= 2).length;

  return {
    totalReviews,
    averageRating: avg,
    fiveStars,
    lowRatings,
  };
}

export default {
  submitPatientReview,
  getReviews,
  getReviewStats,
};
