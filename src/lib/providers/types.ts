import "server-only";

export interface DataProvider<T extends { id: string }> {
  readonly name: string;
  list(): Promise<T[]>;
  get(id: string): Promise<T | null>;
  create(data: Omit<T, "id">): Promise<T>;
  update(id: string, patch: Partial<T>): Promise<T | null>;
  delete(id: string): Promise<boolean>;
}

export interface QueryableDataProvider<T extends { id: string }, Q>
  extends DataProvider<T> {
  query(filter: Q): Promise<T[]>;
}
