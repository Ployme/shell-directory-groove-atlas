import "server-only";

import type { ShopReview } from "@/lib/types";
import type { QueryableDataProvider } from "./types";
import * as store from "@/lib/store/reviews-store";

export type ReviewsQuery = store.ReviewsQuery;

class KvReviewsProvider implements QueryableDataProvider<ShopReview, ReviewsQuery> {
  readonly name = "kv-reviews";
  list = store.getAllReviews;
  get = store.getReviewById;
  getByShopId = store.getReviewsByShopId;
  create = store.createReview;
  update = store.updateReview;
  delete = store.deleteReview;
  query = store.queryReviews;
}

export const reviewsProvider: QueryableDataProvider<ShopReview, ReviewsQuery> & {
  getByShopId: typeof store.getReviewsByShopId;
} = new KvReviewsProvider();
