/* The Frog Frontier: Shopify buy buttons.
   Put <span class="buy" data-buy="PRODUCT_ID"></span> where a button should go.
   The button is drawn by Shopify's Buy Button script in the site's own style. It adds
   the item to a cart that slides in from the right; Check out there goes to Shopify's
   secure checkout. A small cart tab stays on the right edge while the cart has items.
   Pages with no button still load this file: if the visitor already has something in
   their cart, the cart tab shows there too. Shopify's script is only fetched on those
   pages when there is a cart to show.
   To add another product: create a Buy Button for it in Shopify, copy the long
   number after  id:  in the code Shopify gives you, and use it as data-buy. */
(function () {
  var nodes = [].slice.call(document.querySelectorAll('[data-buy]'));
  var SHOP = 'thefrogfrontier.myshopify.com';
  var TOKEN = '8ff80f02058942a2a93155b50c380e13';   // public storefront token, safe to show
  var SDK = 'https://sdks.shopifycdn.com/buy-button/latest/buy-button-storefront.min.js';
  var INK = '#00595F', TEAL = '#00838A', PAPER = '#F4EFE2', DEEP = '#EAE2CC', PINK = '#FF48B0', YELLOW = '#FFE800';
  var FONT = 'Fredoka, sans-serif';

  var CART = {
    popup: false,
    startOpen: false,
    googleFonts: ['Fredoka'],
    text: { title: 'Your cart', empty: 'Your cart is empty.', total: 'Subtotal', button: 'Check out',
      notice: 'Free US shipping. Tax is added at checkout.' },
    styles: {
      cart: { 'background-color': PAPER, 'border-left': '2px solid ' + INK },
      header: { 'color': INK },
      title: { 'font-family': FONT, 'font-weight': '700', 'font-size': '22px', 'color': INK },
      close: { 'color': INK, ':hover': { 'color': TEAL } },
      lineItems: { 'color': INK, 'font-family': FONT },
      footer: { 'background-color': PAPER, 'border-top': '2px dashed ' + INK },
      subtotalText: { 'font-family': FONT, 'color': INK },
      subtotal: { 'font-family': FONT, 'font-weight': '700', 'color': INK },
      notice: { 'font-family': FONT, 'color': INK },
      currency: { 'color': INK },
      empty: { 'font-family': FONT, 'color': INK },
      noteDescription: { 'color': INK }, discountText: { 'color': INK }, discountIcon: { 'fill': INK }, discountAmount: { 'color': INK },
      button: { 'font-family': FONT, 'font-weight': '600', 'font-size': '17px', 'padding': '15px 24px',
        'color': PAPER, 'background-color': INK, 'border-radius': '999px',
        ':hover': { 'color': PAPER, 'background-color': TEAL }, ':focus': { 'color': PAPER, 'background-color': TEAL } }
    }
  };
  var LINE = {
    googleFonts: ['Fredoka'],
    styles: {
      title: { 'font-family': FONT, 'font-weight': '600', 'color': INK },
      variantTitle: { 'font-family': FONT, 'color': INK },
      price: { 'font-family': FONT, 'font-weight': '600', 'color': INK },
      fullPrice: { 'color': INK }, discount: { 'color': INK }, discountIcon: { 'fill': INK },
      quantity: { 'color': INK },
      quantityIncrement: { 'color': INK, 'border-color': INK },
      quantityDecrement: { 'color': INK, 'border-color': INK },
      quantityInput: { 'color': INK, 'border-color': INK, 'font-family': FONT }
    }
  };
  var TOGGLE = {
    googleFonts: ['Fredoka'],
    styles: {
      toggle: { 'font-family': FONT, 'font-weight': '700', 'background-color': YELLOW, 'border': '2px solid ' + INK, 'border-right': '0',
        ':hover': { 'background-color': PAPER }, ':focus': { 'background-color': PAPER } },
      count: { 'font-size': '16px', 'color': INK, ':hover': { 'color': INK } },
      iconPath: { 'fill': INK }
    }
  };

  function hasCart() {
    try { for (var i = 0; i < localStorage.length; i++) { if (localStorage.key(i).indexOf(SHOP) > -1) return true; } } catch (e) {}
    return false;
  }
  if (!nodes.length && !hasCart()) return;

  function fail() { nodes.forEach(function (n) { n.classList.add('is-off'); }); }

  function init() {
    try {
      var client = window.ShopifyBuy.buildClient({ domain: SHOP, storefrontAccessToken: TOKEN });
      window.ShopifyBuy.UI.onReady(client).then(function (ui) {
        if (!nodes.length) { ui.createComponent('cart', { options: { cart: CART, lineItem: LINE, toggle: TOGGLE } }); return; }
        nodes.forEach(function (node) {
          ui.createComponent('product', {
            id: node.getAttribute('data-buy'),
            node: node,
            moneyFormat: '%24%7B%7Bamount%7D%7D',
            options: {
              product: {
                buttonDestination: 'cart',
                width: '150px',
                contents: { img: false, title: false, price: false, options: false },
                text: { button: node.getAttribute('data-label') || 'Add to cart', outOfStock: 'Sold out', unavailable: 'Unavailable' },
                googleFonts: ['Fredoka'],
                styles: {
                  product: { 'text-align': 'left', 'max-width': 'none', 'margin': '0',
                    '@media (min-width: 601px)': { 'max-width': 'none', 'margin-left': '0', 'margin-bottom': '0' } },
                  buttonWrapper: { 'margin-top': '0', 'padding': '0 6px 6px 0' },
                  button: { 'font-family': 'Fredoka, sans-serif', 'font-weight': '600', 'font-size': '16px', 'line-height': '1',
                    'padding': '13px 6px', 'width': '100%', 'max-width': 'none', 'letter-spacing': '0', 'overflow': 'visible', 'text-overflow': 'clip', 'color': PAPER, 'background-color': INK, 'border': '2px solid ' + INK,
                    'border-radius': '999px', 'box-shadow': '5px 5px 0 ' + PINK, 'white-space': 'nowrap',
                    ':hover': { 'color': PAPER, 'background-color': TEAL },
                    ':focus': { 'color': PAPER, 'background-color': TEAL } }
                }
              },
              cart: CART, lineItem: LINE, toggle: TOGGLE
            }
          });
          node.classList.add('is-on');
        });
      }).catch(fail);
    } catch (e) { fail(); }
  }

  if (window.ShopifyBuy && window.ShopifyBuy.UI) return init();
  var s = document.createElement('script');
  s.async = true; s.src = SDK; s.onload = init; s.onerror = fail;
  document.head.appendChild(s);
  setTimeout(function () { nodes.forEach(function (n) { if (!n.querySelector('iframe')) n.classList.add('is-off'); }); }, 8000);
})();
