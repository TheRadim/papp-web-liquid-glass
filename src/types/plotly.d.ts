declare module "@/vendor/plotly-insights.min.cjs" {
  type PlotlyObject = Record<string, unknown>;

  const Plotly: {
    react: (root: HTMLElement, data: PlotlyObject[], layout?: PlotlyObject, config?: PlotlyObject) => Promise<unknown>;
    purge: (root: HTMLElement) => void;
  };

  export default Plotly;
}
