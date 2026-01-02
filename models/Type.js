export let Type;
(function (_Type) {
  let layout = function (layout) {
    layout["ObjectLayoutBasic"] = "basic";
    layout["ObjectLayoutProfile"] = "profile";
    layout["ObjectLayoutAction"] = "action";
    layout["ObjectLayoutNote"] = "note";
    layout["ObjectLayoutBookmark"] = "bookmark";
    layout["ObjectLayoutSet"] = "set";
    layout["ObjectLayoutCollection"] = "collection";
    layout["ObjectLayoutParticipant"] = "participant";
    return layout;
  }({});
  _Type.layout = layout;
})(Type || (Type = {}));