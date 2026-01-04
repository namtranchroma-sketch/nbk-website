/* ================= DARK / LIGHT ================= */
function toggleMode(){
  document.body.classList.toggle("light");
}

/* ================= REVEAL ================= */
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting) e.target.classList.add('active');
  });
},{threshold:0.15});
reveals.forEach(r=>observer.observe(r));

/* ================= ADMIN ================= */
const ADMIN_PASSWORD = "hutaro26";
let isAdmin = localStorage.getItem("nbk_admin") === "true";

/* ================= COMMENT ================= */
const form = document.getElementById("commentForm");
const list = document.getElementById("commentList");
let lastCommentTime = 0;

function loadComments(){
  document.getElementById("adminBadge").style.display = isAdmin ? "block" : "none";
  list.innerHTML = "";

  const comments = JSON.parse(localStorage.getItem("nbk_comments")) || [];

  comments.forEach((c,i)=>{
    const div = document.createElement("div");
    div.className = "comment-item";

    div.innerHTML = `
      <strong>${c.name}</strong>
      <p>${c.text}</p>
      <div class="comment-meta">
        <span>${c.time}</span>
        <div>
          <button onclick="likeComment(${i})">👍 ${c.likes}</button>
          ${isAdmin ? `<button onclick="deleteComment(${i})">🗑️</button>` : ""}
        </div>
      </div>
    `;

    list.appendChild(div);
  });
}

form.addEventListener("submit", e=>{
  e.preventDefault();

  const now = Date.now();
  if(now - lastCommentTime < 30000){
    alert("Vui lòng chờ 30 giây trước khi gửi bình luận tiếp theo.");
    return;
  }

  const name = document.getElementById("name").value.trim();
  const text = document.getElementById("comment").value.trim();

  if(!name || !text) return;

  if(text.length > 300){
    alert("Bình luận tối đa 300 ký tự.");
    return;
  }

  const comments = JSON.parse(localStorage.getItem("nbk_comments")) || [];
  comments.unshift({
    name,
    text,
    time: new Date().toLocaleString("vi-VN"),
    likes: 0
  });

  localStorage.setItem("nbk_comments", JSON.stringify(comments));
  lastCommentTime = now;
  form.reset();
  loadComments();
});

function likeComment(i){
  const comments = JSON.parse(localStorage.getItem("nbk_comments")) || [];
  comments[i].likes++;
  localStorage.setItem("nbk_comments", JSON.stringify(comments));
  loadComments();
}

function deleteComment(i){
  if(!isAdmin){
    alert("Chỉ quản trị viên mới có quyền xóa!");
    return;
  }
  const comments = JSON.parse(localStorage.getItem("nbk_comments")) || [];
  comments.splice(i,1);
  localStorage.setItem("nbk_comments", JSON.stringify(comments));
  loadComments();
}

function openAdminLogin(){
  const pass = prompt("Nhập mật khẩu quản trị:");
  if(pass === ADMIN_PASSWORD){
    isAdmin = true;
    localStorage.setItem("nbk_admin","true");
    alert("Đã bật Admin Mode");
    loadComments();
  }else{
    alert("Sai mật khẩu!");
  }
}

function logoutAdmin(){
  isAdmin = false;
  localStorage.removeItem("nbk_admin");
  alert("Đã thoát Admin Mode");
  loadComments();
}

loadComments();

/* ================= CREDIT ================= */
const creditWrap = document.querySelector('.credit-wrapper');
const creditToggle = document.querySelector('.credit-toggle');

creditToggle.onclick = () => {
  creditWrap.classList.toggle('active');
};

