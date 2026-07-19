// cart.js - 全ページで使うカート管理

// カートの取得・保存
function getCart() {
  return JSON.parse(localStorage.getItem('cart') || '[]');
}
function saveCart(arr) {
  localStorage.setItem('cart', JSON.stringify(arr));
}

// カートに追加
function addToCart(product) {
  // product = { id, name, price, img }
  const cart = getCart();
  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    // すでにある → 数量を増やす
    existing.qty += 1;
  } else {
    // 新規追加
    cart.push({ ...product, qty: 1 });
  }
  saveCart(cart);
}

// カートのバッジ数を更新（ナビのアイコンに表示）
function updateCartBadge() {
  const total = getCart().reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('.cart-badge').forEach(el => {
    el.textContent = total;
    el.style.display = total > 0 ? 'flex' : 'none';
  });
}

document.addEventListener('DOMContentLoaded', updateCartBadge);

// 合計金額を計算
function getCartTotal() {
  return getCart().reduce((sum, item) => sum + item.price * item.qty, 0);
}

// 合計金額を画面に表示する
function updateCartTotal() {
  const total = getCartTotal();
  const shipping = total > 0 ? 500 : 0; // 送料500円
  const grandTotal = total + shipping;

  // 合計を表示する要素があれば更新
  document.querySelectorAll('.cart-subtotal').forEach(el => {
    el.textContent = '¥' + total.toLocaleString();
  });
  document.querySelectorAll('.cart-shipping').forEach(el => {
    el.textContent = '¥' + shipping.toLocaleString();
  });
  document.querySelectorAll('.cart-total').forEach(el => {
    el.textContent = '¥' + grandTotal.toLocaleString();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  updateCartTotal();
});