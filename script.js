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

const parkingContainer = document.getElementById("parkingListContainer");

function renderTransportList(list) {
  if (!parkingContainer) return;
  parkingContainer.innerHTML = Array.isArray(list)
    ? list.map(item => `
        <div class="parking-item">
          <p class="parking-item-title">📍 ${item.name}</p>
          <p class="parking-item-addr">${item.address}</p>
          ${item.note ? `<p class="parking-item-note">${item.note}</p>` : ""}
        </div>
      `).join("")
    : "";
}

renderTransportList(INVITATION.parkingList);

// Cập nhật thông tin liên hệ từ content.js
const contactCaptionEl = document.getElementById("contactCaption");
if (contactCaptionEl && INVITATION.contactCaption) {
  contactCaptionEl.textContent = INVITATION.contactCaption;
}
const callMeBtn = document.getElementById("callMeBtn");
if (callMeBtn && INVITATION.myPhone) {
  callMeBtn.href = `tel:${INVITATION.myPhone}`;
  callMeBtn.textContent = `📞 Gọi mình: ${INVITATION.myPhone}`;
}
const callMomBtn = document.getElementById("callMomBtn");
if (callMomBtn && INVITATION.momPhone) {
  callMomBtn.href = `tel:${INVITATION.momPhone}`;
  callMomBtn.textContent = `📞 ${INVITATION.momLabel || "Mẹ"}: ${INVITATION.momPhone}`;
}

// Điều hướng 3 trang
const pages = {
  invite: document.getElementById("invitation"),
  map: document.getElementById("mapPage"),
  parking: document.getElementById("parkingPage")
};
const dots = {
  invite: document.getElementById("dotInvite"),
  map: document.getElementById("dotMap"),
  parking: document.getElementById("dotParking")
};

function showPage(which, transportMode) {
  Object.keys(pages).forEach(key => {
    const isTarget = key === which;
    pages[key].classList.toggle("active", isTarget);
    pages[key].setAttribute("aria-hidden", String(!isTarget));
    dots[key].classList.toggle("selected", isTarget);
  });

  if (which === "parking") {
    const isBook = transportMode === "book";
    const list = isBook ? INVITATION.gateList : INVITATION.parkingList;
    const badge = document.getElementById("modeBadge");
    const heading = document.getElementById("parkingHeading");
    const subCaption = document.getElementById("modeSubCaption");

    renderTransportList(list);

    if (isBook) {
      badge.textContent = "ĐI XE CÔNG NGHỆ / TAXI";
      heading.innerHTML = `${INVITATION.gateTitle || "CỔNG ĐÓN / TRẢ KHÁCH"}<br><span>& LIÊN HỆ</span>`;
      subCaption.textContent = INVITATION.ridePickupNote || "Chọn cổng phù hợp để đặt xe đến trường nhé.";
    } else {
      badge.textContent = "DI CHUYỂN BẰNG XE MÁY";
      heading.innerHTML = `${INVITATION.parkingTitle || "BÃI GIỮ XE MÁY"}<br><span>& LIÊN HỆ</span>`;
      subCaption.textContent = "Danh sách các bãi gửi xe gần trường để bạn thuận tiện gửi xe:";
    }
  }
}

document.getElementById("toMap").addEventListener("click", () => showPage("map"));
document.getElementById("backToInvite").addEventListener("click", () => showPage("invite"));
document.getElementById("btnMotorbike").addEventListener("click", () => showPage("parking", "motorbike"));
document.getElementById("btnBookRide").addEventListener("click", () => showPage("parking", "book"));
document.getElementById("backToMap").addEventListener("click", () => showPage("map"));
document.getElementById("backToInviteFromParking").addEventListener("click", () => showPage("invite"));

dots.invite.addEventListener("click", () => showPage("invite"));
dots.map.addEventListener("click", () => showPage("map"));
dots.parking.addEventListener("click", () => showPage("parking", "motorbike"));

const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
let isPlaying = false;

function updateMusicButton() {
  if (!musicToggle) return;
  musicToggle.textContent = isPlaying ? "♫ Đang phát" : "♪ Bật nhạc";
  musicToggle.classList.toggle("playing", isPlaying);
}

async function toggleMusic(forcePlay = false) {
  if (!bgMusic) return;
  try {
    if (!isPlaying || forcePlay) {
      await bgMusic.play();
      isPlaying = true;
    } else {
      bgMusic.pause();
      isPlaying = false;
    }
    updateMusicButton();
  } catch (err) {
    isPlaying = false;
    updateMusicButton();
  }
}

if (musicToggle) {
  musicToggle.addEventListener("click", () => toggleMusic(false));
}

// Tự động bật nhạc ở lần tương tác đầu tiên của khách nếu chưa bật
document.addEventListener("pointerdown", () => {
  if (!isPlaying && bgMusic) {
    toggleMusic(true);
  }
}, { once: true });
