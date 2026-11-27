// وظائف التنقل والأزرار في الموقع
const tabs = document.querySelectorAll(".tab");
const pages = document.querySelectorAll(".page");
const notice = document.getElementById("notice");

function showPage(name) {
  pages.forEach(page => page.classList.remove("show"));
  document.getElementById(`page-${name}`).classList.add("show");
  tabs.forEach(tab => tab.classList.toggle("active", tab.dataset.page === name));
  notice.textContent = "";
}
tabs.forEach(tab => tab.addEventListener("click", () => showPage(tab.dataset.page)));
document.querySelectorAll("[data-go]").forEach(button =>
  button.addEventListener("click", () => showPage(button.dataset.go))
);
document.getElementById("about-button").addEventListener("click", () => {
  notice.textContent = "ممتاز! زر صفحة من نحن يعمل بنجاح.";
});
document.getElementById("contact-form").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("visitor-name").value.trim();
  notice.textContent = name ? `أهلاً ${name}! النموذج التجريبي يعمل.` : "اكتب اسمك أولاً.";
});