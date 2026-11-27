# Mint Info Diff

[Open the browser demo](https://mint-info-diff.charlielee960216.chatgpt.site/) and select **Load worked example** to try it without downloading anything.

### Try a NUT-05 change

Paste these into the before and after fields. Both describe the same two payment methods in different orders. Only the `disabled` flag changes.

**Before**

```json
{"nuts":{"5":{"methods":[{"method":"bolt11","unit":"sat","max_amount":500},{"method":"bolt11","unit":"usd","max_amount":2}],"disabled":false}}}
```

**After**

```json
{"nuts":{"5":{"methods":[{"method":"bolt11","unit":"usd","max_amount":2},{"method":"bolt11","unit":"sat","max_amount":500}],"disabled":true}}}
```

Expected result: one row, `NUT-5 / disabled`, from `false` to `true`. Change the after flag back to `false` and compare again to see zero changes. Both examples use synthetic values.

Compare two public Cashu mint information snapshots locally. Open index.html, choose **Load worked example**, then compare your own snapshots. The example shows a lower NUT-04 maximum and a changed NUT-09 support flag.

The page compares advertised settings. It does not connect to a mint or check a balance. A missing field is displayed as absent. Reordering a NUT-04 or NUT-05 method list has no effect on the result. Numeric magnitudes beyond JavaScript’s safe integer range stop the comparison, including values nested inside payment methods. Monetary limits should be supplied as integers in the units advertised by the mint.

Run the regression checks with `node test.cjs` in the extracted folder. There are no package dependencies. The source and its MIT license are included.

### Compare saved snapshots in a script

From the GitHub checkout, run `node compare.cjs before.json after.json` with two local [NUT-06 mint information](https://cashubtc.github.io/nuts/06/) snapshots. The command prints a JSON array. Exit status 0 means the compared settings match, 1 means they changed, and 2 means the command could not complete. Diagnostics go to standard error. Added settings omit `before`; removed settings omit `after`. An explicit JSON null is preserved.

To compare a freshly generated snapshot without saving a second file, pipe its JSON output to `node compare.cjs before.json -`. To supply the older snapshot through standard input instead, use `node compare.cjs - after.json`. Only one argument can be `-`. UTF-8 snapshots with an initial byte-order mark are accepted by the CLI.

For the NUT-05 example above, the output is `[{"setting":"NUT-5 / disabled","before":false,"after":true}]`. The comparison covers `nuts`, `name`, `version`, `pubkey`, `motd`, and `max_array_length`. Changes only to other top-level fields, including the response timestamp, produce an empty array.

Built in November 2026 with AI assistance.
