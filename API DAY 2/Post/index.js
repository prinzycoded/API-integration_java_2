const form = document.getElementById("postForm");
const titleInput = document.getElementById("title");
const bodyInput = document.getElementById("body");
const message = document.getElementById("message");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = titleInput.value.trim();
  const body = bodyInput.value.trim();

  if (!title || !body) {
    message.innerHTML =
      '<p class="bg-red-100 text-red-700 p-3 rounded">All fields are required</p>';
    return;
  }


  message.innerHTML =
    '<p class="bg-gray-100 text-gray-700 p-3 rounded">Publishing...</p>';

  fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      title: title,
      body: body,
      userId: 1
    })
  })
    .then((res) => res.json())
    .then((data) => {
      // Success message with returned data
      message.innerHTML = `
        <div class="bg-green-100 text-green-700 p-4 rounded">
          <p><strong>Post Created Successfully!</strong></p>
          <p><strong>ID:</strong> ${data.id}</p>
          <p><strong>Title:</strong> ${data.title}</p>
          <p><strong>Body:</strong> ${data.body}</p>
        </div>
      `;

      // Clear form
      form.reset();
    })
    .catch(() => {
      message.innerHTML =
        '<p class="bg-red-100 text-red-700 p-3 rounded">Failed to publish post</p>';
    });
});