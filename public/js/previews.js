// Preview pictures: project -> [caption, alt text]. Files are in img/previews/.
window.PREVIEWS = {
  "ab-testing-kit": [
    "Simulated: stopping at the first win multiplies false alarms.",
    "Bar chart from simulated tests: false-alarm rate rises from 5.0% with one look to 24.7% with 20 looks."
  ],
  "causal-uplift": [
    "Synthetic data: ranking who an offer changes.",
    "Bar chart on synthetic data: Qini 0.877 for the X-learner and 0.800 for the DR-learner against 0.480 for the response model."
  ],
  "hier-forecasting": [
    "One dataset: reconciliation hurt the total, barely helped regions.",
    "Bar chart: national forecast error rose from 0.990 to 1.083 after reconciliation; regional error moved from 0.838 to 0.831."
  ],
  "fraud-calibrated": [
    "Calibrated probabilities sit far closer to observed default rates.",
    "Bar chart: expected calibration error fell from 0.1600 to 0.0237 after isotonic calibration."
  ],
  "recsys-ranking": [
    "One dataset: the scoring shortcut changes which recommender wins.",
    "Rank chart: BPR is first on the full catalogue but two-tower is first when scored on popularity-weighted samples."
  ],
  "mlops-pipeline": [
    "Synthetic faults: a 0.050 gain, below the pre-registered target.",
    "Bar chart on synthetic faults: the ranker found the broken column first 0.792 of the time against 0.742 for the baseline."
  ],
  "production-rag": [
    "Live app: an answer with numbered citations to the docs.",
    "The production-rag app answering a question about dbt incremental models, with numbered citations."
  ],
  "doc-intelligence": [
    "Simulated scan damage: recall@5 fell from 0.739 to 0.463.",
    "Bar chart: recall@5 was 0.739 on clean pages and 0.463 with simulated medium scan damage."
  ],
  "structured-extract": [
    "Quoted evidence does not make an answer correct.",
    "Bar chart: grounding was 100% but scope accuracy ranged down to 32% for one model."
  ],
  "llm-eval-harness": [
    "Judge verdict: not trustworthy on either task.",
    "Bar chart of Cohen's kappa between a local 7B judge and human labels: 0.335 and 0.048, against 1.0 for perfect agreement."
  ],
  "mcp-server": [
    "0 bypasses for these 111 payloads, after fixes.",
    "Bar chart: 5 bypasses in the first attack run, 0 after fixes across 111 payloads."
  ],
  "agent-system": [
    "Synthetic warehouse: repairs moved accuracy 25.0% to 27.8%.",
    "Bar chart: accuracy 25.0% with no repair, 25.0% with one and 27.8% with two repairs."
  ],
  "classical-nlp": [
    "Calibrated small model: 589.0 cost units against 939.0.",
    "Bar chart of routing cost per 1,000 tickets: 589.0 for the small text model and 939.0 for a local 7B LLM, excluding compute."
  ],
  "finetune-transformer": [
    "Learning curve: frozen embeddings stay ahead at every data size.",
    "Learning curve: frozen embeddings stay above the fine-tuned model from 5 examples per intent (0.826 v 0.678) to all data (0.932 v 0.918)."
  ],
  "custom-detector": [
    "Test mAP@50 of 0.953 on a new day.",
    "Bar chart: mAP@50 of 0.993 on validation and 0.953 on a capture day never seen in training."
  ],
  "segmentation": [
    "Null result: 0.946 IoU against 0.960 for thresholding.",
    "Bar chart: water IoU 0.960 for a simple NDWI threshold and 0.946 for the trained U-Net."
  ],
  "video-analytics": [
    "Recall never passed 0.19 in crowded video.",
    "Bar chart of crossing recall: 0.19 at best and 0.03 for the reference setting, out of 1.00."
  ],
  "multimodal-search": [
    "Added +0.066 nDCG@10, short of the pre-registered +0.10.",
    "Bar chart: nDCG@10 rose from 0.748 with CLIP alone to 0.815 with OCR text added, a gain below the planned 0.10."
  ],
  "doc-scanner-ocr": [
    "The scanner finds the page in a photo and flattens it. Photo: SmartDoc 2015, CC BY 4.0, cropped.",
    "A photographed datasheet with its outline detected, next to the straightened flat page produced by the scanner code."
  ],
  "elt-dbt-dagster": [
    "Pipeline output: Chennai's hot days rose from 66 to 80.",
    "Bar chart: Chennai had 66 days at or above 35 °C in 2023 and 80 in 2024."
  ],
  "scd2-ingestion": [
    "500 shuffled arrival orders, identical history (synthetic events).",
    "Terminal: 500 random arrival orders over 4,115 events, 0 mismatches, PASS."
  ],
  "streaming-pipeline": [
    "Synthetic orders: share of first answers that were exact.",
    "Line chart on synthetic orders: first totals are exact 39.9% with no wait and 100% with a 30 second wait; revising stays at 39.9%."
  ],
  "lakehouse": [
    "Synthetic data: 28.2 times fewer bytes when out of order.",
    "Bar chart: daily partitioning planned 2.5 times fewer bytes for in-order data and 28.2 times fewer for shuffled data."
  ],
  "data-quality": [
    "Synthetic faults: 104 of 120 caught against 70.",
    "Bar chart on synthetic data: dbt tests caught 70 of 120 fault conditions and rolling thresholds 104 of 120."
  ],
  "schema-design": [
    "Indexes only where measurement says they help.",
    "Bar chart of query speed-up after indexing: 112x, 102x, 7.7x and 1.0x where a full scan was already right."
  ],
  "query-service": [
    "Cold and cached timings for two warehouse queries.",
    "Bar chart: cached queries took 4.3 and 2.9 ms against 94.8 and 54.5 ms cold."
  ],
  "async-jobs": [
    "Simulated jobs run together instead of one by one.",
    "Bar chart: a batch of 5 simulated jobs took 2.08 s against an estimated 10.0 s one after another."
  ],
  "sql-cookbook": [
    "Three queries on synthetic data, window versus subquery.",
    "Bar chart on synthetic data: window functions were 1.56x, 1.66x and 2.48x faster."
  ],
  "cohort-funnel": [
    "Live dashboard on synthetic data: true funnel versus naive.",
    "Cohort and funnel dashboard on synthetic data: 4,132 users entering, 2.71% end-to-end conversion and a funnel chart."
  ],
  "geo-graph": [
    "Orange: places a circle wrongly counts as walkable.",
    "Map of one city centre: green cells are within a 15-minute walk of care, orange cells only look reachable with a straight-line circle."
  ],
  "complaint-rankings": [
    "New York car insurers, 15 years: few neighbours clearly differ.",
    "Bar chart: of 2,287 pairs of neighbouring ranks, 12 could be told apart."
  ],
  "messy-data-eda": [
    "Synthetic data: cleaning changes which payment method leads.",
    "Bar chart: the raw top spelling was paypal with 709 orders; after cleaning, cash on delivery leads with 2,070."
  ],
  "scrollytelling": [
    "Live story: India's solar generation, drawn as you scroll.",
    "Scrolling story: India's solar generation climbing from 2019 to 2026 in a hand-built chart, beside its explanation."
  ],
  "fastapi-service": [
    "Live API docs: each user sees only their own data.",
    "Interactive API documentation listing register, login and stock endpoints."
  ],
  "observable-api": [
    "Load test: throughput with and without caching.",
    "Bar chart of load test: 188 requests per second without cache and 508 with it."
  ],
  "websocket-live": [
    "Running locally: simulated orders arriving over a WebSocket.",
    "Live dashboard of simulated orders: revenue by zone bars and events per second, pushed over a WebSocket."
  ],
  "offline-pwa": [
    "Live app: gym log with plate calculator, works offline.",
    "Gym log web app with a sessions list and a plate calculator showing 25 and 15 kg per side."
  ],
  "flask-crud": [
    "The app running locally with made-up sample applications.",
    "Job application tracker listing companies, roles, status and dates, with made-up sample rows."
  ],
  "css-components": [
    "Live page: buttons and cards built with CSS alone.",
    "The CSS components page showing headings and button styles."
  ],
  "file-organiser": [
    "Dry run: finds a duplicate, keeps one, changes nothing.",
    "Terminal: a dry run finds one duplicate photo, keeps the original and changes nothing."
  ],
  "filetx": [
    "A failed batch is rolled back; files end unchanged.",
    "Terminal: a batch of file changes fails part-way and every file ends up exactly as before."
  ],
  "ledger-cli": [
    "Sample bank CSV imported, then a double-entry balance table.",
    "Terminal: 16 bank transactions imported from CSV, then an account balance table that sums to zero."
  ],
  "async-crawler": [
    "Local test site: crawl time, one request versus ten.",
    "Bar chart on a local test site: crawl took 3.4 s one request at a time and 0.64 s with ten concurrent requests."
  ],
  "logstats": [
    "Summary of a sample access log: statuses and paths.",
    "Terminal: a summary of 4,984 requests with status codes and top paths."
  ],
  "pytemplate": [
    "One command: 8 files with tests and CI ready.",
    "Terminal: a new project generated with CI workflow, pre-commit, licence, package and test."
  ]
};
