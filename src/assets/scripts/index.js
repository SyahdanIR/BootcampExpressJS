// ambil variabel
const projectData = document.getElementById("projectData");
const projectList = document.getElementById("projectList");

// buat penyimpanan sementara
let projects = []; //tampung data user

//ambil data dari local storage
const savedProjects = localStorage.getItem("projects");
if (savedProjects) {
  projects = JSON.parse(savedProjects);

  //agar id tetap lanjut
  projectId = projects.length > 0 ? projects[projects.length - 1].id + 1 : 1;
  renderProjects();
}
//save data ke local storage
function submitProject() {
  localStorage.setItem("projects", JSON.stringify(projects));
}
//delete project
function deleteProject(id) {
  const confirmDelete = confirm("Yakin mau hapus project ini?");
  if (!confirmDelete) return;

  projects = projects.filter((project) => project.id !== id);

  // update localStorage
  localStorage.setItem("projects", JSON.stringify(projects));

  // render ulang
  renderProjects();
}

//event submit form
projectData.addEventListener("submit", function (e) {
  e.preventDefault();

  let projectName = document.getElementById("projectName").value;
  let startDate = document.getElementById("startDate").value;
  let endDate = document.getElementById("endDate").value;
  let description = document.getElementById("description").value;
  let technologies = [];
  if (document.getElementById("nodejs").checked) {
    technologies.push("Node JS");
  }
  if (document.getElementById("reactjs").checked) {
    technologies.push("React JS");
  }
  if (document.getElementById("nextjs").checked) {
    technologies.push("Next JS");
  }
  if (document.getElementById("typescript").checked) {
    technologies.push("TypeScript");
  }

  const project = {
    id: Date.now(),
    projectName,
    startDate,
    endDate,
    description,
    technologies,
  };

  projects.push(project);
  console.log(projects);

  //save ke local storage
  submitProject();

  renderProjects();

  //reset form
  projectData.reset();
  document.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
    cb.checked = false;
  });
});

// render list project
function renderProjects() {
  projectList.innerHTML = projects
    .map((project) => {
      return `
      <div class="card" style="width: 18rem">
        <div class="card-body">
          <h5 class="card-title">${project.projectName}</h5>
          <h6 class="card-subtitle mb-2 text-body-secondary">
            ${project.startDate} - ${project.endDate}
          </h6>
          <p class="card-text">
            ${project.description}
          </p>
          <div class="d-flex gap-2">
            <a href="#" class="btn btn-primary">Edit</a>
            <button class="btn btn-danger" onclick="deleteProject(${project.id})">Delete</button>
            <a href="detail-project.html?id=${project.id}" class="btn btn-info">More</a>
          </div>
        </div>
      </div>
      `;
    })
    .join("");
}