async function search() {
  const query = document.getElementById("searchBox").value;

  const res = await fetch(`http://localhost:5000/api/search?q=${query}`);
  const data = await res.json();

  let html = `<h3>${data.aiAnswer}</h3>`;

  data.results.forEach(r => {
    html += `<p><a href="${r.link}" target="_blank">${r.title}</a></p>`;
  });

  document.getElementById("results").innerHTML = html;
}