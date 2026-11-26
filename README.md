# Mint Info Diff

Compare two public Cashu mint information snapshots locally. Open index.html, choose **Load worked example**, then compare your own snapshots. The example shows a lower NUT-04 maximum and a changed NUT-09 support flag.

The page compares advertised settings. It does not connect to a mint or check a balance. A missing field is displayed as absent. Reordering a NUT-04 or NUT-05 method list has no effect on the result. Numeric magnitudes beyond JavaScript’s safe integer range stop the comparison, including values nested inside payment methods. Monetary limits should be supplied as integers in the units advertised by the mint.

Run the regression checks with `node test.cjs` in the extracted folder. There are no package dependencies. The source and its MIT license are included.

Built in November 2026 with AI assistance.
