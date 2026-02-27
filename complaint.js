(function () {
  const form = document.getElementById("complaintForm");
  if (!form) return;

  const statusBox = document.getElementById("complaintStatus");
  const alertPanel = document.getElementById("alertPanel");
  const complaintDateInput = document.getElementById("complaintDate");

  const officerContacts = {
    "Water Supply": { email: "water.officer@district.in", phone: "919800000001" },
    Electricity: { email: "electricity.officer@district.in", phone: "919800000002" },
    "Road & Transport": { email: "road.officer@district.in", phone: "919800000003" },
    Police: { email: "police.control@district.in", phone: "919800000004" },
    "Municipal Services": { email: "municipal.officer@district.in", phone: "919800000005" },
    "Health Department": { email: "health.officer@district.in", phone: "919800000006" },
    "Revenue Department": { email: "revenue.officer@district.in", phone: "919800000007" }
  };

  function showStatus(type, msg) {
    statusBox.className = `status ${type}`;
    statusBox.textContent = msg;
  }

  function getComplaints() {
    const raw = localStorage.getItem("complaints");
    return raw ? JSON.parse(raw) : [];
  }

  function saveComplaints(list) {
    localStorage.setItem("complaints", JSON.stringify(list));
  }

  function complaintId() {
    const d = new Date();
    return `DNT-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}-${Math.floor(1000 + Math.random() * 9000)}`;
  }

  function todayDateString() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function alertOfficer(complaint) {
    const target = officerContacts[complaint.department];
    if (!target) return;

    const subject = encodeURIComponent(`New Complaint ${complaint.id}`);
    const body = encodeURIComponent(
      `Complaint ID: ${complaint.id}\nComplaint Date: ${complaint.complaintDate}\nCitizen: ${complaint.citizenName}\nMobile: ${complaint.mobile}\nSOI: ${complaint.soi}\nComplaint: ${complaint.plaint}`
    );
    const emailLink = `mailto:${target.email}?subject=${subject}&body=${body}`;
    const smsBody = encodeURIComponent(`New complaint ${complaint.id} dated ${complaint.complaintDate} in ${complaint.department}. Citizen: ${complaint.citizenName}.`);
    const smsLink = `sms:${target.phone}?body=${smsBody}`;

    alertPanel.innerHTML = `
      <p><strong>Complaint Registered:</strong> ${complaint.id}</p>
      <p><strong>Complaint Date:</strong> ${complaint.complaintDate}</p>
      <p><strong>Department:</strong> ${complaint.department}</p>
      <p><strong>Officer Email:</strong> ${target.email}</p>
      <p><strong>Officer SMS:</strong> ${target.phone}</p>
      <div class="actions">
        <a class="btn btn-secondary" href="${emailLink}">Send Email Alert</a>
        <a class="btn btn-secondary" href="${smsLink}">Send SMS Alert</a>
      </div>
    `;

    if ("Notification" in window) {
      if (Notification.permission === "granted") {
        new Notification("New Complaint Routed", { body: `${complaint.id} -> ${complaint.department}` });
      } else if (Notification.permission !== "denied") {
        Notification.requestPermission();
      }
    }
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const payload = {
      id: complaintId(),
      citizenName: document.getElementById("citizenName").value.trim(),
      complaintDate: complaintDateInput.value,
      mobile: document.getElementById("mobile").value.trim(),
      email: document.getElementById("email").value.trim(),
      department: document.getElementById("department").value,
      soi: document.getElementById("soi").value.trim(),
      plaint: document.getElementById("plaint").value.trim(),
      status: "Pending",
      createdAt: new Date().toISOString()
    };

    if (!payload.department) {
      showStatus("error", "Please select department.");
      return;
    }
    if (!payload.complaintDate) {
      showStatus("error", "Please select complaint date.");
      return;
    }

    const all = getComplaints();
    all.unshift(payload);
    saveComplaints(all);
    showStatus("ok", `Complaint submitted successfully. ID: ${payload.id}. Routed to concerned officer.`);
    alertOfficer(payload);
    form.reset();
    complaintDateInput.value = todayDateString();
    window.dispatchEvent(new Event("storage"));
  });

  complaintDateInput.value = todayDateString();
})();
