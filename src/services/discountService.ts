import { DISCOUNT_RATES } from "../utils/constants";

export class DiscountService {
  static getDiscountRate(category: string): number {
    const normalizedCategory = category.toLowerCase().trim();
    const rate = DISCOUNT_RATES[normalizedCategory] || 0;
    console.log(
      "Category:",
      category,
      "→ Normalized:",
      normalizedCategory,
      "→ Discount:",
      rate
    );
    return rate;
  }

  static calculateDiscountedPrice(price: number, category: string): number {
    const discountRate = this.getDiscountRate(category);
    return price - (price * discountRate) / 100;
  }

  static getDiscountAmount(price: number, category: string): number {
    const discountRate = this.getDiscountRate(category);
    return (price * discountRate) / 100;
  }
}
