document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "×" : "☰";
    });
  }

  const search = document.getElementById("serviceSearch");
  const groups = [...document.querySelectorAll(".service-group")];
  const noResults = document.getElementById("noResults");
  if (search) {
    search.addEventListener("input", () => {
      const query = search.value.trim().toLowerCase();
      let visible = 0;
      groups.forEach(group => {
        const match = group.textContent.toLowerCase().includes(query);
        group.hidden = !match;
        if (match) visible++;
      });
      if (noResults) noResults.hidden = visible !== 0;
    });
  }

  const form = document.getElementById("enquiryForm");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const body = [
        "Hello S. Goldar and Associates,",
        "",
        "I would like to make an enquiry.",
        `Name: ${data.get("name")}`,
        `Phone: ${data.get("phone")}`,
        `Email: ${data.get("email") || "Not provided"}`,
        `Service: ${data.get("service")}`,
        `Requirement: ${data.get("message") || "Not provided"}`,
        "",
        "Please let me know the next steps."
      ].join("\\n");
      window.location.href = `mailto:surajit.goldar9007@gmail.com?subject=${encodeURIComponent("Website enquiry - S. Goldar and Associates")}&body=${encodeURIComponent(body)}`;
    });
  }
});
