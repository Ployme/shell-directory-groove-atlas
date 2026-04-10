import "server-only";

import type { Submission } from "@/lib/types";
import type { DataProvider } from "./types";
import * as store from "@/lib/store/submissions-store";

class KvSubmissionsProvider implements DataProvider<Submission> {
  readonly name = "kv-submissions";
  list = store.getAllSubmissions;
  get = store.getSubmissionById;
  create = store.createSubmission;
  update = store.updateSubmission;
  delete = store.deleteSubmission;
}

export const submissionsProvider: DataProvider<Submission> =
  new KvSubmissionsProvider();
