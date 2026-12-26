// Upload button on the Projects page.
// It is hidden from visitors. It shows only when you open the website with #upload
// Nobody can save anything without your GitHub access key.
(() => {
  const page = window.projectPage;
  const canSave = location.hostname.endsWith("github.io") || location.protocol === "file:" || ["localhost", "127.0.0.1"].includes(location.hostname);
  const user = SITE.github.replace(/\/+$/, "").split("/").pop();
  const websiteRepo = `${user}/${user}.github.io`;
  const MAX_MB = 20;
  if (!page) return;

  const box = document.createElement("dialog");
  box.innerHTML = `
    <h2>Upload a project</h2>
    <form id="uploadForm">
      <div class="tabs">
        <button type="button" data-from="computer" aria-pressed="true">From my computer</button>
        <button type="button" data-from="github" aria-pressed="false">From GitHub</button>
      </div>
      <div id="fromGithub" hidden>
        <label>GitHub project link <input id="upRepo" placeholder="https://github.com/${user}/sales-dashboard"></label>
        <p style="margin-top:10px"><button type="button" class="btn line" id="upFetch">Get details</button></p>
      </div>
      <label>Project name <input id="upTitle" required maxlength="80"></label>
      <label>Category <select id="upType">${page.TYPES.map(t => `<option>${t}</option>`).join("")}</select></label>
      <label>Short description <textarea id="upText" rows="3" required maxlength="400"></textarea></label>
      <label>Tools used (optional) <input id="upTools" maxlength="120"></label>
      <label id="fileRow">Project file <input id="upFile" type="file" accept=".xlsx,.xls,.xlsm,.csv,.pbix,.sql,.py,.ipynb,.pdf,.zip,.docx,.pptx,.png,.jpg,.jpeg"></label>
      <label>Screenshot (optional) <input id="upImage" type="file" accept="image/png,image/jpeg,image/webp"></label>
      ${canSave ? `
      <div class="key">
        <label>GitHub access key <input id="upKey" type="password" autocomplete="off"></label>
        <p class="help">Only you should have this key. It is not stored and is cleared when you close or refresh the page.</p>
      </div>` : `<p class="help">This is the preview. The card will show here until you refresh. Saving works on your real website.</p>`}
      <p id="upNote" role="status"></p>
      <div class="row">
        <button class="btn" id="upSave">${canSave ? "Upload project" : "Show card in preview"}</button>
        <button type="button" class="btn line" id="upClose">Close</button>
      </div>
    </form>`;
  const ask = document.createElement("dialog");
  ask.innerHTML = `
    <h2>Delete this project?</h2>
    <form id="deleteForm">
      <p id="delText"></p>
      ${canSave ? `<label>GitHub access key <input id="delKey" type="password" autocomplete="off"></label>` : ""}
      <p id="delNote" role="status"></p>
      <div class="row">
        <button class="btn delete" id="delYes">Delete</button>
        <button type="button" class="btn line" id="delNo">Cancel</button>
      </div>
    </form>`;
  document.body.append(box, ask);

  const $ = id => document.getElementById(id);
  const say = text => { $("upNote").textContent = text; };
  let from = "computer";

  function showButton() {
    const show = checkOwner();
    $("uploadButton").innerHTML = show ? `<button type="button" class="btn line">+ Upload project</button>` : "";
    page.owner = show;
    page.refresh();
  }
  showButton();
  addEventListener("hashchange", showButton);
  $("uploadButton").addEventListener("click", e => { if (e.target.closest("button")) { say(""); box.showModal(); } });
  $("upClose").addEventListener("click", () => box.close());

  box.querySelectorAll("[data-from]").forEach(btn => btn.addEventListener("click", () => {
    from = btn.dataset.from;
    box.querySelectorAll("[data-from]").forEach(b => b.setAttribute("aria-pressed", b === btn));
    $("fromGithub").hidden = from !== "github";
    $("fileRow").hidden = from !== "computer";
    say("");
  }));

  // Reads owner/name from a GitHub link
  const repoName = () => {
    const m = $("upRepo").value.trim().match(/^(?:https?:\/\/)?(?:www\.)?github\.com\/([\w.-]+)\/([\w.-]+)/i);
    return m ? `${m[1]}/${m[2].replace(/\.git$/, "")}` : "";
  };

  let found = null;
  $("upFetch").addEventListener("click", async () => {
    const name = repoName();
    if (!name) return say("Please paste a full link, such as https://github.com/name/project");
    say("Getting details...");
    try {
      const res = await fetch(`https://api.github.com/repos/${name}`);
      if (!res.ok) return say("This project was not found. Check the link, and that the project is public.");
      found = page.fromGitHub(await res.json());
      $("upTitle").value = found.title;
      $("upText").value = found.description;
      if (page.TYPES.includes(found.type)) $("upType").value = found.type;
      say("Details added. Please check them.");
    } catch {
      say("GitHub cannot be reached from here. Please fill in the details yourself.");
    }
  });

  // ----- Saving to the website's GitHub repository -----
  const toBase64 = blob => new Promise((done, fail) => {
    const reader = new FileReader();
    reader.onload = () => done(reader.result.split(",")[1] || "");
    reader.onerror = fail;
    reader.readAsDataURL(blob);
  });

  async function api(path, key, body, method = body ? "PUT" : "GET") {
    const res = await fetch(`https://api.github.com/repos/${websiteRepo}/contents/${path}`, {
      method,
      cache: "no-store",
      headers: { Authorization: `Bearer ${key}`, Accept: "application/vnd.github+json" },
      body: body && JSON.stringify(body)
    });
    if (res.status === 404 && !body) return null;
    if (res.status === 401) throw new Error("The access key is wrong or has expired.");
    if (res.status === 403 || res.status === 404) throw new Error(`The key cannot change ${websiteRepo}. Check that the repository exists and the key has Contents: Read and write.`);
    if (!res.ok) throw new Error(`GitHub did not accept the upload (error ${res.status}). Please try again.`);
    return res.json();
  }

  async function saveFile(file, name, key) {
    const ending = (file.name.match(/\.\w+$/) || [""])[0].toLowerCase();
    const path = `assets/projects/${name}${ending}`;
    await api(path, key, { message: `Add ${name}${ending}`, content: await toBase64(file) });
    return path;
  }

  // Reads projects.json, changes the list and saves it again
  async function changeList(key, message, change) {
    const old = await api("projects.json", key);
    let list = [];
    if (old) {
      const bytes = Uint8Array.from(atob(old.content.replace(/\s/g, "")), c => c.charCodeAt(0));
      list = JSON.parse(new TextDecoder().decode(bytes));
    }
    const content = await toBase64(new Blob([JSON.stringify(change(list), null, 2)]));
    await api("projects.json", key, { message, content, ...(old && { sha: old.sha }) });
  }

  // Removes a project from the list, then deletes its files
  async function deleteProject(id, key) {
    let gone = null;
    await changeList(key, "Delete a project", list => {
      gone = list.find(p => p.id === id);
      return list.filter(p => p.id !== id);
    });
    for (const path of gone ? [gone.view, gone.image] : []) {
      if (!/^assets\/projects\//.test(path || "")) continue;
      const file = await api(path, key);
      if (file) await api(path, key, { message: "Delete a project file", sha: file.sha }, "DELETE");
    }
  }

  // The preview cannot download files, so it says so instead of opening an empty page
  if (!canSave) $("projectList").addEventListener("click", e => {
    const btn = e.target.closest("a[download]");
    if (!btn) return;
    e.preventDefault();
    btn.textContent = "Works on live website";
    setTimeout(() => { btn.textContent = "Download File"; }, 2500);
  });

  let deleting = "";
  $("projectList").addEventListener("click", e => {
    const btn = e.target.closest("[data-delete]");
    if (!btn) return;
    deleting = btn.dataset.delete;
    $("delText").textContent = `"${page.find(deleting)?.title}" and its files will be removed from your website.`;
    $("delNote").textContent = "";
    if (canSave && $("upKey").value) $("delKey").value = $("upKey").value;
    ask.showModal();
  });
  $("delNo").addEventListener("click", () => ask.close());
  $("deleteForm").addEventListener("submit", async e => {
    e.preventDefault();
    const key = canSave ? $("delKey").value.trim() : "";
    if (canSave && !key) { $("delNote").textContent = "Please enter your GitHub access key."; return; }
    $("delYes").disabled = true;
    try {
      if (canSave) {
        $("delNote").textContent = "Deleting...";
        await deleteProject(deleting, key);
      }
      page.remove(deleting);
      ask.close();
    } catch (error) {
      $("delNote").textContent = error.message === "Failed to fetch" ? "GitHub could not be reached. Please try again." : error.message;
    }
    $("delYes").disabled = false;
  });

  $("uploadForm").addEventListener("submit", async e => {
    e.preventDefault();
    const file = from === "computer" ? $("upFile").files[0] : null;
    const image = $("upImage").files[0];
    const repo = from === "github" ? repoName() : "";
    const key = canSave ? $("upKey").value.trim() : "";
    if (from === "computer" && !file) return say("Please choose a project file.");
    if (from === "github" && !repo) return say("Please paste your GitHub project link.");
    if ([file, image].some(f => f && f.size > MAX_MB * 1048576)) return say(`Each file must be smaller than ${MAX_MB} MB.`);
    if (canSave && !key) return say("Please enter your GitHub access key.");

    const link = repo ? `https://github.com/${repo}` : "";
    const same = found && found.repo.toLowerCase() === link.toLowerCase() ? found : null;
    const project = {
      id: String(Date.now()), type: $("upType").value, title: $("upTitle").value.trim(), description: $("upText").value.trim(),
      tools: $("upTools").value.trim(), image: same ? same.image : "", view: same ? same.view : "", repo: link
    };
    $("upSave").disabled = true;
    try {
      if (canSave) {
        say("Uploading. Please keep this page open...");
        const slug = project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "project";
        const name = `${slug}-${project.id}`;
        if (file) project.view = await saveFile(file, name, key);
        if (image) project.image = await saveFile(image, `${name}-screenshot`, key);
        await changeList(key, `Add project: ${project.title}`, list => [project, ...list]);
      }
      page.add({
        ...project, file: file ? file.name : "",
        view: file ? URL.createObjectURL(file) : project.view,
        image: image ? URL.createObjectURL(image) : project.image
      });
      const saved = $("upKey") ? $("upKey").value : "";
      $("uploadForm").reset();
      if (saved) $("upKey").value = saved; // so you can upload another one
      found = null;
      say(canSave ? "Saved. It will be on your website for everyone in 1 to 2 minutes." : "Card added to this preview only. It is not saved.");
    } catch (error) {
      say(error.message === "Failed to fetch" ? "GitHub could not be reached, so nothing was saved. Check your internet and try again." : error.message);
    }
    $("upSave").disabled = false;
  });
})();
