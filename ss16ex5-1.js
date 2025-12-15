let str = prompt("nhap mot chuoi ki tu ")
let text =""

let reversedText = text.split("").reverse().join("")
function isPalindrome (text){
   return text === reversedText
}
if (isPalindrome(str)) {
   alert("Chuỗi bạn nhập là chuỗi đối xứng ");
 } else {
   alert("Chuỗi bạn nhập KHÔNG phải là chuỗi đối xứng ");
 }
 