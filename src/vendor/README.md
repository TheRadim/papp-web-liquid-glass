# Vendored code

`plotly-insights.min.cjs` is Plotly 4.0.0 (MIT) with only the chart types the
Insights page draws. It is about half the size of the full library. Do not edit it.

To add a chart type or update Plotly, rebuild it with Plotly's own command
(Node 22) and copy the result here:

```bash
git clone --depth 1 --branch v4.0.0 https://github.com/plotly/plotly.js.git
cd plotly.js && npm ci
npm run custom-bundle -- --out insights --traces scatter,bar,heatmap,choropleth,treemap,surface,scatter3d
cp dist/plotly-insights.min.js <this folder>/plotly-insights.min.cjs
```

A chart type that is missing from the list draws as an empty chart, so check the
Insights page after changing it.
