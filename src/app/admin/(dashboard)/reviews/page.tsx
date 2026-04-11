import { reviewsProvider, shopsProvider } from "@/lib/providers";
import { ReviewsAdmin } from "./reviews-admin";

export default async function StaffReviewsPage() {
  const [reviews, shops] = await Promise.all([
    reviewsProvider.list(),
    shopsProvider.list(),
  ]);
  return <ReviewsAdmin reviews={reviews} shops={shops} />;
}
