(function () {
  const listEl = document.getElementById("officerList");
  if (!listEl) return;

  function getComplaints() {
    const raw = localStorage.getItem("complaints");
    return raw ? JSON.parse(raw) : [];
  }

  function saveComplaints(list) {
    localStorage.setItem("complaints", JSON.stringify(list));
  }

  function prettyDate(iso) {
    return new Date(iso).toLocaleString();
  }

  function render() {
    const complaints = getComplaints();
    if (!complaints.length) {
      listEl.innerHTML = "<p>No complaints assigned yet.</p>";
      return;
    }

    listEl.innerHTML = complaints
      .map(
        (c) => `
          <div class="card tile" style="margin-bottom:10px;">
            <div class="split">
              <div>
                <strong>${c.id}</strong>
                <p><b>Citizen:</b> ${c.citizenName} (${c.mobile})</p>
                <p><b>Department:</b> ${c.department}</p>
                <p><b>Complaint Date:</b> ${c.complaintDate || "-"}</p>
                <p><b>SOI:</b> ${c.soi}</p>
                <p><b>Complaint:</b> ${c.plaint}</p>
              </div>
              <div>
                <p><b>Created:</b> ${prettyDate(c.createdAt)}</p>
                <p><b>Status:</b> ${c.status}</p>
                <button class="btn btn-primary resolve-btn" data-id="${c.id}">Mark Resolved</button>
              </div>
            </div>
          </div>
        `
      )
      .join("");

    listEl.querySelectorAll(".resolve-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        const data = getComplaints();
        const item = data.find((x) => x.id === id);
        if (item) item.status = "Resolved";
        saveComplaints(data);
        render();
      });
    });
  }

  document.getElementById("refreshBtn").addEventListener("click", render);
  document.getElementById("clearBtn").addEventListener("click", () => {
    localStorage.removeItem("complaints");
    render();
  });
  window.addEventListener("storage", render);
  setInterval(render, 3000);
  render();
})();
