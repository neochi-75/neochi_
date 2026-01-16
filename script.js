const jobs = [
  // --- 初期職 ---
  { id:"senshi", name:"戦士", role:"前衛", desc:"高耐久の壁役。パーティの盾。", weapon:"片手剣 / 両手剣", armor:"重鎧", skill:"真・やいばくだき / ロストアタック" },
  { id:"souryo", name:"僧侶", role:"回復", desc:"回復・蘇生・補助すべての要。", weapon:"スティック / ヤリ", armor:"ローブ", skill:"聖女の守り / ベホマラー" },
  { id:"mahou", name:"魔法使い", role:"後衛", desc:"呪文火力トップクラス。", weapon:"両手杖", armor:"ローブ", skill:"メラガイアー / マヒャド" },
  { id:"butou", name:"武闘家", role:"前衛", desc:"会心と手数で攻める高速アタッカー。", weapon:"ツメ / 棍", armor:"軽鎧", skill:"ライガークラッシュ / 一喝" },
  { id:"touzoku", name:"盗賊", role:"補助", desc:"妨害とアイテム支援に優れる。", weapon:"短剣 / ムチ", armor:"軽鎧", skill:"ヴェレノーマ / サプライズラッシュ" },
  { id:"tabigei", name:"旅芸人", role:"補助", desc:"回復・補助・攻撃すべてをこなす万能職。", weapon:"短剣 / ブーメラン / 棍", armor:"軽鎧", skill:"ハッスルダンス / ゴッドジャグリング" },

  // --- 上級職 ---
  { id:"batomasu", name:"バトルマスター", role:"前衛", desc:"物理火力最強格。", weapon:"片手剣 / 両手剣 / ハンマー", armor:"軽鎧", skill:"天下無双 / 不死鳥天舞" },
  { id:"paradin", name:"パラディン", role:"前衛", desc:"鉄壁の守りで仲間を守る盾役。", weapon:"ヤリ / ハンマー", armor:"重鎧", skill:"大ぼうぎょ / パラディンガード" },
  { id:"masen", name:"魔法戦士", role:"補助", desc:"フォース付与と必殺管理の要。", weapon:"弓 / 片手剣", armor:"軽鎧", skill:"クロックチャージ / フォースブレイク" },
  { id:"ranger", name:"レンジャー", role:"補助", desc:"デバフ・支援・蘇生補助が強力。", weapon:"ブーメラン / 弓", armor:"軽鎧", skill:"レボルスライサー / まもりのきり" },
  { id:"kenja", name:"賢者", role:"回復", desc:"回復と攻撃を両立できる万能職。", weapon:"両手杖 / ブーメラン", armor:"ローブ", skill:"きせきの雨 / ドルモーア" },
  { id:"superstar", name:"スーパースター", role:"補助", desc:"魅了・妨害・支援のトリッキー職。", weapon:"ムチ / 扇", armor:"ローブ", skill:"ボディーガード呼び / ゴッドジャグリング" },

  // --- 追加職 ---
  { id:"mamono", name:"まもの使い", role:"前衛", desc:"火力特化の超攻撃職。", weapon:"ツメ / 両手剣", armor:"軽鎧", skill:"ウォークライ / ビーストファング" },
  { id:"dougu", name:"どうぐ使い", role:"補助", desc:"道具強化と補助でパーティを支える。", weapon:"ブーメラン / ヤリ", armor:"軽鎧", skill:"強化ガジェット零式 / 磁界シールド" },
  { id:"odoriko", name:"踊り子", role:"前衛", desc:"状態異常と攻撃を両立する前衛。", weapon:"短剣 / 扇", armor:"軽鎧", skill:"荒神の舞 / 毒霧のタクト" },
  { id:"uranai", name:"占い師", role:"補助", desc:"タロットを駆使する戦術職。", weapon:"棍 / 両手杖", armor:"ローブ", skill:"皇帝のカード / 塔のカード" },
  { id:"asobi", name:"遊び人", role:"補助", desc:"ランダム効果が特徴のネタ職。", weapon:"ブーメラン / 扇", armor:"軽鎧", skill:"ハッスルダンス / ぱふぱふ" },
  { id:"death", name:"デスマスター", role:"回復", desc:"死霊召喚と蘇生に優れる後衛。", weapon:"鎌 / 両手杖", armor:"ローブ", skill:"死霊召喚 / 反魂の秘術" },
  { id:"makenshi", name:"魔剣士", role:"前衛", desc:"闇属性特化の高火力前衛。", weapon:"鎌 / 片手剣", armor:"軽鎧", skill:"ダークマター / 煉獄魔斬" },
  { id:"kaizoku", name:"海賊", role:"後衛", desc:"大砲による超遠距離攻撃が強力。", weapon:"ブーメラン / オノ", armor:"軽鎧", skill:"大砲設置 / 砲撃ブースト" },
  { id:"guardian", name:"ガーディアン", role:"前衛", desc:"味方を守ることに特化した守護職。", weapon:"ヤリ / 片手剣", armor:"重鎧", skill:"天光の護り / 退魔の鏡" },
  { id:"ryujutsu", name:"竜術士", role:"後衛", desc:"土呪文とドラゴラム変身が特徴。", weapon:"両手杖", armor:"ローブ", skill:"エレメントブースト / ドラゴラム" },
  { id:"inja", name:"隠者", role:"回復", desc:"自動回復と継続支援に長ける。", weapon:"スティック", armor:"ローブ", skill:"いやしの波動 / 精霊の加護" }
];


let filterRole = "all";

function render() {
  const list = document.getElementById("jobList");
  if (!list) return;
  list.innerHTML = "";

  const search = document.getElementById("search").value;

  jobs.filter(j =>
    (filterRole === "all" || j.role === filterRole) &&
    j.name.includes(search)
  ).forEach(job => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <h3>${job.name}</h3>
      <p>役割：${job.role}</p>
      <p>武器：${job.weapon}</p>
      <p>防具：${job.armor}</p>
      <p>スキル：${job.skill}</p>
    `;
    list.appendChild(div);
  });
}

function setFilter(role) {
  filterRole = role;
  render();
}

document.getElementById("search")?.addEventListener("input", render);
render();
