# Changelog

## [0.8.0](https://github.com/rendobar/n8n-nodes-rendobar/compare/0.7.0...0.8.0) (2026-12-24)


### Features

* **node:** add search terms for the audio.censor job type ([#62](https://github.com/rendobar/n8n-nodes-rendobar/issues/62)) ([869e1eb](https://github.com/rendobar/n8n-nodes-rendobar/commit/869e1ebbc5c49ae0ca293dace17807603e37a030))

## [0.7.0](https://github.com/rendobar/n8n-nodes-rendobar/compare/0.6.2...0.7.0) (2026-12-24)


### Features

* **templates:** add a personalised video for every Google Sheets row ([#63](https://github.com/rendobar/n8n-nodes-rendobar/issues/63)) ([add1065](https://github.com/rendobar/n8n-nodes-rendobar/commit/add1065f32021433e11f9de2aca3e5001efd2d9c))


### Bug Fixes

* refuse callback URLs on private network host names ([#64](https://github.com/rendobar/n8n-nodes-rendobar/issues/64)) ([4920826](https://github.com/rendobar/n8n-nodes-rendobar/commit/49208263998543a72f6f17bbb9db3658e20ebb78))

## [0.6.2](https://github.com/rendobar/n8n-nodes-rendobar/compare/0.6.1...0.6.2) (2026-12-18)


### Performance Improvements

* let the API hold job polls and finish on job.terminal ([#55](https://github.com/rendobar/n8n-nodes-rendobar/issues/55)) ([e31aa0a](https://github.com/rendobar/n8n-nodes-rendobar/commit/e31aa0a2634e8c50cb8b82380960b4276aae6b5c))

## 0.6.1 - 2026-09-15

### Fixed

- **Rendobar showed no icon in n8n's light theme until it was installed.**
  Before install, the nodes panel and Node details draw the icon from n8n's
  registry, which keeps one file per node and had stored the dark-theme
  variant: a white mark that disappears on a white panel. Both variants are
  now tiles, a black mark on white for the light theme and a white mark on
  black for the dark one, so the icon shows on either theme whichever file
  the registry keeps.
- **A nodes panel search for FFmpeg, or any other alias, did not find
  Rendobar before install.** n8n's search matches a node's name and its codex
  aliases, and the registry reads the codex from the node description rather
  than from the `.node.json` file the aliases lived in, so both nodes reached
  it with an empty codex. The codex is now declared inline as well, and a test
  keeps it identical to the file. The aliases now name the tasks people search
  for, such as compress video, subtitles, speech to text, watermark and vertical
  video, and drop generic words like account, download and storage that matched
  searches for other nodes.
- A Destinations row path, or a Storage File key or folder, containing `%`, `?`
  or `#` is percent-encoded in its `storage://` URI, so the job reads or writes
  the object that was named instead of reading those characters as URI syntax.
  The raw `path` and `key` fields are unchanged.

### Changed

- The line under each node in the nodes panel now says what it does in a few
  words. Rendobar reads "Run FFmpeg commands, compose, compress and caption
  videos, and generate, edit or upscale images". Rendobar Trigger reads "Starts
  the workflow when a Rendobar video or image job finishes, or the balance runs
  low", which matters most: n8n's node search shows the trigger's line for the
  whole package. The old lines listed API verbs and every trigger event.

## 0.6.0 - 2026-09-13

### Added

- `Job > Create` gains a **Destinations** option, one row per connection made
  on the Storage page with an optional folder or path. The output is written
  to every row once the job completes, sent to the API as `destinations`, and
  folded into the idempotency fingerprint alongside every other submitted
  value, so two submissions naming different destinations are two different
  jobs. A row with a path but no connection stops the submission before a job
  is created, naming which one, for example `row 2 has a path but no connection`.
- **Output > Selected Fields** can now pick `deliveries`, the report of every
  write a Destinations job made. It sits alongside the job's other raw fields
  and is not part of the Simplified projection, since it only exists once a
  job with destinations has completed.
- The trigger adds three events for a job with destinations. **Job Delivery
  Succeeded** and **Job Delivery Failed** fire once per write, and **Job
  Deliveries Settled** fires once, when the last one resolves.
- Two resources read what is connected on the Storage page. **Storage
  Connection**'s **Get Many** lists the connections themselves, and **Storage
  File**'s **Get Many** lists the folders and files inside one. Each file
  carries a `storage://` URI a job input accepts, and a folder's `path` fits
  a Destinations row's **Folder or Path**.
- An API key made before September 13, 2026 cannot read storage. Create a new
  key and update the credential before using Storage Connection, Storage
  File or the connection list under Destinations.

## 0.5.2 - 2026-09-06

### Changed

- Every parameter hint is gone. Four fields carried one, and the verification
  review asked whether they were needed when the description already covers the
  field. **Input Binary Field** carried the same sentence twice, as a hint and as
  a description. The other three were caveats rather than help (the Wait node's
  HTTP Method and Limit Wait Time under **Callback URL**, key reuse under
  **Idempotency Key**, offset paging under **Return All**), and the README covers
  all three at more length than a hint has room for.
- Seven parameter descriptions are back to a sentence or two. **Idempotency Key**
  was 490 characters and **Wait for Completion** 369, both rendering as a block of
  grey text under a field inside a collection. The two **Output** selectors also
  stopped quoting how many fields a raw job or file carries, which describes
  Rendobar rather than the choice being made. A test caps a description at 220
  characters.
- Comments through the node, the credential and the test suite are shorter. The
  facts, traps and upstream bug references are unchanged; the prose around them
  is gone, along with about a third of the comment lines.

### Fixed

- CI never ran the test suite. 245 tests, and nothing gated a pull request on
  them: `npm run lint` and `npm run build` were the whole gate. The publish
  workflow had the same hole, so a version tag could ship a red suite. Both run
  `npm run test:unit` now, and `publish.yml`'s two actions are pinned by digest
  the way `ci.yml`'s already were.

### Removed

- The two parameter notices that fired before a job type was chosen ("Choose a
  job type above and its parameters load here"). The mapper draws its own empty
  state, so the line only repeated the panel back. The notices that remain each
  say something the panel cannot work out: that a job type's parameters have no
  form and need **Using JSON**, that `ffmpeg` and `ffprobe` name their input files
  in the command, and that a job type reads no input files at all.
- The "Give it its files in 'Inputs (JSON)'" half of the no-parameters notice.
  Input media has had its own mapped form since 0.4.0, so it pointed at the wrong
  field.

## 0.5.1 - 2026-09-02

### Fixed

- Both codex files declared the category `Marketing`, which n8n does not
  recognise and silently drops. The supported value is `Marketing & Content`.
  Flagged in the verification review of 0.5.0.

### Changed

- `X-Rendobar-Client` now sends `n8n/<version>` instead of a bare `n8n`, so a
  bug report names the build it came from.

## 0.5.0 - 2026-08-30

### Changed

- The Create panel now shows four fields and an **Options** collection. Wait for
  Completion, Poll Interval, Max Wait, Callback URL, Callback Headers and
  Idempotency Key moved into it. Two of the ten fields that used to sit in the
  panel were required, and the other eight carried the same visual weight.

  **Existing workflows keep working.** The node reads Options first and falls
  back to the old top-level location, so a workflow saved on 0.3.0 or 0.4.0
  needs no edit. Options wins when a workflow carries both, and a value set to
  `false` or `""` inside Options counts as set rather than as absent.

  Callback Headers no longer hides itself until an address is given. Inside a
  collection nothing renders until it is picked from Add Option, so the gate had
  nothing left to prevent.

  The README example workflows were updated to the new shape.

## 0.4.0 - 2026-08-20

### Added

- **An `Account` resource with a `Get` operation, because nothing in the package could read the balance the trigger fires on.** Two of the seven trigger events are `balance.low` and `balance.depleted`, so a workflow could be woken by "the balance is low" and had no way to ask how low, and nothing could check what was left before submitting something expensive. `Account > Get` returns `GET /billing/state` as it stands: `balance.amount` in dollars, the plan with the four limits a submission is measured against, the subscription, the spend and job count so far this period, and the upgrade plan when there is one. It is one operation rather than two. `GET /billing/usage` exists and is deliberately not modelled: it carries no balance at all, so it does not answer the question the balance events raise, and what it does carry is a per-job-type map plus one row per date and job type, growing with the account's history. That is a chart rather than something a workflow branches on, and `usage.currentPeriodSpend` is already the spend figure worth acting on. **Custom API Call** reaches the breakdown for anyone who wants it. The resource takes no `Output` parameter either: seven top-level fields, none of them describing how Rendobar is built, is not a payload with anything to trim, and the three-mode selector exists because a raw job carries around 33 fields and a raw file 21. The operation is valued `getAccount` rather than `get` because `execute()` dispatches on the operation alone, which is what keeps workflows saved before the Resource selector existed running. A test now pins that uniqueness so the next resource cannot quietly break the dispatch.
- **`Job > Download Output`, so the file has a verb of its own.** Fetching the produced file was a switch buried inside `Get`, and an operation list is where someone looks for "download". It is the same streamed download rather than a second one: both routes go through the same code, so the file still goes straight into n8n's binary store without being buffered, and a link that answers a non-2xx still has its stream closed instead of holding the socket. What differs is what a missing file means. On `Get` the file was an extra, so a job that produced none simply arrives without one, and that stays true. On `Download Output` the file **is** the operation, so the same silence would hand back an item that looks like a download and carries nothing. It is refused instead, naming the job and the three states that mean no file: the job has not finished, the job type computes data rather than a file, or the retention window has passed. The stop is marked retryable only while the job is still on its way to a result, so a workflow routing on `retryable` waits for a running job and does not loop on an `ffprobe` that will never grow one. The switch on `Get` is untouched, because the example workflows in this README and any workflow saved on 0.3.2 set it, and removing it would have stopped their downloads without a word. `Download Output` names its own binary field for the same reason the switch stayed: `displayOptions.show` ANDs its keys, so "Get with the switch on, or Download Output" cannot be written as one rule, and widening the existing rule instead would have left a field on the `Get` panel that does nothing whenever the switch is off.
- **`Job > Get Logs`, and it does not stop on the job it is most often asked about.** A stopped job is when someone reaches for a workflow and the log is what they want next. The operation returns one item per job carrying `jobId`, `status` and `logs`, with the whole log on one item rather than fanned out, so putting it in a message takes an expression rather than an Aggregate node. Two things about the API shaped the rest. `GET /jobs/{id}/logs` is gated on whether a runner ever reported logs and not on the job's status, so a job that stopped before reaching a runner has none, and that is precisely the job a `job.failed` workflow asks about: it now arrives as `logs: []` rather than ending the run at the point someone is trying to find out what happened. And that endpoint answers 404 both for a job with no logs and for a job that does not exist, with nothing but the sentence in the body to tell them apart, so the node reads the job first and settles it structurally. A job ID nobody meant to type stops the item with the message that fits, a job with nothing to show hands back an empty list, and `logsAvailable` on the job saves the second call outright whenever there is nothing to fetch. A 404 on the logs after the job has been read means the retention sweep removed them, which is also an empty list. Anything else is still reported.

### Changed

- **The trigger said nothing about what it fires on, and n8n's node details panel takes the whole package's headline from it.** "Starts the workflow when a Rendobar event fires" is true of every trigger ever written. A reader learned nothing about the events, and the six actions behind it read as an afterthought to a node that only listens. It now names both event families it actually carries. The action node's own line grew the same way: "Submit, fetch, and cancel" had stopped covering a node that also downloads output, reads logs and reads the account.
- **The node's search terms now include the new operations.** `download`, `logs`, `balance`, `credits` and `account` on the action node, and `balance`, `credits`, `failed` and `cancelled` on the trigger. Searching for a capability the node has and getting nothing back is the same defect 0.3.2 fixed for the job types.

### Fixed

- **A copy assertion in the node-description tests could never fail.** The word-boundary escapes in `/\bUrl\b/` and `/\bId\b/` had been written as literal backspace characters, so the pattern matched nothing and the check that the asset field list spells `URL` and `ID` in capitals was inert. This is the same defect 0.3.0 fixed in the callback tests, in a second file that was missed. The assertion passes now that it runs.

## 0.3.2 - 2026-08-20

### Added

- **The nodes can be found by what they do.** Neither codex declared an `alias`, which is the field n8n's node search reads, so the only term that surfaced these nodes was the brand name: searching `ffmpeg`, `compose`, `upscale`, `caption`, `transcode` or `AI` returned nothing at all. The action node now carries terms for every live job type and the trigger carries its own. Draft lanes are deliberately absent, because answering a search for something the API will refuse is worse than not appearing.

## 0.3.1 - 2026-08-20

### Fixed

- **Opening the panel filled parameters in by itself, and the job was then refused or quietly changed.** n8n draws a number parameter with element-plus's InputNumber, which turns an empty input into `0` as it mounts and writes that straight back into the mapped value. Opening a node was enough to do it and saving made it stick: `ffprobe`, `ffmpeg` and `compress.target` answered `Invalid job parameters: Too small: expected number to be >0` for a **Timeout** nobody had touched, and a freshly dropped `image.upscale` node arrived carrying `passes: 0`, which is refused, alongside `latentNoise: 0` and `seed: 0`, which are not refused at all, since a seed of zero is a perfectly good seed, so it silently pinned a generation meant to stay random. Clearing the box did not help either, because reopening the node put the `0` straight back. Nothing n8n saves tells that `0` apart from one somebody typed: the schema entry beside it is byte-identical either way. Dropping zeros on the way out would therefore have traded a loud failure for a silent one, so the fix is to stop n8n inventing the value. A parameter it cannot draw empty, meaning a number the job type gives no default for, is now offered through n8n's own **Add parameter** menu rather than drawn, so nothing is sent for one until it is asked for, and whatever the form does show is sent exactly as it stands, `0` included. A number the job type does give a default for is left alone: n8n pre-fills it, so its input never mounts empty and there was never anything to invent. This is n8n's behaviour rather than this node's: its own Postgres, Airtable, Google Sheets and Data Table nodes forward the invented `0` too, and it stays invisible for them because `0` in a spreadsheet cell or an integer column is a legal value. A node saved by an earlier version keeps the field list it saved, so a **Timeout** already sitting at `0` stays on the form until it is removed with the bin icon beside it or the job type is picked again.
- **A parameter n8n had marked as unfilled could still be sent, as `null`.** `null` is the resource mapper's own word for a field left empty; n8n's editor prunes those before saving, but a workflow assembled through the REST API or a builder keeps them, and Rendobar refuses a `null` where it wants a number. They are dropped now instead of forwarded. Every other value belongs to whoever set it and goes out untouched.

## 0.3.0

### Fixed

- **The Rendobar Trigger could never activate.** It posted `{ url, events }` to `POST /webhooks/endpoints`, but the API requires `{ name, url, subscribedEvents }`. `name` was missing and `events` was not a schema key, so every activation was rejected with a 400. The node now sends a name derived from the workflow and node name (trimmed to the API's 50-character limit) and the correct `subscribedEvents` key.
- **Idempotency keys could collide and silently return the wrong job.** The key was `n8n:<executionId>:<itemIndex>`, so two Rendobar nodes in one workflow, or two passes of a Loop Over Items, produced the same key. The API treats a repeated key as a hit and returns the first job with no error, so the second node handed back the first node's result. The key now includes the node ID and the run index, and is still stable across a retry of the same step.
- **The trigger no longer stores the webhook signing secret.** n8n's workflow static data is unencrypted and travels in workflow exports, and nothing read the secret back. Deactivating a trigger also clears a secret stored by earlier versions.
- **The build could emit an incomplete `dist/`.** `n8n-node build` deletes `dist/` and then runs `tsc`, but the TypeScript incremental cache survived the delete, so unchanged files were not re-emitted. A local build could produce a package missing `transport.js`, which fails to load in n8n. Incremental compilation is off.
- **The trigger registered an address n8n could not be reached at, so nothing was ever delivered.** n8n builds a production webhook path by percent-encoding the node name and stores that string verbatim, but it matches an inbound request against the path Express has already decoded, so a node name that needed escaping never matches its own registration. The default name, `Rendobar Trigger`, is registered under `rendobar%20trigger` and arrives as `rendobar trigger`: every delivery answered 404, Rendobar retried five times and gave up, and the workflow simply never ran. Nothing on either side reported a fault, because both sides did what they were asked. The address handed to Rendobar now has each path segment encoded once more, so n8n's single decode lands exactly on what it stored; segments that are already decode-stable are untouched, so an address that works today is passed through unchanged, and an endpoint registered by an earlier version is corrected on the next activation. This is n8n's asymmetry rather than this node's: its own nodes break identically, and the effect is normally hidden because a node saved through n8n's API carries a `webhookId` and gets a UUID path with no name in it. A workflow that reached the database another way (`n8n import:workflow`, a restore, an older export) has no `webhookId`, and then the node name is the path. The default name deliberately keeps its space so the case that breaks is the one the node runs by default.
- **A deliberate retry of a submission could no longer submit anything.** Rendobar binds an idempotency key to exactly one job and keeps the binding after that job ends, and it now refuses a key whose job stopped with a code it advertises as retryable rather than handing the dead job back as a 200, which is the right call, since replaying a job that never ran told the caller a retry had succeeded when nothing had. Every component of the key this node builds is stable inside one execution, so a retry inside that execution rebuilt the identical key and met a permanent `CONFLICT`: n8n's own **Retry On Fail** dead-ended, and so did anything else that resubmitted the same item of the same run. n8n gives a node no way to tell which try it is on. `execute()` is re-invoked with everything the node can read unchanged, and there is no attempt counter on the node object, the execution data or the expression proxy, so the node cannot vary the key up front. It reacts instead: when Rendobar reports a key spent, the submission moves onto a fresh key derived from the job the old one holds, and walks that chain as far as the node's own **Max Tries**. The derivation is a pure function of the base key and Rendobar's answer, so two deliveries of one attempt still settle on a single job, and two different submissions still cannot meet. Nothing is duplicated: Rendobar only refuses a key once the job holding it stopped before reaching a runner.
- **The guidance for `CONFLICT` said nothing about what had happened.** "Whatever this applies to is already in a state that rules it out" is true of every 409 and useful for none of them. A spent idempotency key now gets its own message naming the job the key is bound to, saying that the job stopped without producing a result, and pointing at the parameter that moves it; the job ID rides along on the item so a workflow can open it with **Get**. The general line now names the three conflicts the API actually sends rather than describing them in the abstract.
- **`Wait for Completion` and `Callback URL` together parked an execution for good.** Both could be set on one submission, and nothing said not to, since the advice for a slow `Wait for Completion` is a callback, and turning the first one off was never mentioned. The result is deterministic rather than a race: Rendobar calls the resume URL the moment the job ends, the execution is still inside this node's poll loop so n8n answers 409 (`the execution is running already`), and the five delivery retries run out over the following few minutes. The poll then returns, the execution reaches the Wait node, and nothing will ever arrive again; a Wait node on a webhook resume has no `Limit Wait Time` by default, so it waits forever. The combination is now refused before the job is submitted, naming both parameters and saying which to drop, so it costs a run rather than a job. Both parameters stay visible: hiding one would leave an already-built workflow reading a panel that no longer matches what it saved.
- **The claim that "a parked execution is never left waiting" was not true, and it was the reason nobody set a timeout.** Rendobar calls on every ending, but an undeliverable call is retried five times over roughly five minutes and then dropped, so an n8n that is restarting, redeploying, behind a dropped tunnel, or simply slow to reach the Wait node misses it permanently. The README, the `Callback URL` hint and this changelog said otherwise. They now describe the window as bounded and point at the mitigation that was missing entirely: **the Wait node's own `Limit Wait Time`**, which is off by default and is the only thing that releases an execution the callback never reached. The example workflow sets it. The test that pinned the sentence now pins the behaviour instead: that the two delivery routes are refused together, and that no copy promises what the retry window cannot keep.
- **The retryable job-code fallback had gone stale, reporting jobs that never ran as terminal.** It listed four codes and claimed `DISPATCH_ERROR` was what the API's own set names; `DISPATCH_ERROR` is in fact the retired name for the dispatch family and nothing has written it in production for some time. `DISPATCH_UNAVAILABLE`, `PROVIDER_CLEARED` and `P1_EXECUTION_ERROR` were missing, so a workflow routing on `retryable` treated a job no runner ever saw as something to go and fix by hand. The set now mirrors the API's, `DISPATCH_ERROR` is kept for jobs old enough to carry it, and each of these codes has guidance that matches its retryability instead of falling through to "open the job and see what the runner reported". `PROVIDER_CRASHED` stays deliberately absent: a crashed run did run and was billed, so advertising it retryable is a poison-pill loop with compounding spend. The fallback is still only a fallback; an explicit `retryable` from the API wins either way.
- **`Get Many` could hand out the same job twice.** `GET /jobs` pages by offset over creation time with no tiebreaker under it, and jobs submitted together really do share a millisecond, so two page queries can order those rows differently and put one of them in both pages. A job created while a `Return All` is walking does the same by shifting every row behind it. Pages are now de-duplicated on job ID, so a job is never returned twice. A row that slipped the other way, out of the window between two requests, cannot be recovered from the client and is documented as such: `Return All` is not a consistent snapshot, and `Created Before` is the way to freeze the set.
- **A copy assertion in the callback tests could never fail.** The word-boundary escapes in its regular expression had been written as literal backspace characters, so the pattern matched nothing and the banned-word check on the `Callback URL` hint was inert.
- **The idempotency key collided on every AI-tool call, silently returning the wrong job.** The key was built from execution, node, run and item alone. When the node runs as a tool all four are fixed for the whole agent run, and `POST /jobs` looks a repeated key up on `(org, key)` without ever comparing payloads, so an agent rendering clip A and then clip B got clip A's job back as the answer for B, with B's parameters discarded, billed once, and nothing raised. The key now includes a fingerprint of the submission, which differs between requests and is identical on a retry, so dedupe-on-retry still holds.
- **The run index was read through a method the AI-tool context does not have.** `getExecuteData()` is absent from n8n's supply-data shape, and `?.` guards the result rather than the call, so the tool path was either a hard `TypeError` or a silent zero. It is feature-detected now. `getNextRunIndex()` is deliberately not used as a fallback; see below.
- **A full queue was retried, re-billing work that had already run.** `QUEUE_FULL` answers 429, which the node always retried on the reasoning that a throttled request never ran. That is true of `RATE_LIMITED` but not of `QUEUE_FULL`, which is raised after the compose-assist window has probed every input asset and run a model over them, all billed and all repeated on each retry. A queue does not drain inside a backoff measured in seconds either. It is now reported as retryable-by-the-user but never retried inline.
- **`Get Many` could read a row twice and end a `Return All` early.** Paging advanced the offset by the number of rows that survived narrowing rather than the number the API sent, so a single non-object row shifted the window and, being a short page, read as the end of the list.
- **`Get Many` could return more rows than `Limit`.** A whole page was pushed before the limit was tested. Pages are trimmed to the remaining budget.
- **A failed download leaked its socket.** With `encoding: 'stream'`, a non-2xx still yields a live stream; it was thrown past without being closed.
- **The upload size guard missed a file longer than declared.** When the declared size divided evenly into parts, every part came back full and the byte count matched exactly while the remainder never shipped. The source is now checked for leftovers.
- **`NOT_CONFIGURED` was reported as retryable**, contradicting its own guidance to contact support. Retryability now honours the code where the code is decisive, not only the HTTP status.
- **The retryable job-code fallback named a code the API never sends.** `DISPATCH_ERROR` is what the API's own set lists, but the dead-letter consumer writes `DISPATCH_EXHAUSTED`, which was missing.
- **`CONFLICT` guidance assumed a job.** The trigger hits the same code when the account is already at its webhook endpoint limit, and was shown job-flavoured advice.
- **`QUEUE_EXPIRED` and `HTTP_ERROR` had no guidance** and fell through to the generic line.
- **An empty `httpCode` was reported as the status `HTTP_0`**, because `Number('')` is `0` and `0` is finite.
- **A date filter that resolved to a number was dropped in silence.** The value was narrowed to a string before parsing, so anything else vanished instead of being used or reported.
- **The credential test did not trim the base URL** the way the node does, so a trailing slash made the Test button fail on a credential that worked at run time.
- **`Max Wait (Seconds)` could overshoot by a whole poll interval**, because the deadline was only tested at the top of the loop.
- **A single-buffer upload was copied for nothing**, a `Buffer.concat` on a one-element array, at that point up to 100 MB.
- **Uploading a large file could exhaust memory, and files over ~2 GB could not be uploaded at all.** The whole file was read into a single `Buffer` before anything was sent, which defeats n8n's filesystem-backed binary mode and hits Node's maximum buffer length well below the 10 GB the Pro plan accepts as job input. The file is now read a chunk at a time and sent straight to storage, so peak memory is one upload part (100 MB) regardless of file size.
- **Downloading an output file buffered the whole thing twice.** `Download Output File` read the response as an `arraybuffer` and then copied it into a `Buffer`. It now streams the response into n8n's binary store.
- **No request had a timeout or a retry.** n8n's HTTP helper has neither by default, so a stalled connection held the execution open and a single 503 lost the item. Every request now carries a 30-second timeout (ten minutes for file transfers) and up to two retries with exponential backoff plus jitter, honouring `Retry-After` in both forms HTTP allows. Throttled requests (429) always retry; stalled ones retry only where repeating cannot duplicate anything.
- **Invalid JSON in `Inputs (JSON)` surfaced as `Unexpected token ... in JSON`.** It now reports which parameter is at fault and what shape it wants.
- **The trigger could go silently dead.** Activation trusted the endpoint ID stored in the workflow, so if the registration had been removed on Rendobar's side (a failed deactivation, or by hand in the dashboard) n8n skipped re-registering and the workflow never fired again. Activation now verifies the registration, re-registers when it is gone, and repairs a drifted URL or event list in place instead of creating a duplicate.
- **A stopped job told you nothing under the default output.** `Simplified` omitted `error`, so a failed job arrived as a bare `status: "failed"`. `error` is now part of the simplified projection; because a job is either complete or stopped, an item still never carries more than ten fields.
- **The trigger's webhook calls raised raw HTTP errors.** Registration and removal now report what happened and how to get unstuck, like the rest of the node.
- **An upload whose byte count did not match what was declared assembled a truncated file in silence.** Rendobar sizes the transfer from the count sent at init, so a file that read back short or long produced a wrong object with no complaint. The bytes are counted as they go and a mismatch stops the item.
- **`Limit`, `Poll Interval` and `Max Wait` were only bounded in the editor.** `typeOptions.minValue` does not constrain an expression, so a poll interval of zero would spin against the API and a negative limit is read by SQLite as "no limit". The floors are enforced at run time too.
- **`Wait for Completion` gave up silently** when the submission came back without a job ID, handing over an unfinished job as though it had finished. It now says so.
- **The `Fields` dropdowns were sorted by field name, not by the label shown.** The acronym overrides moved several entries out of order (`ETA`, `Org ID`, `Web URL`). They now sort on what the user reads.
- **`Idempotency Key`.** Rendobar keeps one job per key, and until now the key was always the one the node derived from the execution, the node, the run, the item and a fingerprint of the submission. That covers a repeat inside one execution and nothing wider: a fresh execution has a fresh ID, so the same order submitted by two runs was two jobs. Setting this ties the job to something of your own that outlives an execution, and gives a deliberate retry a value you can vary. A key set by hand is sent exactly as written and is never varied by the node. It states which submissions are the same submission, and only its author knows what changing it would mean, so a spent one is reported rather than worked around.
- **A per-job `Callback URL`, which is how a job running for hours is handled.** Jobs run up to an hour on Free and nine on Pro, and `Wait for Completion` cannot reach that: it holds the execution open and occupies a worker for the whole run. `POST /jobs` takes a callback Rendobar posts the finished job to, and that maps onto n8n's own pattern for a slow API. Set `Callback URL` to a Wait node's `{{ $execution.resumeUrl }}` and n8n parks the execution instead of holding it, with per-job correlation by construction and no cap to guess. Rendobar calls on every ending, including a job that stopped or was cancelled, but delivery is best effort: an unanswered call is retried five times over roughly five minutes and then dropped, so the recipe pairs it with the Wait node's own `Limit Wait Time`. `Wait for Completion` has to be off, and the node refuses the two together. The address is checked before the job is submitted, because Rendobar delivers over public HTTPS and a `localhost` n8n is not reachable from it. There is a README recipe and an importable example workflow.
- **`Callback Headers`**, sent with the callback so the receiver can tell a genuine call apart from anything else that finds the address. On a Wait node these pair with its own Header Auth. Names beginning with `X-Rendobar-` are refused, since Rendobar puts its delivery details there.
- **`Specify Parameters`, with a `Using JSON` mode.** Parameters came only from the generated form, which is built from the flat field list `GET /jobs/types/:type/schema` projects. Three of the nine live job types describe their parameters as a choice between shapes instead, so that projection is empty for them: `compose` is an `anyOf`, `image.generate` and `image.edit` are `oneOf`. The panel rendered nothing, `params` went out as `{}` and the API refused the job, with no way round it. **The compose lane and the whole generation lane were unreachable from n8n.** `Parameters (JSON)` takes the object directly, and the notice on an empty panel now says which of the two cases it is rather than always claiming the job type takes no parameters.
- **`Job` is a resource locator.** `Get` and `Cancel` now let you pick from your recent jobs, paste an ID, or paste a dashboard link, which the node parses. n8n's UX guidelines ask for a resource locator wherever a single item is selected. **This replaces the plain `Job ID` text field**; a workflow saved with an earlier version keeps executing, but the value has to be re-picked in the editor.
- **Structured failure output.** With `Continue On Fail` on, the item now carries `code`, `retryable`, `failedPhase`, `httpStatus` and `jobId` beside the `error` message, so an If or Switch node can route a retryable stall differently from a configuration slip. Every operation reports the same shape.
- **An `Output` parameter on the File resource**, with the same three modes the Job resource has. An uploaded file's record carries 21 fields, over n8n's ten-field guideline for nodes usable as AI tools. `Simplified` keeps the URL, filename, type, size, status and timings and drops the storage bookkeeping (`orgId`, `createdBy`, `scope`, `kind`, `etag`, `checksum`). **This changes the default output shape of `File > Upload`.** Set `Output` to `Raw` to keep the previous behaviour.
- **A `Sort` collection on `Get Many`**, ordering by creation time, duration or cost, ascending or descending. Placed below `Filters`, per the guidelines.
- **`Created After` and `Created Before` filters** on `Get Many`.
- **A test suite for the verification guidelines themselves**: no file-system or environment access in the build, no runtime dependencies, MIT, English only, masked credential fields, plus tests that the README's example workflows still match the node's parameters.
- **The API boundary is parsed rather than asserted.** `shared/transport.ts` previously handed back `any` and every caller cast its way to a shape nothing had checked. Responses are now narrowed through total type guards, leaving a single documented assertion where the untyped value enters.

### Added

- **`Get Many` on the Job resource**, over `GET /jobs`. Supports `Return All` with paging, a `Limit`, and filters for status, job type and originating client.
- **A `Resource` selector** (`Job`, `File`). Job operations and the file upload were previously one flat list.
- **An `Output` parameter** on job operations, with `Simplified` (default), `Raw` and `Selected Fields`. A raw job carries around 32 top-level fields, over n8n's ten-field guideline for nodes that are usable as AI tools. **This changes the default output shape.** Set `Output` to `Raw` to keep the previous behaviour.
- **Light and dark icon variants** for the node, the trigger and the credential. The icons are also 95% smaller (4.7 KB each, down from 104 KB).
- **`npm run test`**, which runs lint, build and a unit suite (`node:test`, no extra dependencies). `npm run test:unit` runs the suite alone against `dist/`.
- **An example-workflow section in the README**, plus troubleshooting and a table of contents.

### Changed

- Operation `action` strings dropped their articles (`Cancel a job` is now `Cancel job`), per n8n's UX guidelines.
- The two binary-field placeholders gained the `e.g.` prefix.
- The failed-job error reads `Rendobar could not complete job <id>` and now carries a description telling you how to get unstuck. The wait-timeout error was split the same way.
- `@n8n/node-cli` is pinned to `^0.41.2` instead of `*`.

## 0.2.0

- Send `X-Rendobar-Client` for usage attribution.
- Migrate file upload to the `/assets` presigned flow.
- Stop shipping source maps; fix a stale job-type placeholder.
