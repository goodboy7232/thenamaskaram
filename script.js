const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const opened = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(opened));
  });
  document.querySelectorAll(".nav a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const galleryImages = [
  { src: "assets/gallery/custom-tshirt-colours-kota.jpg", alt: "Colour options for custom printed T-shirts in Kota" },
  { src: "assets/gallery/school-logo-tshirt-printing-kota.jpg", alt: "Custom printed white T-shirt with a school or organisation logo" },
  { src: "assets/gallery/custom-printed-backpack-kota.jpg", alt: "Custom printed backpack with a personalised logo" },
  { src: "assets/gallery/custom-backpack-merchandise-kota.jpg", alt: "Custom backpacks prepared as branded merchandise" },
  { src: "assets/gallery/logo-backpack-printing-kota.jpg", alt: "Personalised logo printed on a backpack" },
  { src: "assets/gallery/custom-apparel-design-kota.jpg", alt: "Custom apparel design sample from The Namaskaram" },
  { src: "assets/gallery/custom-printed-umbrella-kota.jpg", alt: "Red and white custom printed umbrella" },
  { src: "assets/gallery/saffron-scarf-printing-kota.jpg", alt: "Saffron-coloured printed scarf merchandise" },
  { src: "assets/gallery/campaign-tshirt-printing-kota.jpg", alt: "Custom campaign message printed on a T-shirt" },
  { src: "assets/gallery/religious-flag-printing-kota.jpg", alt: "Colourful religious flags and printed fabric merchandise" },
  { src: "assets/gallery/custom-blue-tshirt-kota.jpg", alt: "Blue custom printed T-shirt" },
  { src: "assets/gallery/custom-umbrella-printing-kota.jpg", alt: "Custom colour-block umbrella made for an event" },
  { src: "assets/gallery/bulk-tshirt-colours-kota.jpg", alt: "Selection of colours for bulk custom T-shirt orders" },
  { src: "assets/gallery/custom-clothing-colours-kota.jpg", alt: "Assorted colour choices for custom clothing" },
  { src: "assets/gallery/school-uniform-tshirt-printing-kota.jpg", alt: "Red school uniform T-shirt with printed school name" },
  { src: "assets/gallery/custom-safety-vest-orange-kota.jpg", alt: "Orange high-visibility safety vest" },
  { src: "assets/gallery/custom-safety-vest-yellow-kota.jpg", alt: "Yellow high-visibility safety vest" },
  { src: "assets/gallery/custom-graphic-tshirt-yellow-kota.jpg", alt: "Yellow T-shirt with a custom graphic print" },
  { src: "assets/gallery/custom-printed-caps-kota.jpg", alt: "Custom cap colour options for teams and events" },
  { src: "assets/gallery/corporate-logo-polo-shirt-kota.jpg", alt: "Black polo shirt with embroidered company logo" },
  { src: "assets/gallery/personalised-photo-mug-kota.jpg", alt: "Personalised ceramic mug printed with a gift design" },
  { src: "assets/gallery/custom-artwork-print-kota.jpg", alt: "Custom artwork prepared for printed merchandise" },
  { src: "assets/gallery/custom-printed-tshirt-white-kota.jpg", alt: "White T-shirt with a custom printed design" },
  { src: "assets/gallery/promotional-water-bottles-kota.jpg", alt: "Bulk promotional water bottles in assorted colours" },
  { src: "assets/gallery/festival-tshirt-printing-kota.jpg", alt: "White T-shirt with a festival-themed custom print" },
  { src: "assets/gallery/personalised-gift-box-kota.jpg", alt: "Personalised gift item prepared for a special occasion" },
  { src: "assets/gallery/custom-printed-scarf-kota.jpg", alt: "Custom printed saffron scarf merchandise" },
  { src: "assets/gallery/custom-mug-printing-kota.jpg", alt: "Custom printed mugs displayed together for an order" },
  { src: "assets/gallery/event-scarf-printing-kota.jpg", alt: "Printed scarf prepared for an event or campaign" },
  { src: "assets/gallery/custom-logo-tshirt-black-kota.jpg", alt: "Black T-shirt with a custom logo print" },
  { src: "assets/gallery/custom-branded-pens-kota.jpg", alt: "Custom branded pens with printed logos" },
  { src: "assets/gallery/custom-logo-mug-kota.jpg", alt: "White ceramic mug with a custom logo print" },
  { src: "assets/gallery/promotional-pen-printing-kota.jpg", alt: "Promotional pens printed with custom branding" },
  { src: "assets/gallery/custom-printed-pens-kota.jpg", alt: "Custom printed pens arranged for a bulk order" }
];
const galleryGrid = document.getElementById("galleryGrid");
if (galleryGrid && galleryImages.length) {
  galleryGrid.innerHTML = "";
  galleryImages.forEach(({ src, alt }) => {
    const image = document.createElement("img");
    image.className = "gallery-item";
    image.src = src;
    image.alt = alt;
    image.width = 640;
    image.height = 480;
    image.loading = "lazy";
    image.decoding = "async";
    galleryGrid.appendChild(image);
  });
}

// FRONTEND-ONLY FORM: configure FormSubmit in README.md before using.
// This sends the form to the business email after FormSubmit activation.
const form = document.getElementById("contactForm");
if (form) form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const status = document.getElementById("formStatus");
  const endpoint = "https://formsubmit.co/ajax/thenamaskaram@gmail.com";
  status.textContent = "Sending your enquiry...";
  const data = Object.fromEntries(new FormData(form).entries());
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        ...data,
        _subject: "New website enquiry — The Namaskaram",
        _template: "table"
      })
    });
    const result = await response.json();
    if (!response.ok || result.success === "false") throw new Error("Email service did not accept the form.");
    status.textContent = "Thank you! Your enquiry has been submitted.";
    form.reset();
  } catch (error) {
    status.textContent = "Could not send right now. Please email or WhatsApp us directly.";
  }
});
