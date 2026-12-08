import { shirts } from './shirts';
import { dhotis } from './dhotis';

export const categories = [
  { id: 'shirts', name: "Men's Shirts" },
  { id: 'dhotis', name: 'Traditional Dhotis (Veshti)' },
];

export { shirts, dhotis };
export const products = [...shirts, ...dhotis];
