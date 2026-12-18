(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const STORAGE_KEY = "flowboard_tasks_v1";
  const USER_KEY = "flowboard_user_v1";
  const THEME_KEY = "flowboard_theme_v1";
  let tasks = loadTasks();
  let currentFilter = "all";
  let toastTimer;

  function loadTasks() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) { console.warn("Saved task data could not be read.", error); return []; }
  }
  function saveTasks() { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); }
  function notify(message) {
    const el = $("toast"); el.textContent = message; el.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
  }
  function safeText(value) {
    return String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  }
  function dateLabel(value) {
    if (!value) return "No due date";
    const date = new Date(value + "T00:00:00");
    return Number.isNaN(date.getTime()) ? "No due date" : "Due " + date.toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"});
  }
  function showApp(user) {
    $("authView").classList.add("hidden"); $("appView").classList.remove("hidden");
    $("sideName").textContent = user.name; $("avatar").textContent = user.name.charAt(0).toUpperCase();
    $("greeting").textContent = `Good day, ${user.name.split(" ")[0]}`;
    render();
  }
  $("authForm").addEventListener("submit", event => {
    event.preventDefault();
    const user = {name:$("userName").value.trim(), email:$("userEmail").value.trim()};
    if (!user.name || !user.email || $("userPassword").value.length < 4) return notify("Please complete all fields.");
    localStorage.setItem(USER_KEY, JSON.stringify(user)); showApp(user); notify("Welcome to FlowBoard!");
  });
  $("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem(USER_KEY); $("appView").classList.add("hidden"); $("authView").classList.remove("hidden"); $("userPassword").value = "";
  });

  function openDialog(task) {
    $("taskForm").reset();
    $("taskId").value = task?.id || "";
    $("dialogTitle").textContent = task ? "Edit task" : "Create a task";
    $("taskTitle").value = task?.title || "";
    $("taskDescription").value = task?.description || "";
    $("taskPriority").value = task?.priority || "Medium";
    $("taskDue").value = task?.due || "";
    $("taskStatus").value = task?.status || "active";
    $("taskDialog").showModal(); $("taskTitle").focus();
  }
  ["addTaskTop","emptyAdd"].forEach(id => $(id).addEventListener("click", () => openDialog()));
  $("closeDialog").addEventListener("click", () => $("taskDialog").close());
  $("cancelDialog").addEventListener("click", () => $("taskDialog").close());
  $("taskForm").addEventListener("submit", event => {
    event.preventDefault();
    const title = $("taskTitle").value.trim();
    if (!title) return notify("Task title is required.");
    const id = $("taskId").value;
    const existing = tasks.find(task => task.id === id);
    const task = {id:id || (crypto.randomUUID ? crypto.randomUUID() : String(Date.now())), title,
      description:$("taskDescription").value.trim(), priority:$("taskPriority").value,
      due:$("taskDue").value, status:$("taskStatus").value,
      createdAt:existing?.createdAt || new Date().toISOString(), updatedAt:new Date().toISOString()};
    if (existing) tasks = tasks.map(item => item.id === id ? task : item); else tasks.unshift(task);
    saveTasks(); $("taskDialog").close(); render(); notify(existing ? "Task updated." : "Task created.");
  });

  function visibleTasks() {
    const query = $("searchInput").value.trim().toLowerCase();
    const priority = $("priorityFilter").value;
    let result = tasks.filter(task => (currentFilter === "all" || task.status === currentFilter)
      && (priority === "all" || task.priority === priority)
      && (task.title.toLowerCase().includes(query) || task.description.toLowerCase().includes(query)));
    const sort = $("sortSelect").value;
    result.sort((a,b) => sort === "oldest" ? new Date(a.createdAt)-new Date(b.createdAt)
      : sort === "due" ? (a.due || "9999").localeCompare(b.due || "9999")
      : new Date(b.createdAt)-new Date(a.createdAt));
    return result;
  }
  function render() {
    const total = tasks.length, done = tasks.filter(t=>t.status==="completed").length, active = total-done;
    $("totalCount").textContent = total; $("activeCount").textContent = active; $("doneCount").textContent = done;
    $("progressPercent").textContent = total ? Math.round(done/total*100)+"%" : "0%";
    const filtered = visibleTasks();
    $("taskCountLabel").textContent = `${filtered.length} ${filtered.length===1?"task":"tasks"}`;
    $("taskList").innerHTML = filtered.map(task => `
      <article class="task-card">
        <div class="task-main">
          <input class="task-check" type="checkbox" data-action="toggle" data-id="${safeText(task.id)}" aria-label="Mark ${safeText(task.title)} complete" ${task.status==="completed"?"checked":""}>
          <div>
            <p class="task-title ${task.status==="completed"?"done":""}">${safeText(task.title)}</p>
            ${task.description?`<p class="task-desc">${safeText(task.description)}</p>`:""}
            <div class="task-meta"><span class="pill priority-${task.priority.toLowerCase()}">${safeText(task.priority)} priority</span><span class="pill status-pill">${task.status==="completed"?"Completed":"In progress"}</span><span>${safeText(dateLabel(task.due))}</span></div>
          </div>
        </div>
        <div class="task-actions"><button data-action="edit" data-id="${safeText(task.id)}" aria-label="Edit task">Edit</button><button data-action="delete" data-id="${safeText(task.id)}" aria-label="Delete task">Delete</button></div>
      </article>`).join("");
    $("emptyState").classList.toggle("hidden", filtered.length !== 0);
  }
  $("taskList").addEventListener("click", event => {
    const button = event.target.closest("button[data-action]"); if (!button) return;
    const task = tasks.find(t=>t.id===button.dataset.id); if (!task) return;
    if (button.dataset.action==="edit") openDialog(task);
    if (button.dataset.action==="delete") {
      if (confirm(`Delete "${task.title}"?`)) { tasks=tasks.filter(t=>t.id!==task.id); saveTasks(); render(); notify("Task deleted."); }
    }
  });
  $("taskList").addEventListener("change", event => {
    const checkbox = event.target.closest('input[data-action="toggle"]'); if (!checkbox) return;
    tasks=tasks.map(t=>t.id===checkbox.dataset.id?{...t,status:checkbox.checked?"completed":"active",updatedAt:new Date().toISOString()}:t);
    saveTasks(); render(); notify("Task status updated.");
  });
  ["searchInput","priorityFilter","sortSelect"].forEach(id => $(id).addEventListener(id==="searchInput"?"input":"change", render));
  document.querySelectorAll(".nav-item[data-filter]").forEach(button => button.addEventListener("click", () => {
    currentFilter=button.dataset.filter;
    document.querySelectorAll(".nav-item[data-filter]").forEach(item=>item.classList.toggle("active",item===button));
    render();
  }));
  $("themeBtn").addEventListener("click", () => {
    document.body.classList.toggle("dark"); localStorage.setItem(THEME_KEY,document.body.classList.contains("dark")?"dark":"light");
  });
  if (localStorage.getItem(THEME_KEY)==="dark") document.body.classList.add("dark");
  try { const user=JSON.parse(localStorage.getItem(USER_KEY)||"null"); if(user?.name&&user?.email) showApp(user); } catch(error) { localStorage.removeItem(USER_KEY); }
})();