let paymentInfo = `
Ngân hàng: MB Bank
Chủ tài khoản: AN BAN GIAY
Số tài khoản: 0928858951
Nội dung: Thanh toan don hang
`;

new QRCode(document.getElementById("qrcode"), {
text: paymentInfo,
width: 200,
height: 200
});