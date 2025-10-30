
// 用迴圈找出陣列中的字母編碼，檢查編碼差距是不是1來確認連續
// 然後將缺少的字編碼轉回字元。
const chars1 = ["a", "b", "c", "d", "f", "g"];
const chars2 = ["O", "Q", "R", "S"];

function missingChar(chars) {
  for (let i = 0; i < chars.length - 1; i += 1){
    const currentCode = chars[i].charCodeAt(0) 
    const nextCode = chars[i + 1 ].charCodeAt(0)
    
    if (currentCode !== nextCode - 1){
        const missingCode = currentCode + 1
        return String.fromCharCode(missingCode)
    }
  }
}

console.log(missingChar(chars1)); 
console.log(missingChar(chars2)); 
