var P=parseFloat(prompt("Nhập số tiền vay:"));
var r=parseFloat(prompt("Nhập lãi xuất (%/năm):"));
var n=parseInt(prompt("Nhập số năm vay:"));
var F=P*r*n/100;
var S=P+F;
document.write("Số tiền lãi phải trả: "+F+"<br>");
document.write("Số tiền phải trả: "+S);