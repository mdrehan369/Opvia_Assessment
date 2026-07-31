export interface Asset {
  id: number;
  name: string;
  color: string;
  tags: Tag[];
}

export type Tag = {
  id: number;
  name: string;
};
