import { getSavedServerUrl, saveServerUrl, requestApi } from "./api.js";

const urlInput = document.getElementById("server-url");
const statusEl = document.getElementById("server-status");
const listEl = document.getElementById("movies-list");
const winnerEl = document.getElementById("winner-box");

urlInput.value = getSavedServerUrl();

async function checkAndLoad() {
  try {
    await requestApi("/health");
    statusEl.textContent = "Сервер доступен";
    statusEl.style.color = "#15803d";
    await loadMovies();
  } catch (err) {
    statusEl.textContent = "Нет связи с сервером";
    statusEl.style.color = "#dc2626";
    listEl.innerHTML = `<p>${err.message}</p>`;
  }
}

async function loadMovies() {
  const movies = await requestApi("/movies");
  if (!movies.length) {
    listEl.innerHTML = "<p>Список пуст</p>";
    winnerEl.textContent = "";
    return;
  }
  const maxVotes = Math.max(...movies.map((m) => m.votes));
  const leaders = movies.filter((m) => m.votes === maxVotes).map((m) => m.title);
  winnerEl.textContent = maxVotes > 0 ? `Лидер (${maxVotes} гол.): ${leaders.join(", ")}` : "";

  listEl.innerHTML = movies.map((m) => `
    <div class="movie">
      <div>
        <strong>${m.title}</strong> (${m.year}, ${m.genre}) — <b>Голосов: ${m.votes}</b>
      </div>
      <div class="row">
        <button data-vote="${m.id}">Голосовать</button>
        <button class="danger" data-del="${m.id}">Удалить</button>
      </div>
    </div>
  `).join("");
}

document.getElementById("save-url-btn").addEventListener("click", () => {
  urlInput.value = saveServerUrl(urlInput.value);
  checkAndLoad();
});

document.getElementById("add-movie-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  try {
    await requestApi("/movies", {
      method: "POST",
      body: JSON.stringify({
        title: document.getElementById("movie-title").value,
        year: Number(document.getElementById("movie-year").value),
        genre: document.getElementById("movie-genre").value
      })
    });
    e.target.reset();
    await loadMovies();
  } catch (err) {
    alert(err.message);
  }
});

listEl.addEventListener("click", async (e) => {
  const voteId = e.target.dataset.vote;
  const delId = e.target.dataset.del;
  if (voteId) {
    const voter = prompt("Введите ваше имя для голосования:");
    if (!voter) return;
    try {
      await requestApi(`/movies/${voteId}/vote`, {
        method: "POST",
        body: JSON.stringify({ voter_name: voter })
      });
      await loadMovies();
    } catch (err) {
      alert(err.message);
    }
  }
  if (delId) {
    await requestApi(`/movies/${delId}`, { method: "DELETE" });
    await loadMovies();
  }
});

checkAndLoad();
