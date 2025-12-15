
let str = prompt("Nhập vào một chuỗi bất kỳ:");


function isPalindrome(text) {
    
let reversedText = text.split("").reverse().join("");
 return text === reversedText;
}

if (isPalindrome(str)) {
  alert("Chuỗi bạn nhập là chuỗi đối xứng ");
} else {
  alert("Chuỗi bạn nhập KHÔNG phải là chuỗi đối xứng ");
}







 
