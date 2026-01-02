export let View;
(function (_View) {
  let layout = function (layout) {
    layout["GRID"] = "grid";
    layout["TABLE"] = "table";
    return layout;
  }({});
  _View.layout = layout;
})(View || (View = {}));