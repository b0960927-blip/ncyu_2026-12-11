let i=0, imgArr=new Array();
imgArr[0] = "https://media.istockphoto.com/id/1141529240/zh/%E5%90%91%E9%87%8F/%E7%B0%A1%E5%96%AE%E7%9A%84%E8%98%8B%E6%9E%9C%E5%9C%A8%E6%89%81%E5%B9%B3%E7%9A%84%E9%A2%A8%E6%A0%BC%E5%90%91%E9%87%8F%E4%BE%8B%E8%AD%89.webp?s=612x612&w=is&k=20&c=S9FePyhxRrO6e5MfNb7SR5WgD3D3Qme0obhMbADYOoU=";
imgArr[1] = "https://media.istockphoto.com/id/1439436349/zh/%E7%85%A7%E7%89%87/red-apple-isolated-on-white-background-clipping-path-full-depth-of-field.webp?s=612x612&w=is&k=20&c=aKf-d9QL_d5XtIGDOnS57oRkQXsghzwd0iooSP1U6a0=";
imgArr[2] = "https://buy-obs.line-scdn.net/0hcxGx3AVaPFd6AS_ayNJDAClVMDcFLydVEz8jLw1aYy8EbgNKLWUQbCB3IyArR35JPTgPOQ9eEmQsbhsJLRUYMT5kFTwEMgRIFAEPNQ1KAScrRAtdFgJydw/w360";

function showImg() {
  document.getElementById('ico').src = imgArr[i];
  i = (i+1) % 3;
}

function show() {
  setInterval(showImg, 2000);
}