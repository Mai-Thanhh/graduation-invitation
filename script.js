// Lấy tên người nhận từ đường link, ví dụ: ?to=Minh%20Anh
const recipientParams = new URLSearchParams(window.location.search);
const recipientName = (recipientParams.get("to") || "").trim();
const recipientEl = document.getElementById("recipientName");
if (recipientEl) recipientEl.textContent = recipientName || "Quý bạn";

const fields = ["graduateName","graduateMajor","eventDate","eventTime","eventVenue","schoolName","schoolAddress"];
fields.forEach(id => {
  const el = document.getElementById(id);
  if (el && INVITATION[id]) el.textContent = INVITATION[id];
});
document.getElementById("yearLabel").textContent = INVITATION.year || "2026";

const invite = document.getElementById("invitation");
const map = document.getElementById("mapPage");
const dotInvite = document.getElementById("dotInvite");
const dotMap = document.getElementById("dotMap");

function showPage(which) {
  const showMap = which === "map";
  invite.classList.toggle("active", !showMap);
  map.classList.toggle("active", showMap);
  invite.setAttribute("aria-hidden", String(showMap));
  map.setAttribute("aria-hidden", String(!showMap));
  dotInvite.classList.toggle("selected", !showMap);
  dotMap.classList.toggle("selected", showMap);
}
document.getElementById("toMap").addEventListener("click", () => showPage("map"));
document.getElementById("backToInvite").addEventListener("click", () => showPage("invite"));
dotInvite.addEventListener("click", () => showPage("invite"));
dotMap.addEventListener("click", () => showPage("map"));
