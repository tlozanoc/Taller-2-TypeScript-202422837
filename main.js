import { series } from "./data.js";
import { Serie } from "./Serie.js";
const tableBody = document.querySelector("#series-table tbody");
const averageText = document.getElementById("average");
const detail = document.getElementById("detail");
let totalSeasons = 0;
series.forEach((serie) => {
    const row = document.createElement("tr");
    row.innerHTML = `
        <td>${serie.id}</td>
        <td class="text-primary" style="cursor:pointer">${serie.name}</td>
        <td>${serie.channel}</td>
        <td>${serie.seasons}</td>
    `;
    row.addEventListener("click", () => showDetail(serie));
    tableBody.appendChild(row);
    totalSeasons += serie.seasons;
});
const average = totalSeasons / series.length;
averageText.innerText = `Seasons average: ${average}`;
function showDetail(serie) {
    detail.innerHTML = `
        <div class="card">
            <img class="card-img-top" src="${serie.image}" alt="${serie.name}">
            <div class="card-body">
                <h5 class="card-title">${serie.name}</h5>
                <p class="card-text">${serie.description}</p>
                <a href="${serie.link}" target="_blank">${serie.link}</a>
            </div>
        </div>
    `;
}
//# sourceMappingURL=main.js.map