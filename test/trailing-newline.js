var assert = require("assert");
var fs = require("fs");
var vm = require("vm");
var source = fs.readFileSync(__dirname + "/../src/csonv.js", "utf8");

function parse(csv) {
  function Request() {
    this.open = this.setRequestHeader = this.send = function() {};
    this.responseText = csv;
  }
  var context = { window: {}, XMLHttpRequest: Request };
  return vm.runInNewContext(source + '\nJSON.stringify(Csonv.fetch("data.csv"))', context, { timeout: 500 });
}

var csv = 'id;name\ninteger;string\n1;"a;b"\n2;';
var expected = JSON.stringify([{ id: 1, name: "a;b" }, { id: 2, name: "" }]);

assert.strictEqual(parse(csv), expected);
assert.strictEqual(parse(csv + "\n"), expected);
assert.strictEqual(parse((csv + "\n").replace(/\n/g, "\r\n")), expected);
assert.strictEqual(parse(csv + "\n  \n"), expected);
assert.strictEqual(parse('id;tags\ninteger;strings\n1;'), '[{"id":1,"tags":[]}]');
