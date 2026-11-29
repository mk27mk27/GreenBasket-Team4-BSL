(function (root) { 

  "use strict"; 

  const DISCOUNT_THRESHOLD = 500; 

  const DISCOUNT_RATE = 0.10; 

  

  function calculateProductAmount(price, quantity) { 

    if (!Number.isFinite(price) || price < 0) 

      throw new Error("Price must be a non-negative number."); 

    if (!Number.isInteger(quantity) || quantity < 1) 

      throw new Error("Quantity must be a positive whole number."); 

    return Number((price * quantity).toFixed(2)); 

  } 

  

  function calculateCartTotal(amounts) { 

    if (!Array.isArray(amounts)) 

      throw new Error("Cart amounts must be an array."); 

    return Number(amounts.reduce((sum, amount) => { 

      if (!Number.isFinite(amount) || amount < 0) 

        throw new Error("Cart amounts must be non-negative numbers."); 

      return sum + amount; 

    }, 0).toFixed(2)); 

  } 

  

  function calculateDiscount(subtotal) { 

    if (!Number.isFinite(subtotal) || subtotal < 0) 

      throw new Error("Subtotal must be a non-negative number."); 

    return subtotal >= DISCOUNT_THRESHOLD 

      ? Number((subtotal * DISCOUNT_RATE).toFixed(2)) 

      : 0; 

  } 

  

  function calculateFinalPayable(subtotal) { 

    return Number((subtotal - calculateDiscount(subtotal)).toFixed(2)); 

  } 

  

  const api = { 

    DISCOUNT_THRESHOLD, DISCOUNT_RATE, 

    calculateProductAmount, calculateCartTotal, 

    calculateDiscount, calculateFinalPayable 

  }; 

  if (typeof module !== "undefined" && module.exports) { 

    module.exports = api; 

  } 

  root.GreenBasketLogic = api; 

})(typeof globalThis !== "undefined" ? globalThis: this); 