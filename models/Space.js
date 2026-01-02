export let Space;
(function (_Space) {
  let object = function (object) {
    object["SPACE"] = "space";
    object["CHAT"] = "chat";
    return object;
  }({});
  _Space.object = object;
})(Space || (Space = {}));