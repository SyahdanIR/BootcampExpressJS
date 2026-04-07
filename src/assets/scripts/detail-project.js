// 1. Ambil ID dari URL
const urlParams = new URLSearchParams(window.location.search);
const projectId = Number(urlParams.get("id"));

// 2. Ambil data dari localStorage
const projects = JSON.parse(localStorage.getItem("projects")) || [];

// 3. Cari project berdasarkan id
const project = projects.find((p) => p.id === projectId);

// 4. Jika project tidak ditemukan
if (!project) {
  alert("Project tidak ditemukan");
  window.location.href = "myProject.html";
}

// 5. Masukkan data ke HTML
document.getElementById("projectTitle").innerText = project.projectName;

const techList = document.getElementById("techList");
techList.innerHTML = "";
project.technologies.forEach((tech) => {
  techList.innerHTML += `
    <span class="badge bg-dark me-2 mb-2">${tech}</span>
  `;
});

document.getElementById("projectDate").innerHTML = `
  <i class="fa-regular fa-calendar-days me-2"></i>
  ${project.startDate} - ${project.endDate}
`;

document.getElementById("projectDescription").innerText = project.description;

// (optional) image default
document.getElementById("projectImage").src =
  "https://images.unsplash.com/photo-1517694712202-14dd9538aa97";