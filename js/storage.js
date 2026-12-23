const Store = {
  key: "khw_results",
  all() { return JSON.parse(localStorage.getItem(this.key) || "[]"); },
  save(r) {
    const a = this.all();
    a.push(Object.assign({ date: new Date().toISOString() }, r));
    localStorage.setItem(this.key, JSON.stringify(a));
  },
  groupOf(code) {
    const n = parseInt(code, 10);
    if (n >= 101 && n <= 199) return "G1";
    if (n >= 201 && n <= 299) return "G2";
    if (n >= 301 && n <= 399) return "G3";
    if (n >= 401 && n <= 499) return "G4";
    return null;
  },
  exportOne(r) {
    const b = new Blob([JSON.stringify(r)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(b);
    a.download = "result_" + r.code + "_" + r.type + ".json";
    a.click();
  },
  importFiles(files, cb) {
    let n = 0;
    [...files].forEach(f => {
      const rd = new FileReader();
      rd.onload = () => {
        try {
          const d = JSON.parse(rd.result);
          (Array.isArray(d) ? d : [d]).forEach(x => this.save(x));
        } catch (e) {}
        if (++n === files.length) cb();
      };
      rd.readAsText(f);
    });
  },
  csv() {
    const a = this.all();
    const h = ["date", "code", "name", "group", "type", "mathScore", "infoScore", "duration"];
    return "\ufeff" + h.join(",") + "\n" + a.map(r => h.map(k => r[k] ?? "").join(",")).join("\n");
  }
};
