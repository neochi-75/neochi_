const ends = [
  {
    id: "regina",
    name: "レギロガ",
    desc: "高難度の連携必須ボス",
    jobs: "僧侶・魔剣士・賢者"
  },
  {
    id: "barash",
    name: "バラシュナ",
    desc: "耐性管理が重要なボス",
    jobs: "僧侶・海賊・賢者"
  }
];

const list = document.getElementById("endList");

ends.forEach(e => {
  const div = document.createElement("div");
  div.className = "card";
  div.innerHTML = `
    <h3>${e.name}</h3>
    <p>${e.desc}</p>
    <p><b>おすすめ職:</b> ${e.jobs}</p>
    <a href="end-tool.html?id=${e.id}">▶ 詳細</a>
  `;
  list.appendChild(div);
});
