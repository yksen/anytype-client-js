export let Sort;
(function (_Sort) {
  let sort_type = function (sort_type) {
    sort_type["ASC"] = "asc";
    sort_type["DESC"] = "desc";
    sort_type["CUSTOM"] = "custom";
    return sort_type;
  }({});
  _Sort.sort_type = sort_type;
})(Sort || (Sort = {}));