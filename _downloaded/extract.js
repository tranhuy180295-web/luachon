const fs = require('fs');
const js = fs.readFileSync(__dirname + '/index-DEONn8LX.js', 'utf8');

// Extract all strings with Vietnamese characters
const strings = new Set();
const re = /"((?:[^"\\]|\\.)*)"/g;
let m;
while ((m = re.exec(js)) !== null) {
  try {
    const s = JSON.parse('"' + m[1] + '"');
    if (/[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđÀÁẢÃẠĂẰẮẲẴẶÂẦẤẨẪẬÈÉẺẼẸÊỀẾỂỄỆÌÍỈĨỊÒÓỎÕỌÔỒỐỔỖỘƠỜỚỞỠỢÙÚỦŨỤƯỪỨỬỮỰỲÝỶỸỴĐ]/.test(s) && s.length > 2) {
      strings.add(s);
    }
  } catch {}
}

console.log('=== VIETNAMESE STRINGS ===');
[...strings].sort().forEach(s => console.log(s));

// Routes
const routes = [...js.matchAll(/path:"([^"]+)"/g)].map(x => x[1]);
console.log('\n=== ROUTES ===');
[...new Set(routes)].forEach(r => console.log(r));

// localStorage keys
const lsKeys = [...js.matchAll(/localStorage\.(?:get|set)Item\("([^"]+)"/g)].map(x => x[1]);
console.log('\n=== localStorage keys ===');
[...new Set(lsKeys)].forEach(k => console.log(k));

// Find large data arrays (criteria/questions)
const criteriaIdx = js.indexOf('criteriaData');
const questionsIdx = js.indexOf('questions');
console.log('\ncriteriaData at:', criteriaIdx);
console.log('questions at:', questionsIdx);

// Extract function names that look like pages
const pageFns = [...js.matchAll(/function ([a-zA-Z]{2}B)\(\)/g)].map(x => x[1]);
console.log('\n=== Page functions ===');
pageFns.forEach(f => console.log(f));
