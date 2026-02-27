(function () {
  const form = document.getElementById("signinForm");
  if (!form) return;

  const captchaEl = document.getElementById("captchaCode");
  const securityInput = document.getElementById("securityCode");
  const otpField = document.getElementById("otpField");
  const sendOtpBtn = document.getElementById("sendOtp");
  const status = document.getElementById("signinStatus");
  const googleSignin = document.getElementById("googleSignin");
  const langSelect = document.getElementById("lang");

  let captcha = "";
  let currentOtp = "";

  function showStatus(type, message) {
    status.className = `status ${type}`;
    status.textContent = message;
  }

  function genCode(len) {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let out = "";
    for (let i = 0; i < len; i += 1) {
      out += chars[Math.floor(Math.random() * chars.length)];
    }
    return out;
  }

  function newCaptcha() {
    captcha = genCode(5);
    captchaEl.textContent = captcha;
  }

  function sendOtp() {
    const mobile = document.getElementById("contactNo").value.trim();
    if (!/^\d{10}$/.test(mobile)) {
      showStatus("error", "Enter valid 10-digit contact number first.");
      return;
    }
    currentOtp = String(Math.floor(100000 + Math.random() * 900000));
    localStorage.setItem("lastOtp", currentOtp);
    showStatus("ok", `OTP sent successfully (demo OTP: ${currentOtp}).`);
  }

  sendOtpBtn.addEventListener("click", sendOtp);

  googleSignin.addEventListener("click", () => {
    showStatus("ok", "Google Sign-In simulated. Citizen authenticated.");
    localStorage.setItem("citizenSession", JSON.stringify({ provider: "google", at: Date.now() }));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const sec = securityInput.value.trim().toUpperCase();
    const otp = otpField.value.trim();
    const identity = document.getElementById("identity").value.trim();
    const password = document.getElementById("password").value;
    if (!identity || password.length < 6) {
      showStatus("error", "Provide valid email/username and password.");
      return;
    }
    if (sec !== captcha) {
      showStatus("error", "Security code mismatch.");
      newCaptcha();
      return;
    }
    if (!otp || otp !== currentOtp) {
      showStatus("error", "OTP not verified. Click Link with OTP first.");
      return;
    }
    const session = {
      identity,
      lang: langSelect.value,
      loginAt: new Date().toISOString(),
      linkedWithOtp: true
    };
    localStorage.setItem("citizenSession", JSON.stringify(session));
    showStatus("ok", "Login successful. You can now file complaint.");
    setTimeout(() => {
      window.location.href = "complaint.html";
    }, 900);
  });

  document.getElementById("forgotPass").addEventListener("click", (e) => {
    e.preventDefault();
    showStatus("ok", "Reset link sent to your registered email/mobile.");
  });

  document.getElementById("forgotUser").addEventListener("click", (e) => {
    e.preventDefault();
    showStatus("ok", "Username recovery message sent.");
  });

  document.getElementById("signupLink").addEventListener("click", (e) => {
    e.preventDefault();
    showStatus("ok", "Sign-up flow opened (demo).");
  });

  newCaptcha();
})();
