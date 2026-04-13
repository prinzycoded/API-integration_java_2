const buttonsContainer = document.getElementById("buttons");
const postsContainer = document.getElementById("posts");

for (let i = 1; i <= 5; i++) {
  const button = document.createElement("button");
  button.textContent = `User ${i}`;

  button.className =
    "px-4 py-2 bg-gray-300 rounded hover:bg-gray-400";

  button.addEventListener("click", () => {
    setActiveButton(button);
    fetchPosts(i);
  });

  buttonsContainer.appendChild(button);
}


function fetchPosts(userId) {
  postsContainer.innerHTML = "<p>Loading...</p>";

  fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)
    .then((response) => response.json())
    .then((data) => {
      postsContainer.innerHTML = "";

      data.forEach((post) => {
        const li = document.createElement("li");
        li.textContent = post.title;
        li.className = "bg-white p-3 rounded shadow";

        postsContainer.appendChild(li);
      });
    })
    .catch(() => {
      postsContainer.innerHTML =
        '<p class="text-red-600">Failed to load posts</p>';
    });
}


function setActiveButton(activeBtn) {
  const allButtons = buttonsContainer.querySelectorAll("button");

  allButtons.forEach((btn) => {
    btn.classList.remove("bg-blue-500", "text-white");
    btn.classList.add("bg-gray-300");
  });

  activeBtn.classList.remove("bg-gray-300");
  activeBtn.classList.add("bg-blue-500", "text-white");
}