export let Member;
(function (_Member) {
  let role = function (role) {
    role["VIEWER"] = "viewer";
    role["EDITOR"] = "editor";
    role["OWNER"] = "owner";
    role["NO_PERMISSION"] = "no_permission";
    return role;
  }({});
  _Member.role = role;
  let status = function (status) {
    status["JOINING"] = "joining";
    status["ACTIVE"] = "active";
    status["REMOVED"] = "removed";
    status["DECLINED"] = "declined";
    status["REMOVING"] = "removing";
    status["CANCELED"] = "canceled";
    return status;
  }({});
  _Member.status = status;
})(Member || (Member = {}));