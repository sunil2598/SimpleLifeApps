// Draws the "Support this work" card wherever a page has <div data-upi-payment></div>.
(function () {
  var cfg = window.UPI_CONFIG || {};
  var slots = document.querySelectorAll("[data-upi-payment]");
  Array.prototype.forEach.call(slots, function (slot) {
    var card = document.createElement("section");
    card.className = "card";
    card.setAttribute("aria-labelledby", "support-h");
    card.innerHTML = '<h2 id="support-h" style="margin:0">Support this work</h2>'
      + '<p class="app-desc">These apps are free. If they help you stay organised and productive, you can support this work.</p>'
      + '<div class="qr">UPI QR code will be added here</div>'
      + '<div class="upi"><span>UPI ID</span><code>to be added</code></div>';
    if (cfg.title) card.querySelector("h2").textContent = cfg.title;
    if (cfg.message) card.querySelector("p").textContent = cfg.message;
    if (cfg.upiId) card.querySelector("code").textContent = cfg.upiId;
    if (cfg.qrImage) {
      var img = document.createElement("img");
      img.src = cfg.qrImage;
      img.alt = "UPI QR code";
      var box = card.querySelector(".qr");
      box.textContent = "";
      box.appendChild(img);
    }
    slot.replaceWith(card);
  });
})();
