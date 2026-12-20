const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
document.querySelectorAll(".nav a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("enquiryForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = data.get("name").trim();
  const phone = data.get("phone").trim();
  if (!/^[0-9]{10}$/.test(phone)) { alert("Please enter a valid 10-digit mobile number."); return; }
  const message = ["Hello Shreeji Developers,", `Name: ${name}`, `Mobile: ${phone}`, `Interested In: ${data.get("interest")}`, `Message: ${data.get("message") || "I would like more information."}`].join("\n");
  window.open(`https://wa.me/916354970721?text=${encodeURIComponent(message)}`, "_blank");
});