// 等页面内容加载完成后再执行
document.addEventListener("DOMContentLoaded", () => {
    console.log("网页加载完成！");
  
    // 找到页面上的主标题
    const title = document.querySelector("header h1");
  
    // 给标题加一个点击事件
    title.addEventListener("click", () => {
      // 每次点击切换一下颜色
      if (title.style.color === "rgb(255, 64, 129)") {
        title.style.color = "#ffffff";
      } else {
        title.style.color = "#ff4081";
      }
    });
  });
  