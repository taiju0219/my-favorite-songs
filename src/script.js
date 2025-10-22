// 1. 好きな音楽のデータ（配列）を定義
const favoriteSongs = [

    { 
        title: "鳥居の下で待ち合わせ", 
        artist: "羊の群れは笑わない", 
        comment: "キタニタツヤの前身バンド「羊の群れは笑わない」の代表曲。イントロのギターアルペジオを2秒聴くともう引き込まれる。こんな儚いギターソロ聴いたことない。この曲を聴くと、自分も月曜日の夜に待ち合わせしている気持ちになる。ドラムむずそう。",
        photo: "src/img/torii.jpeg", // ★写真は慣習的にsrc/imgフォルダに保存
        mvLink: "https://youtu.be/x1TYlT9TD40?si=tk83p5E8FzFDm3Dk",
        appleLink:"https://music.apple.com/jp/album/%E9%B3%A5%E5%B1%85%E3%81%AE%E4%B8%8B%E3%81%A7%E5%BE%85%E3%81%A1%E5%90%88%E3%82%8F%E3%81%9B/1501288254?i=1501288644"
    },
    {
        title: "夜行列車",
        artist: "anica",
        comment: "ボーカル+バッキングから始まり、イントロのギターが続くのがいい。ギターリフがボーカルのメロディーをなぞっているところも更にいい。",
        photo: "src/img/yakoressha.jpeg", // ★写真は慣習的にsrc/imgフォルダに保存
        mvLink: "https://youtu.be/popnnB6oTdk?si=N0oJr67yUkS0EHVH",
        appleLink:"https://music.apple.com/jp/album/%E5%A4%9C%E8%A1%8C%E5%88%97%E8%BB%8A/1748959266?i=1748959792"
    },
    {
        title: "Goodbye Los Angeles",
        artist: "ELLEGARDEN",
        comment: "アメリカの田舎の夕方。ELLEGARDENは活動再開してから平成の洋楽みたいな曲が多くなったが、そのうちの1曲。洋楽みたいになってからも、重たいドラムとルートを徹底するベースが生み出す重厚感は変わらない。",
        photo: "src/img/goodbye.jpeg", // ★写真は慣習的にsrc/imgフォルダに保存
        appleLink:"https://music.apple.com/jp/album/goodbye-los-angeles/1659013026?i=1659013331"
    },
    {
        title: "ニコマコス",
        artist: "May Forth",
        comment: "シンプルなギター、ベース、ドラムを演奏しながらメンバーみんなで歌う、こういうバンドが一番いい。元気出る。ちなみにニコマコスとは昔の偉い人の名前らしい",
        photo: "src/img/Nicomachus.jpeg", // ★写真は慣習的にsrc/imgフォルダに保存
        mvLink:"https://youtu.be/Ahs3LQLjG1I?si=ApH-lsSzEUwnGcc-",
        appleLink:"https://music.apple.com/jp/album/%E3%83%8B%E3%82%B3%E3%83%9E%E3%82%B3%E3%82%B9/1681525961?i=1681526431",
    },

    // あなたの好きな音楽を追加してください！
];

// 2. HTMLのリスト要素（<ul id="music-list">）を取得
const musicList = document.getElementById('music-list');

// 3. 音楽データ配列をループ処理してHTML要素を生成
// 3. 音楽データ配列をループ処理してHTML要素を生成
favoriteSongs.forEach(song => {
    // リストアイテム (<li>) を作成
    const listItem = document.createElement('li');

    // YouTubeリンクのHTMLを格納する変数
    let mvLinkHtml = '';
    let appleLinkHtml = '';

    // ★修正点: mvLinkが存在する場合にのみHTMLを生成
    if (song.mvLink) {
        mvLinkHtml = `
            <a href="${song.mvLink}" target="_blank" class="mvLink">
                YouTubeで聴く ▶
            </a>
        `;
    }
    if (song.appleLink) {
        appleLinkHtml = `
            <a href="${song.appleLink}" target="_blank" class="appleLink">
                Apple Musicで聴く ♫
            </a>
        `;
    }

    // リストの中身をHTMLとして設定 (タイトル、アーティスト、コメント、写真、リンク)
    listItem.innerHTML = `
        <div class="song-card ${song.title}"> <img src="${song.photo}" alt="「${song.title}」の画像が表示できません" class="photo"> <div class="song-info">
                <h3>${song.title}：${song.artist}</h3>
                <p class="comment">💬 ${song.comment}</p>
                ${mvLinkHtml}
                ${appleLinkHtml}
                </a>
            </div>
        </div>
    `;

    // 作成したリストアイテムを <ul id="music-list"> に追加
    musicList.appendChild(listItem);
});