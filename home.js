(function () {
  const qrEl = document.getElementById("complaintQr");
  const linkEl = document.getElementById("qrComplaintLink");
  if (!qrEl || !linkEl || typeof QRCode === "undefined") return;

  const url = new URL("complaint.html", window.location.href).toString();
  linkEl.href = url;

  new QRCode(qrEl, {
    text: url,
    width: 140,
    height: 140,
    colorDark: "#1f2a24",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.H
  });
})();
