(function () { 

  "use strict"; 

  const PRODUCTS = { 

    avocado: { id: "avocado", name: "Avocado", price: 120, emoji: "陋" }, 

    oranges: { id: "oranges", name: "Oranges", price: 30, emoji: "" }, 

    strawberries: { id: "strawberries", name: "Strawberries", price: 60, emoji: "" } 

  }; 

  const STORAGE_KEY = "greenbasket-cart"; 

  const logic = window.GreenBasketLogic; 

  

  function readCart() { 

    try { 

      const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); 

      return data && typeof data === "object" ? data : {}; 

    } catch { 

      return {}; 

    } 

  } 

  function saveCart(cart) { 

    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); 

    updateCartCount(cart); 

  } 

  function updateCartCount(cart) { 

    const count = Object.values(cart).reduce((n, item) => n + (Number(item.quantity) || 0), 0); 

    document.querySelectorAll("[data-cart-count]").forEach(el => el.textContent = count); 

  } 

  function money(value) { 

    return new Intl.NumberFormat("en-IN", { 

      style: "currency", currency: "INR", maximumFractionDigits:2 

    }).format(value); 

  } 

  function message(text, error=false) { 

    const el = document.getElementById("shop-message"); 

    if (el) { 

      el.textContent = text; 

      el.classList.toggle("error", error); 

    } 

  } 

  function addProduct(id) { 

    const product = PRODUCTS[id]; 

    const input = document.querySelector(`[data-quantity="${id}"]`); 

    const qty = Number(input && input.value); 

    if (!product || !Number.isInteger(qty) || qty < 1) { 

      message("Enter a positive whole-number quantity.", true); 

      return; 

    } 

    const cart = readCart(); 

    const oldQty = cart[id] ? Number(cart[id].quantity) : 0; 

    cart[id] = { productId:id, quantity:oldQty + qty }; 

    saveCart(cart); message(product.name + " added to your basket."); 

  } 

  function updateSummary(subtotal) { 

    const discount = logic.calculateDiscount(subtotal); 

    const finalPayable = logic.calculateFinalPayable(subtotal); 

    const set = (id, value) => { 

      const el = document.getElementById(id); 

      if (el) { 

        el.textContent = value; 

      } 

    }; 

    set("subtotal", money(subtotal)); 

    set("discount", "−" + money(discount)); 

    set("final-total", money(finalPayable)); 

    set("saving-note", discount > 0 

      ? "You saved " + money(discount) + " on this basket." 

      : "Add items worth " + money(Math.max(0, 500-subtotal)) + " more to unlock 10% savings."); 

  } 

  function renderCart() { 

    const host = document.getElementById("cart-items"); 

    if (!host) return; 

    const items = Object.values(readCart()).filter(item => 

      PRODUCTS[item.productId] && Number.isInteger(Number(item.quantity)) && Number(item.quantity)>0 

    ); 

    if (!items.length) { 

      host.innerHTML = '<p class="empty">Your basket is empty. <a href="products.html">Continue shopping</a>.</p>'; 

      updateSummary(0); 

      return; 

    } 

    host.innerHTML = ""; 

    const amounts = []; 

    items.forEach(item => { 

      const product = PRODUCTS[item.productId]; 

      const qty = Number(item.quantity); 

      const amount = logic.calculateProductAmount(product.price, qty); 

      amounts.push(amount); 

      const row = document.createElement("article"); 

      row.className = "cart-item"; 

      row.innerHTML = `<div class="cart-emoji">${product.emoji}</div> 

        <div class="cart-name"><strong>${product.name}</strong><small>${money(product.price)} × ${qty}</small></div> 

        <strong>${money(amount)}</strong> 

        <button class="remove" type="button" data-remove="${product.id}">Remove</button>`; 

      host.appendChild(row); 

    }); 

    updateSummary(logic.calculateCartTotal(amounts)); 

  } 

  function removeProduct(id) { 

    const cart = readCart(); 

    delete cart[id]; 

    saveCart(cart); 

    renderCart(); 

  } 

  document.addEventListener("click", event => { 

    const add = event.target.closest("[data-add]"); 

    const remove = event.target.closest("[data-remove]"); 

    if (add) addProduct(add.dataset.add); 

    if (remove) removeProduct(remove.dataset.remove); 

  }); 

  document.addEventListener("DOMContentLoaded", () => { 

    updateCartCount(readCart()); renderCart(); 

  }); 

})(); 