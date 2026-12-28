(() => {
  const STORAGE_KEY = "synergy-plan-v1";
  const STATUS_KEY = "synergy-status-v1";
  const PEOPLE = {
    vivek: { name: "Vivek", role: "Explainability and demo", file: "vivek.html" },
    sabari: { name: "Sabari", role: "Report and integration", file: "sabari.html" },
    visakh: { name: "Visakh", role: "Data and features", file: "visakh.html" },
    shan: { name: "Shan", role: "Modelling and evaluation", file: "shan.html" }
  };
  const MILESTONES = [
    { id: "A", summary: "Repo ready, features v1 built, baseline and XGBoost run end to end, demo app runs on a dummy model." },
    { id: "B", summary: "Data frozen (features v2), tuned XGBoost, global SHAP plots." },
    { id: "C", summary: "Results freeze: no new experiments, numbers and figures final, demo feature-complete." },
    { id: "D", summary: "Full report draft complete." },
    { id: "Final", summary: "Slides final, demo rehearsed, clean-machine test passed, submitted." }
  ];
  const GATE_SUMMARIES = {
    A: "Shared foundations: source-data audit, data and model contracts, evaluation protocol, runnable baselines, and initial demo/explainability scaffolding.",
    B: "Feature and model development: engineered and frozen features, tuned XGBoost, and first global SHAP results.",
    C: "Analysis and results freeze: leakage checks, ablations, error analysis, local explanations, reliability review, and reproducible final results.",
    D: "Communication and integration: complete report chapters, integrated report, and a feature-complete demo.",
    Final: "Submission readiness: clean-environment checks, demo rehearsal, final slides, and verified submission package."
  };
  const HANDOFFS = {
    V1: "Share the data card, chosen target and any quality blockers with Sabari, Shan and Vivek.",
    V2: "Give features_v1 and its schema to Shan for training and Vivek for the app contract.",
    V3: "Include drug feature columns in the feature set Visakh assembles and freezes.",
    V4: "Include genomic features and train-only transform details in the feature set Visakh freezes.",
    V5: "Tell Shan the model input schema is frozen; give Vivek feature_metadata.csv and the app input mapping.",
    V6: "Send leakage findings and requested split/group exports to Shan; provide plots and notes to Sabari.",
    V7: "Hand the editable data chapters and appendix to Sabari for report integration.",
    V8: "Send the data test report to Sabari and coordinate demo-pipeline checks with Vivek.",
    S1: "Share the setup instructions and agreed data/model interfaces with all three teammates.",
    S2: "Share the split IDs and evaluation script with Shan’s training work and tell Visakh which group checks are needed.",
    S3: "Pass baseline metrics, run instructions and the feature/model interface into tuning; share the dummy-to-real interface with Vivek.",
    S4: "Give Vivek the versioned tuned model, prediction API and background data for SHAP.",
    S5: "Send ablation and error-analysis tables/plots to Vivek and Sabari.",
    S6: "Announce the frozen artifact, metrics, configs and one-command reproduction path to the whole team.",
    S7: "Share the integrated report and slides with the team for final factual review.",
    S8: "Confirm the verified submission package and final checklist with everyone.",
    K1: "Keep the toy-model functions reusable; connect them to Shan’s real model when it is ready.",
    K2: "Confirm input fields with Visakh and prediction/explanation calls with Shan before replacing the dummy predictor.",
    K3: "Give global SHAP figures and interpretation notes to Sabari; use the same model version for local studies.",
    K4: "Give case-study figures, captions and caveats to Sabari for the report and to the team for review.",
    K5: "Share reliability results and limitations with Sabari and Shan before interpretations are finalized.",
    K6: "Give Sabari the runnable app, launch instructions and backup recording for integration and QA.",
    K7: "Give the editable explainability chapter and slides to Sabari for integration.",
    K8: "Confirm the demo and fallback plan with the whole team before final QA."
  };
  const TASKS = [
    { id:"V1", person:"visakh", title:"Audit the UniSyn dataset", gate:"A", start:"Get Zenodo access and load the source files with pandas. Record file names, row/column counts, missing values, duplicate rows, target distribution, drug/cell-line identifiers and any provided split definitions. Verify the chosen target score with the team before downstream work.", done:"Commit a reproducible audit notebook and a one-page data card describing provenance, target, limitations and known quality issues. Raise blockers early; if UniSyn is unusable, prepare the agreed O’Neil subset fallback." },
    { id:"V2", person:"visakh", title:"Build the preprocessing pipeline", gate:"A", start:"V1 audit complete; coordinate the column and target contract with Sabari and Shan. Keep raw data unchanged and make preprocessing deterministic.", done:"Provide a script that reads source data, validates required columns, handles documented missing/duplicate cases, and writes features_v1.parquet plus a data dictionary. Include a short run instruction and basic validation checks; this unblocks Gate A." },
    { id:"V3", person:"visakh", title:"Engineer drug features", gate:"B", start:"RDKit installed and valid SMILES mapped to every drug. Agree feature names and handling of invalid/missing SMILES with Shan before delivery.", done:"Implement features/drugs.py with documented descriptors/fingerprints and stable column names. Add unit tests showing A+B and B+A produce the same pair representation, plus tests for invalid input. Save a feature-generation example." },
    { id:"V4", person:"visakh", title:"Engineer genomic features", gate:"B", start:"Expression matrix and cell-line identifiers available. Keep gene names in output metadata for interpretation; never fit scaling using validation/test rows.", done:"Implement features/cells.py, document filtering/reduction choices, and create the reduced expression matrix. Fit any scaler only on the training partition and make its transform reusable for validation, test and demo inputs." },
    { id:"V5", person:"visakh", title:"Freeze the final feature set", gate:"B", start:"Review feature list with Sabari, Shan and Vivek. Resolve duplicate, missing and non-numeric columns before freezing.", done:"Publish features_v2.parquet and feature_metadata.csv mapping every feature to drug A, drug B, drug-pair or cell-line gene. Record exact generation settings and a schema/version note; tell Shan and Vivek that the interface is frozen." },
    { id:"V6", person:"visakh", title:"EDA and leakage checks", gate:"C", start:"Use the frozen data and coordinate any requested split checks with Shan. Keep all plots reproducible from committed scripts/notebooks.", done:"Produce report-ready target, feature, missingness and group-count plots. Check duplicate drug pairs, reversed A/B pairs, repeated records and overlap across splits; write a checklist with findings and limitations. Provide extra group/split exports requested by Shan." },
    { id:"V7", person:"visakh", title:"Write the data chapters", gate:"D", start:"Use the frozen dataset, data card, preprocessing decisions and final results. Confirm terminology and figure numbering with Sabari.", done:"Draft dataset, preprocessing, feature engineering and data-testing sections, with citations and figure/table captions. Add the data dictionary appendix; distinguish observed data facts from assumptions and hand the editable draft to Sabari." },
    { id:"V8", person:"visakh", title:"Run tests and rehearse", gate:"Final", start:"Use the integrated repository and follow the clean setup/run instructions. Coordinate with Vivek on demo inputs.", done:"Run unit, schema and data-validation tests from a fresh environment, log commands and outcomes, fix data-side failures, and provide a concise test report. Rehearse the data-pipeline explanation and likely questions." },
    { id:"S1", person:"sabari", title:"Set up the repo and data contract", gate:"A", start:"Use Python 3.10+ and the agreed project stack: xgboost, shap, rdkit, scikit-learn, optuna, streamlit and pyarrow. Confirm interfaces with Visakh (data), Shan (model) and Vivek (app/explanations).", done:"Create the repository structure, README, requirements.txt, .gitignore and starter scripts. Define the feature table schema, target and identifiers with Visakh, plus the model predict/explain interface Vivek will call. Add setup/run instructions and make a small example pass through the contract." },
    { id:"S2", person:"shan", title:"Define the evaluation protocol", gate:"A", start:"Use Visakh’s dataset audit and agree the target, row identifiers and split strategy with the team. Prefer official UniSyn splits if supplied; preserve pair/group boundaries for strict splits.", done:"Implement evaluate.py with MAE, RMSE, R², Pearson and Spearman, clearly handling invalid/constant cases. Save split IDs and seeds. Evaluate a random split and at least one strict unseen-combination, unseen-drug or unseen-cell-line split; document why the chosen split answers the research question and prevents leakage." },
    { id:"S3", person:"shan", title:"Baselines and first XGBoost", gate:"A", start:"Consume features_v1 and the agreed evaluation protocol. Coordinate expected feature columns with Visakh; keep all transforms train-only.", done:"Build a runnable end-to-end training path: simple baseline(s), XGBoost, predictions and metrics on the fixed splits. Save configs, seed and logs; provide results table v1 and a clear reproduction command for Sabari and Vivek." },
    { id:"S4", person:"shan", title:"Tune XGBoost", gate:"B", start:"Use features_v2 when Visakh freezes it (features_v1 beforehand); use the agreed folds/splits and avoid tuning on the final test set.", done:"Run documented cross-validation with early stopping and multiple seeds. Record search space, selection rule and compute settings; save the selected model, tuning log and RQ1 table with mean ± standard deviation. Hand the model interface and artifact location to Vivek." },
    { id:"S5", person:"shan", title:"Ablations and error analysis", gate:"C", start:"Use the tuned model and identical splits/seeds for fair comparisons. Ask Visakh for group metadata if needed.", done:"Run chemistry-only, genomics-only and combined feature ablations. Generate residual and per-drug/per-cell-line error summaries, identify representative failure cases, and write cautious interpretations for RQ4 without claiming causality." },
    { id:"S6", person:"shan", title:"Freeze results", gate:"C", start:"Complete S2–S5 and resolve reproducibility or metric discrepancies with the team. No new experiments after this freeze unless a blocking error is found.", done:"Version and save final model, configs, split IDs, seeds, metrics and plots. Provide run_all.sh that reproduces the approved results from documented inputs; record environment and known limitations, then notify Sabari and Vivek that results are frozen." },
    { id:"S7", person:"sabari", title:"Write modelling chapters and integrate the report", gate:"D", start:"Collect frozen results and drafts from Visakh (data), Shan (modelling) and Vivek (explainability/demo). Use one shared citation, figure and terminology style; ask authors to resolve missing evidence rather than filling gaps with assumptions.", done:"Write/integrate methodology, experiments, RQ1, RQ4, discussion, limitations and ethics with the other submitted chapters. Check research questions are answered by results, citations and figure/table numbering are consistent, claims are appropriately cautious, and assemble the complete report and slides." },
    { id:"S8", person:"sabari", title:"Final QA", gate:"Final", start:"All owners have delivered final files; use the README on a fresh clone and coordinate fixes with the relevant owner.", done:"Run the documented clean-clone setup and end-to-end reproduction, verify report/slides/demo links and submission files, and track any final blockers to closure. Prepare a viva Q&A sheet covering all four workstreams and confirm the team can explain each part." },
    { id:"K1", person:"vivek", title:"Build the SHAP module on a toy model", gate:"A", start:"No real data required. Install shap and create a small deterministic regression example with named input features.", done:"Implement explain.py with reusable global summary and local waterfall plotting functions. Verify plots use feature names, include a short smoke test and document how to call the functions; keep this module independent of the final model." },
    { id:"K2", person:"vivek", title:"Streamlit skeleton with a dummy predictor", gate:"A", start:"Use the model/data interface documented by Sabari in S1. Start with a dummy predictor; coordinate the eventual input schema with Visakh and Shan.", done:"Create an app to select Drug A, Drug B and cell line, validate inputs, and show a placeholder score and explanation. Include a simple user flow/wireframe, run instructions and a clear boundary between dummy and real predictions." },
    { id:"K3", person:"vivek", title:"Global SHAP on the real model", gate:"B", start:"Get a versioned tuned model and training/background data from Shan. Confirm feature names/order against Visakh’s feature_metadata.csv; use the correct explainer for the model.", done:"Generate reproducible beeswarm, bar, grouped chemistry-versus-genomics importance and selected dependence plots for RQ2. Save plotting code and figures with captions; describe patterns as model associations, not causal effects." },
    { id:"K4", person:"vivek", title:"Local explanation case studies", gate:"C", start:"Use the frozen feature metadata, model and holdout predictions. Select cases by documented criteria, not only visually appealing examples.", done:"Prepare six to eight cases including strong synergy, antagonism, near-additive and a confident wrong prediction. For each, show observed/predicted value, key contributing features and caveats; state findings as associations rather than causes (RQ3)." },
    { id:"K5", person:"vivek", title:"Check explanation reliability", gate:"C", start:"Use Shan’s saved seeds/folds, model outputs and ablations. Keep the comparison dataset and SHAP settings consistent.", done:"Measure SHAP ranking/value stability across seeds and folds; compare with gain importance and Shan’s ablation results. Record method, plots, disagreements and limitations so the team can avoid over-interpreting unstable explanations." },
    { id:"K6", person:"vivek", title:"Finalise the demo", gate:"D", start:"Use the frozen model interface and feature pipeline from Shan and Visakh. Test both valid and invalid user inputs.", done:"Connect the final predictor and explanation, add input validation, caching and actionable error messages. Include a two-minute backup recording and a visible “research support, not clinical advice” notice. Document launch steps and known limitations." },
    { id:"K7", person:"vivek", title:"Write explainability chapters and slides", gate:"D", start:"Use frozen SHAP results, case studies and reliability checks. Coordinate structure and style with Sabari, who integrates the report.", done:"Draft explainability method, RQ2/RQ3 results, limitations and demo-design sections. Include numbered, legible figures with captions and provide matching editable slides to Sabari for integration." },
    { id:"K8", person:"vivek", title:"Rehearse the demo", gate:"Final", start:"Feature-complete app, backup recording and clean launch instructions.", done:"Run a timed five-minute walkthrough on a clean start, explain one prediction, and practice the fallback recording path. Check that the app can recover from invalid input/model failure and share final run steps with Sabari." }
  ];

  function readProgress() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
    catch { return {}; }
  }

  function writeProgress(progress) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); }
    catch { /* The checklist remains usable when storage is unavailable. */ }
  }

  function readTaskStates() {
    try { return JSON.parse(localStorage.getItem(STATUS_KEY)) || {}; }
    catch { return {}; }
  }

  function writeTaskStates(states) {
    try { localStorage.setItem(STATUS_KEY, JSON.stringify(states)); }
    catch { /* Status controls remain usable when storage is unavailable. */ }
  }

  function updateProgressUI(progress) {
    const complete = TASKS.filter(task => progress[task.id]).length;
    document.querySelectorAll("[data-progress-text]").forEach(el => {
      el.textContent = `${complete} of ${TASKS.length} tasks complete`;
    });
    document.querySelectorAll("[data-progress-fill]").forEach(el => {
      el.style.width = `${complete / TASKS.length * 100}%`;
    });
    document.querySelectorAll("[data-progress-bar]").forEach(el => {
      el.setAttribute("aria-valuenow", complete);
    });
    document.querySelectorAll("[data-person-count]").forEach(el => {
      const person = el.dataset.personCount;
      const tasks = TASKS.filter(task => task.person === person);
      el.textContent = `${tasks.filter(task => progress[task.id]).length} of ${tasks.length} complete`;
    });
  }

  function renderHome(progress) {
    const people = document.querySelector("#people");
    if (people) {
      people.innerHTML = Object.entries(PEOPLE).map(([id, person]) => {
        const tasks = TASKS.filter(task => task.person === id);
        return `<article class="member" data-member="${id}"><h3>${person.name}</h3><p>${person.role}. ${tasks.length} tasks, beginning with “${tasks[0].title}.”</p><p><span data-person-count="${id}"></span></p><a class="member-link" href="${person.file}">Open ${person.name}’s work page</a></article>`;
      }).join("");
    }
    const milestones = document.querySelector("#milestones");
    if (milestones) {
      milestones.innerHTML = MILESTONES.map((milestone, index) => {
        const tasks = TASKS.filter(task => task.gate === milestone.id);
        const complete = tasks.filter(task => progress[task.id]).length;
        return `<article class="milestone"><b>Checkpoint ${index + 1}: ${milestone.id}</b><p>${milestone.summary}</p><span>${complete} of ${tasks.length} tasks complete</span></article>`;
      }).join("");
    }
  }

  function renderStatus(progress, taskStates) {
    const roadmap = document.querySelector("#roadmap");
    if (!roadmap) return;
    const selectedGate = document.querySelector("#status-gate-filter")?.value || "all";
    const selectedPerson = document.querySelector("#status-person-filter")?.value || "all";
    const activeGate = roadmap.dataset.activeGate || "A";
    const gates = MILESTONES.map((milestone, index) => {
      const tasks = TASKS.filter(task => task.gate === milestone.id);
      const complete = tasks.filter(task => progress[task.id]).length;
      const state = complete === tasks.length ? "complete" : complete > 0 ? "started" : "not-started";
      return `<button class="roadmap-stop" type="button" data-gate="${milestone.id}" data-state="${state}" aria-pressed="${activeGate === milestone.id}" aria-label="Checkpoint ${index + 1}, ${milestone.id}: ${complete} of ${tasks.length} tasks complete"><b>${milestone.id}</b><span>Checkpoint ${index + 1}</span><em>${complete} / ${tasks.length} complete</em></button>`;
    }).join("");
    roadmap.innerHTML = gates;

    const active = MILESTONES.find(item => item.id === activeGate) || MILESTONES[0];
    const gateTasks = TASKS.filter(task => task.gate === active.id);
    const gateComplete = gateTasks.filter(task => progress[task.id]).length;
    const detail = document.querySelector("#checkpoint-detail");
    detail.innerHTML = `<h3>Checkpoint ${MILESTONES.indexOf(active) + 1}: ${active.id}</h3><p>${GATE_SUMMARIES[active.id]}</p><p>${active.summary}</p><p class="checkpoint-task-count">${gateComplete} of ${gateTasks.length} supporting tasks marked complete.</p>`;

    const team = document.querySelector("#status-team");
    team.innerHTML = Object.entries(PEOPLE).map(([id, person]) => {
      const tasks = TASKS.filter(task => task.person === id);
      const complete = tasks.filter(task => progress[task.id]).length;
      const pct = tasks.length ? Math.round(complete / tasks.length * 100) : 0;
      return `<article class="status-person" data-member="${id}"><div class="status-person-head"><h3>${person.name}</h3><span>${complete} of ${tasks.length} complete</span></div><p>${person.role}</p><div class="prog" role="progressbar" aria-label="${person.name} task completion" aria-valuemin="0" aria-valuemax="${tasks.length}" aria-valuenow="${complete}"><div class="fill" style="width:${pct}%"></div></div><a href="${person.file}">Review ${person.name}’s work page</a></article>`;
    }).join("");

    const gateFilter = document.querySelector("#status-gate-filter");
    if (gateFilter && gateFilter.options.length === 1) {
      gateFilter.innerHTML += MILESTONES.map(item => `<option value="${item.id}">Checkpoint ${item.id}</option>`).join("");
    }
    const openTasks = TASKS.filter(task => !progress[task.id]
      && (selectedPerson === "all" || task.person === selectedPerson)
      && (selectedGate === "all" || task.gate === selectedGate));
    const list = document.querySelector("#status-tasks");
    list.innerHTML = openTasks.length ? openTasks.map(task => {
      const owner = PEOPLE[task.person];
      const gateIndex = MILESTONES.findIndex(item => item.id === task.gate) + 1;
      return `<details class="status-task"><summary><span class="task-check"><b>${task.gate}</b>checkpoint</span><span class="task-summary-title">${task.title}</span><span class="task-summary-meta">${owner.name} · ${owner.role}</span></summary><div class="status-task-body"><p><span class="gate-tag">Checkpoint ${gateIndex}: ${task.gate}</span></p><p><b>Start with:</b> ${task.start}</p><p><b>Done when:</b> ${task.done}</p><p><b>Then hand off to:</b> ${HANDOFFS[task.id]}</p><p><a href="${owner.file}#task-${task.id}">Open task on ${owner.name}’s work page</a></p></div></details>`;
    }).join("") : `<p class="status-empty">No incomplete tasks match these filters. Choose another workstream or checkpoint to review more work.</p>`;

    const total = TASKS.filter(task => progress[task.id]).length;
    const ratio = document.querySelector("[data-status-ratio]");
    if (ratio) ratio.textContent = `${total} / ${TASKS.length}`;

    const chart = document.querySelector("#checkpoint-chart");
    if (chart) {
      const chartBars = MILESTONES.map((milestone, index) => {
        const tasks = TASKS.filter(task => task.gate === milestone.id);
        const complete = tasks.filter(task => progress[task.id]).length;
        const pct = tasks.length ? Math.round(complete / tasks.length * 100) : 0;
        const x = 72 + index * 128;
        const barHeight = 130;
        const doneHeight = barHeight * pct / 100;
        const remainingHeight = barHeight - doneHeight;
        const accessible = `Checkpoint ${milestone.id}: ${pct} percent complete, ${complete} of ${tasks.length} tasks`;
        return `<g class="chart-bar" data-chart-gate="${milestone.id}" role="button" tabindex="0" aria-label="${accessible}" aria-pressed="${selectedGate === milestone.id}"><rect class="chart-hit" x="${x - 36}" y="20" width="82" height="190" rx="2"></rect><rect class="chart-remaining" x="${x}" y="30" width="44" height="${remainingHeight}"></rect><rect class="chart-complete" x="${x}" y="${30 + remainingHeight}" width="44" height="${doneHeight}"></rect><text class="chart-value" x="${x + 22}" y="20" text-anchor="middle">${pct}%</text><text class="chart-label" x="${x + 22}" y="185" text-anchor="middle">${milestone.id}</text><text class="chart-sub" x="${x + 22}" y="204" text-anchor="middle">${complete}/${tasks.length} done</text></g>`;
      }).join("");
      chart.innerHTML = `<svg viewBox="0 0 700 225" role="group" aria-label="Interactive task completion by checkpoint"><line class="chart-axis" x1="42" y1="160" x2="680" y2="160"></line><text class="chart-y-label" x="8" y="35">100%</text><text class="chart-y-label" x="17" y="162">0%</text>${chartBars}</svg><p class="chart-legend"><span class="legend-done"></span>Complete <span class="legend-open"></span>Not complete</p>`;
    }

    const dependencyMap = document.querySelector("#dependency-map");
    if (dependencyMap) {
      dependencyMap.innerHTML = `<div class="dependency-row"><article class="dependency-node data"><b>Data foundation</b><span>Audit · preprocessing · feature schema</span><button type="button" data-gate="A">Checkpoint A</button><button type="button" data-gate="B">Checkpoint B</button></article><span class="dependency-arrow" aria-hidden="true">→</span><article class="dependency-node model"><b>Evaluation &amp; modelling</b><span>Splits · baselines · tuned model · frozen results</span><button type="button" data-gate="A">Checkpoint A</button><button type="button" data-gate="C">Checkpoint C</button></article></div><div class="dependency-branch"><span aria-hidden="true">↙</span><span aria-hidden="true">↘</span></div><div class="dependency-row"><article class="dependency-node explain"><b>Explainability &amp; demo</b><span>SHAP studies · app integration · rehearsal</span><button type="button" data-gate="C">Checkpoint C</button><button type="button" data-gate="Final">Final</button></article><span class="dependency-arrow" aria-hidden="true">+</span><article class="dependency-node report"><b>Report &amp; submission</b><span>Chapters · integration · QA · slides</span><button type="button" data-gate="D">Checkpoint D</button><button type="button" data-gate="Final">Final</button></article></div>`;
    }

    const board = document.querySelector("#kanban-board");
    if (board) {
      const columns = [
        ["planned", "Planned", "Not started yet"],
        ["in-progress", "In progress", "Being worked on"],
        ["blocked", "Blocked", "Needs coordination"],
        ["done", "Done", "Marked complete"]
      ];
      board.innerHTML = columns.map(([state, title, hint]) => {
        const cards = TASKS.filter(task => {
          const actualState = progress[task.id] ? "done" : (taskStates[task.id] || "planned");
          return actualState === state;
        });
        return `<section class="kanban-lane lane-${state}" aria-labelledby="lane-${state}"><header><h3 id="lane-${state}">${title}</h3><span>${cards.length}</span><p>${hint}</p></header><div class="kanban-cards">${cards.length ? cards.map(task => {
          const state = progress[task.id] ? "done" : (taskStates[task.id] || "planned");
          const owner = PEOPLE[task.person];
          return `<article class="kanban-card" data-member="${task.person}"><p class="kanban-card-meta">${owner.name} <span>·</span> Checkpoint ${task.gate}</p><h4>${task.title}</h4><label>Task state<select data-board-status="${task.id}" aria-label="Set status for ${task.title}"><option value="planned" ${state === "planned" ? "selected" : ""}>Planned</option><option value="in-progress" ${state === "in-progress" ? "selected" : ""}>In progress</option><option value="blocked" ${state === "blocked" ? "selected" : ""}>Blocked</option><option value="done" ${state === "done" ? "selected" : ""}>Done</option></select></label><a href="${owner.file}#task-${task.id}">Task details</a></article>`;
        }).join("") : `<p class="kanban-empty">No tasks here</p>`}</div></section>`;
      }).join("");
    }
  }

  function renderWorkPage(progress) {
    const personId = document.body.dataset.person;
    const person = PEOPLE[personId];
    const list = document.querySelector("#task-list");
    if (!person || !list) return;
    const tasks = TASKS.filter(task => task.person === personId);
    list.innerHTML = tasks.map(task => `
      <article class="task-card ${progress[task.id] ? "is-done" : ""}" id="task-${task.id}">
        <div class="task-top">
          <div><h2>${task.title}</h2><span class="gate-tag">Checkpoint ${task.gate}</span></div>
          <div class="task-controls"><label><input type="checkbox" data-task="${task.id}" ${progress[task.id] ? "checked" : ""}>Done</label></div>
        </div>
        <div class="task-details">
          <p><b>Start with:</b> ${task.start}</p>
          <p><b>Done when:</b> ${task.done}</p>
          <p><b>Then hand off to:</b> ${HANDOFFS[task.id]}</p>
        </div>
      </article>`).join("");
  }

  let progress = readProgress();
  let taskStates = readTaskStates();
  renderHome(progress);
  renderWorkPage(progress);
  renderStatus(progress, taskStates);
  updateProgressUI(progress);

  document.addEventListener("change", event => {
    const checkbox = event.target.closest("[data-task]");
    if (!checkbox) return;
    if (checkbox.checked) progress[checkbox.dataset.task] = 1;
    else delete progress[checkbox.dataset.task];
    writeProgress(progress);
    renderWorkPage(progress);
    renderStatus(progress, taskStates);
    updateProgressUI(progress);
  });

  document.addEventListener("click", event => {
    const gateButton = event.target.closest("[data-gate]");
    if (gateButton && gateButton.closest("#roadmap")) {
      const roadmap = document.querySelector("#roadmap");
      roadmap.dataset.activeGate = gateButton.dataset.gate;
      const gateFilter = document.querySelector("#status-gate-filter");
      if (gateFilter) gateFilter.value = gateButton.dataset.gate;
      renderStatus(progress, taskStates);
      return;
    }
    const chartBar = event.target.closest("[data-chart-gate]");
    if (chartBar) {
      const roadmap = document.querySelector("#roadmap");
      roadmap.dataset.activeGate = chartBar.dataset.chartGate;
      const gateFilter = document.querySelector("#status-gate-filter");
      if (gateFilter) gateFilter.value = chartBar.dataset.chartGate;
      renderStatus(progress, taskStates);
      return;
    }
    const dependencyGate = event.target.closest("#dependency-map [data-gate]");
    if (dependencyGate) {
      const roadmap = document.querySelector("#roadmap");
      roadmap.dataset.activeGate = dependencyGate.dataset.gate;
      const gateFilter = document.querySelector("#status-gate-filter");
      if (gateFilter) gateFilter.value = dependencyGate.dataset.gate;
      renderStatus(progress, taskStates);
      document.querySelector("#roadmap-title")?.scrollIntoView({ block: "start" });
      return;
    }
    const clear = event.target.closest("[data-clear-progress]");
    if (!clear) return;
    if (clear.dataset.confirmed === "true") {
      progress = {};
      writeProgress(progress);
      clear.dataset.confirmed = "false";
      clear.textContent = "Clear all checkmarks";
      renderWorkPage(progress);
      updateProgressUI(progress);
    } else {
      clear.dataset.confirmed = "true";
      clear.textContent = "Click again to confirm";
      window.setTimeout(() => {
        if (!clear.isConnected) return;
        clear.dataset.confirmed = "false";
        clear.textContent = "Clear all checkmarks";
      }, 4000);
    }
  });

  document.addEventListener("change", event => {
    const statusSelect = event.target.closest("[data-board-status]");
    if (!statusSelect) return;
    const taskId = statusSelect.dataset.boardStatus;
    const newState = statusSelect.value;
    if (newState === "done") {
      progress[taskId] = 1;
      delete taskStates[taskId];
      writeProgress(progress);
      writeTaskStates(taskStates);
      renderWorkPage(progress);
      updateProgressUI(progress);
    } else {
      delete progress[taskId];
      taskStates[taskId] = newState;
      writeProgress(progress);
      writeTaskStates(taskStates);
      renderWorkPage(progress);
      updateProgressUI(progress);
    }
    renderStatus(progress, taskStates);
  });
  document.querySelector("#status-person-filter")?.addEventListener("change", () => renderStatus(progress, taskStates));
  document.querySelector("#status-gate-filter")?.addEventListener("change", () => renderStatus(progress, taskStates));
  document.querySelector("#checkpoint-chart")?.addEventListener("keydown", event => {
    if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-chart-gate]")) {
      event.preventDefault();
      event.target.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    }
  });
})();
