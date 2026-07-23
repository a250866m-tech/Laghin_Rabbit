// favs.js - お気に入り管理

// お気に入りの取得・保存
function getFavs() {
  return JSON.parse(localStorage.getItem('favs') || '[]');
}
function saveFavs(arr) {
  localStorage.setItem('favs', JSON.stringify(arr));
}

// お気に入りに追加・削除（トグル）
function toggleFav(id) {
  const favs = getFavs();
  const index = favs.indexOf(id);
  if (index === -1) {
    favs.push(id);   // 追加
  } else {
    favs.splice(index, 1); // 削除
  }
  saveFavs(favs);
  updateAllFavBtns();
}

// ページ内の全ハートボタンの見た目を更新

function updateAllFavBtns() {
  const favs = getFavs();
  document.querySelectorAll('.fav-btn').forEach(btn => {
    const id = btn.getAttribute('data-fav-id');
    if (!id) return; // data-fav-idがないボタンは無視

    // favorite.htmlのカード内ボタンは変更しない
    if (btn.closest('.prod-card')) return;

    if (favs.includes(id)) {
      // 商品詳細ページ（tukeeri.htmlなど）のボタン
      if (!btn.closest('.product-card')) {
        btn.textContent = '♥ お気に入り済み';
        btn.style.color = '#ef8e7e';
      } else {
        btn.textContent = '♥';
        btn.style.color = '#ef8e7e';
      }
    } else {
      if (!btn.closest('.product-card')) {
        btn.textContent = '♡ お気に入りに追加';
        btn.style.color = '';
      } else {
        btn.textContent = '♡';
        btn.style.color = '';
      }
    }
  });
}
// ハートボタンにクリックイベントを設定
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.fav-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();   // 親のリンクに飛ばない
      e.stopPropagation();  // イベントの伝播を止める
      const id = btn.getAttribute('data-fav-id');
      toggleFav(id);
    });
  });

  // 初期表示
  updateAllFavBtns();
});