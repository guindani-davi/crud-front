export interface Book {
  id: string;
  title: string;
  volume: number;
}

export interface CreateBookRequest {
  title: string;
  volume: number;
}

export interface UpdateBookRequest {
  title?: string;
  volume?: number;
}
