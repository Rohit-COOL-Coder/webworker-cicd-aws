import React, { useEffect, useState } from "react";

Array.prototype.mymap = function (cb) {
  let result = [];
  for (let i = 0; i < this.length; i++) {
    result.push(cb(this[i], i, this));
  }
  return result;
};
function Users() {
  let nums = [3, 6, 8, 5, 9, 4, 6];

  let result = nums.mymap((num) => {
    return num * 1;
  });

  console.log("result", result);

  return <div>Users</div>;
}

export default Users;
