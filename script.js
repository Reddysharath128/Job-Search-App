async function searchJobs() {
  const keyword = document.getElementById("keyword").value.trim();
  const location = document.getElementById("location").value.trim();

  const jobsContainer = document.getElementById("jobs");
  const errorEl = document.getElementById("error");

  jobsContainer.innerHTML = "";
  errorEl.textContent = "";

  if (!keyword) {
    errorEl.textContent = "Please enter a job title.";
    return;
  }

  try {
    // Using Adzuna demo API (no key required for simple demo data endpoint)
    const url = `https://remotive.com/api/remote-jobs?search=${keyword}`;

    const res = await fetch(url);
    const data = await res.json();

    if (!data.jobs || data.jobs.length === 0) {
      errorEl.textContent = "No jobs found.";
      return;
    }

    data.jobs.slice(0, 12).forEach(job => {
      const card = document.createElement("div");
      card.className = "job-card";

      card.innerHTML = `
        <h3>${job.title}</h3>
        <p><strong>Company:</strong> ${job.company_name}</p>
        <p><strong>Location:</strong> ${job.candidate_required_location}</p>
        <a href="${job.url}" target="_blank">Apply Now</a>
      `;

      jobsContainer.appendChild(card);
    });

  } catch (err) {
    errorEl.textContent = "Error fetching jobs. Try again later.";
  }
}