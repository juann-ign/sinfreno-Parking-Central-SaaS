// Read-only deployment gate. Run against the exact commit to be deployed.
const repo = "juann-ign/sinfreno-Parking-Central-SaaS";
const branch = "release/mvp-publico-2026-11-26";
const sha = process.argv[2];
const requiredJobs = ["frontend", "backend", "Release images, restore and HTTPS/WSS"];

async function github(path) {
  const headers = { Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const response = await fetch(`https://api.github.com/repos/${repo}/actions/${path}`, {
    headers, signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error(`GitHub respondió HTTP ${response.status}`);
  return response.json();
}

async function verify() {
  if (!/^[a-f0-9]{40}$/.test(sha ?? "")) throw new Error("Indicá el SHA completo del candidato.");
  const params = new URLSearchParams({ branch, head_sha: sha, event: "push", per_page: "1" });
  const { workflow_runs: [run] } = await github(`workflows/quality.yml/runs?${params}`);
  if (!run || run.head_sha !== sha || run.head_branch !== branch ||
      run.status !== "completed" || run.conclusion !== "success") {
    throw new Error("El último Quality de push para ese SHA debe estar completo y aprobado.");
  }
  const { jobs, total_count: total } = await github(`runs/${run.id}/attempts/${run.run_attempt}/jobs?per_page=100`);
  if (jobs.length !== total || requiredJobs.some(name => !jobs.some(job => job.name === name)) ||
      jobs.some(job => job.status !== "completed" || job.conclusion !== "success")) {
    throw new Error("Faltan jobs de Quality o alguno terminó con un resultado distinto de success.");
  }
  console.log(`${sha} · ${jobs.map(job => job.name).join(", ")} · ${run.html_url}`);
}

verify().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
