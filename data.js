// Từ vựng Minna no Nihongo Sơ cấp I (bài 1–25). Định dạng mỗi dòng: kana|kanji (có thể để trống)|nghĩa tiếng Việt
// Muốn thêm/sửa từ: chỉ cần sửa dòng tương ứng trong bài.
const VOCAB_RAW = {
1: `
わたし|私|tôi
あなた||bạn
あのひと|あの人|người kia
あのかた|あの方|vị kia (lịch sự)
〜さん||anh/chị/ông/bà ~
〜ちゃん||bé ~ (gọi thân mật)
〜くん|〜君|cậu ~ (gọi bạn nam, trẻ nam)
〜じん|〜人|người nước ~
せんせい|先生|giáo viên, thầy/cô
きょうし|教師|giáo viên (nghề nghiệp)
がくせい|学生|học sinh, sinh viên
かいしゃいん|会社員|nhân viên công ty
しゃいん|社員|nhân viên công ty ~
ぎんこういん|銀行員|nhân viên ngân hàng
いしゃ|医者|bác sĩ
けんきゅうしゃ|研究者|nhà nghiên cứu
エンジニア||kỹ sư
だいがく|大学|đại học
びょういん|病院|bệnh viện
でんき|電気|điện, đèn điện
だれ||ai
どなた||vị nào (lịch sự)
〜さい|〜歳|~ tuổi
なんさい|何歳|mấy tuổi
おいくつ||bao nhiêu tuổi (lịch sự)
はい||vâng, dạ
いいえ||không
はじめまして|初めまして|rất hân hạnh được gặp
〜からきました|〜から来ました|tôi đến từ ~
どうぞよろしくおねがいします|どうぞよろしくお願いします|rất mong được giúp đỡ
しつれいですが|失礼ですが|xin lỗi (cho hỏi)
おなまえは?|お名前は?|tên bạn là gì?
アメリカ||Mỹ
イギリス||Anh
インド||Ấn Độ
インドネシア||Indonesia
かんこく|韓国|Hàn Quốc
タイ||Thái Lan
ちゅうごく|中国|Trung Quốc
ドイツ||Đức
にほん|日本|Nhật Bản
フランス||Pháp
ブラジル||Brazil
`,
2: `
これ||cái này
それ||cái đó
あれ||cái kia
この〜||~ này
その〜||~ đó
あの〜||~ kia
ほん|本|sách
じしょ|辞書|từ điển
ざっし|雑誌|tạp chí
しんぶん|新聞|báo
ノート||vở
てちょう|手帳|sổ tay
めいし|名刺|danh thiếp
カード||thẻ
テレホンカード||thẻ điện thoại
えんぴつ|鉛筆|bút chì
ボールペン||bút bi
シャープペンシル||bút chì kim
かぎ|鍵|chìa khóa
とけい|時計|đồng hồ
かさ|傘|ô, dù
かばん||cặp, túi xách
テープ||băng cassette
テープレコーダー||máy ghi âm
テレビ||ti vi
ラジオ||radio
カメラ||máy ảnh
コンピューター||máy vi tính
じどうしゃ|自動車|ô tô
つくえ|机|bàn học
いす|椅子|ghế
チョコレート||sô cô la
コーヒー||cà phê
おみやげ|お土産|quà lưu niệm
えいご|英語|tiếng Anh
にほんご|日本語|tiếng Nhật
〜ご|〜語|tiếng ~
なん|何|cái gì
そう||đúng vậy
あのう||ừm, xin lỗi (ngập ngừng)
ほんのきもちです|ほんの気持ちです|chỉ là chút lòng thành
どうぞ||xin mời
どうも||cảm ơn
ありがとうございます||cảm ơn
`,
3: `
ここ||chỗ này
そこ||chỗ đó
あそこ||chỗ kia
どこ||ở đâu
こちら||phía này, chỗ này (lịch sự)
そちら||phía đó (lịch sự)
あちら||phía kia (lịch sự)
どちら||phía nào, đâu (lịch sự)
きょうしつ|教室|lớp học
しょくどう|食堂|nhà ăn
じむしょ|事務所|văn phòng
かいぎしつ|会議室|phòng họp
うけつけ|受付|quầy lễ tân
ロビー||sảnh
へや|部屋|căn phòng
トイレ||nhà vệ sinh
おてあらい|お手洗い|nhà vệ sinh
かいだん|階段|cầu thang
エレベーター||thang máy
エスカレーター||thang cuốn
じどうはんばいき|自動販売機|máy bán hàng tự động
でんわ|電話|điện thoại
くに|国|đất nước, quê hương
かいしゃ|会社|công ty
うち||nhà (của mình)
くつ|靴|giày
ネクタイ||cà vạt
ワイン||rượu vang
たばこ||thuốc lá
うりば|売り場|quầy bán hàng
ちか|地下|tầng hầm
〜かい|〜階|tầng ~
なんがい|何階|tầng mấy
〜えん|〜円|~ yên
いくら||bao nhiêu tiền
ひゃく|百|trăm
せん|千|nghìn
まん|万|mười nghìn
すみません||xin lỗi
〜をみせてください|〜を見せてください|cho tôi xem ~
じゃ||vậy thì
〜をください||cho tôi ~
イタリア||Ý
スイス||Thụy Sĩ
`,
4: `
おきます|起きます|thức dậy
ねます|寝ます|ngủ
はたらきます|働きます|làm việc
やすみます|休みます|nghỉ ngơi
べんきょうします|勉強します|học
おわります|終わります|kết thúc
デパート||trung tâm bách hóa
ぎんこう|銀行|ngân hàng
ゆうびんきょく|郵便局|bưu điện
としょかん|図書館|thư viện
びじゅつかん|美術館|bảo tàng mỹ thuật
いま|今|bây giờ
〜じ|〜時|~ giờ
〜ふん|〜分|~ phút
はん|半|rưỡi
なんじ|何時|mấy giờ
なんぷん|何分|mấy phút
ごぜん|午前|buổi sáng (AM)
ごご|午後|buổi chiều (PM)
あさ|朝|buổi sáng
ひる|昼|buổi trưa
ばん|晩|buổi tối
よる|夜|ban đêm
おととい||hôm kia
きのう|昨日|hôm qua
きょう|今日|hôm nay
あした|明日|ngày mai
あさって||ngày kia
けさ|今朝|sáng nay
こんばん|今晩|tối nay
やすみ|休み|nghỉ, ngày nghỉ
ひるやすみ|昼休み|nghỉ trưa
しけん|試験|kỳ thi
かいぎ|会議|cuộc họp
えいが|映画|phim
まいあさ|毎朝|mỗi sáng
まいばん|毎晩|mỗi tối
まいにち|毎日|mỗi ngày
げつようび|月曜日|thứ Hai
かようび|火曜日|thứ Ba
すいようび|水曜日|thứ Tư
もくようび|木曜日|thứ Năm
きんようび|金曜日|thứ Sáu
どようび|土曜日|thứ Bảy
にちようび|日曜日|Chủ nhật
なんようび|何曜日|thứ mấy
〜から||từ ~
〜まで||đến ~
〜と〜||~ và ~
ばんごう|番号|số
なんばん|何番|số mấy
たいへんですね|大変ですね|vất vả nhỉ
`,
5: `
いきます|行きます|đi
きます|来ます|đến
かえります|帰ります|về
がっこう|学校|trường học
スーパー||siêu thị
えき|駅|nhà ga
ひこうき|飛行機|máy bay
ふね|船|thuyền, tàu thủy
でんしゃ|電車|tàu điện
ちかてつ|地下鉄|tàu điện ngầm
しんかんせん|新幹線|tàu cao tốc Shinkansen
バス||xe buýt
タクシー||taxi
じてんしゃ|自転車|xe đạp
あるいて|歩いて|đi bộ
ひと|人|người
ともだち|友達|bạn bè
かれ|彼|anh ấy, bạn trai
かのじょ|彼女|cô ấy, bạn gái
かぞく|家族|gia đình
ひとりで|一人で|một mình
せんしゅう|先週|tuần trước
こんしゅう|今週|tuần này
らいしゅう|来週|tuần sau
せんげつ|先月|tháng trước
こんげつ|今月|tháng này
らいげつ|来月|tháng sau
きょねん|去年|năm ngoái
ことし|今年|năm nay
らいねん|来年|năm sau
〜がつ|〜月|tháng ~
なんがつ|何月|tháng mấy
ついたち|1日|ngày mùng 1
ふつか|2日|ngày mùng 2
みっか|3日|ngày mùng 3
よっか|4日|ngày mùng 4
いつか|5日|ngày mùng 5
むいか|6日|ngày mùng 6
なのか|7日|ngày mùng 7
ようか|8日|ngày mùng 8
ここのか|9日|ngày mùng 9
とおか|10日|ngày mùng 10
じゅうよっか|14日|ngày 14
はつか|20日|ngày 20
にじゅうよっか|24日|ngày 24
〜にち|〜日|ngày ~
なんにち|何日|ngày mấy
いつ||khi nào
たんじょうび|誕生日|sinh nhật
ふつう|普通|tàu thường
きゅうこう|急行|tàu tốc hành
とっきゅう|特急|tàu tốc hành đặc biệt
つぎの|次の|tiếp theo
`,
6: `
たべます|食べます|ăn
のみます|飲みます|uống
すいます|吸います|hút (thuốc)
みます|見ます|xem, nhìn
ききます|聞きます|nghe
よみます|読みます|đọc
かきます|書きます|viết, vẽ
かいます|買います|mua
とります|撮ります|chụp (ảnh)
します||làm
あいます|会います|gặp (bạn)
ごはん|ご飯|cơm, bữa ăn
あさごはん|朝ご飯|bữa sáng
ひるごはん|昼ご飯|bữa trưa
ばんごはん|晩ご飯|bữa tối
パン||bánh mì
たまご|卵|trứng
にく|肉|thịt
さかな|魚|cá
やさい|野菜|rau
くだもの|果物|trái cây
みず|水|nước
おちゃ|お茶|trà
こうちゃ|紅茶|hồng trà
ぎゅうにゅう|牛乳|sữa bò
ジュース||nước ép
ビール||bia
おさけ|お酒|rượu
ビデオ||video
てがみ|手紙|thư
レポート||báo cáo
しゃしん|写真|ảnh
みせ|店|cửa hàng
レストラン||nhà hàng
にわ|庭|vườn
しゅくだい|宿題|bài tập về nhà
テニス||quần vợt
サッカー||bóng đá
おはなみ|お花見|ngắm hoa anh đào
なに|何|cái gì
いっしょに|一緒に|cùng nhau
ちょっと||một chút
いつも||luôn luôn
ときどき|時々|thỉnh thoảng
それから||sau đó
ええ||vâng
いいですね||hay nhỉ
わかりました|分かりました|tôi hiểu rồi
`,
7: `
きります|切ります|cắt
おくります|送ります|gửi
あげます||cho, tặng
もらいます||nhận
かします|貸します|cho mượn
かります|借ります|mượn
おしえます|教えます|dạy, chỉ
ならいます|習います|học (từ ai)
かけます||gọi (điện thoại)
て|手|tay
はし||đũa
スプーン||thìa
ナイフ||dao ăn
フォーク||dĩa
はさみ||kéo
ファクス||máy fax
ワープロ||máy đánh chữ
パソコン||máy tính cá nhân
パンチ||cái đục lỗ
ホッチキス||cái dập ghim
セロテープ||băng dính
けしゴム|消しゴム|cục tẩy
かみ|紙|giấy
はな|花|hoa
シャツ||áo sơ mi
プレゼント||quà tặng
にもつ|荷物|hành lý
おかね|お金|tiền
きっぷ|切符|vé
クリスマス||Giáng sinh
ちち|父|bố (của mình)
はは|母|mẹ (của mình)
おとうさん|お父さん|bố (người khác)
おかあさん|お母さん|mẹ (người khác)
もう||đã ~ rồi
まだ||chưa
これから||từ bây giờ
ごめんください||xin lỗi có ai ở nhà không
いらっしゃい||hoan nghênh
どうぞおあがりください|どうぞお上がりください|xin mời vào
しつれいします|失礼します|xin phép, xin lỗi
いただきます||xin phép ăn (nói trước bữa ăn)
りょこう|旅行|du lịch
スペイン||Tây Ban Nha
`,
8: `
ハンサム[な]||đẹp trai
きれい[な]||đẹp, sạch
しずか[な]|静か[な]|yên tĩnh
にぎやか[な]||náo nhiệt
ゆうめい[な]|有名[な]|nổi tiếng
しんせつ[な]|親切[な]|tốt bụng
げんき[な]|元気[な]|khỏe
ひま[な]|暇[な]|rảnh rỗi
べんり[な]|便利[な]|tiện lợi
すてき[な]||tuyệt vời
おおきい|大きい|to, lớn
ちいさい|小さい|nhỏ
あたらしい|新しい|mới
ふるい|古い|cũ
いい||tốt
わるい|悪い|xấu
あつい|暑い|nóng (thời tiết)
さむい|寒い|lạnh (thời tiết)
つめたい|冷たい|lạnh (khi chạm vào)
むずかしい|難しい|khó
やさしい|易しい|dễ
たかい|高い|cao, đắt
やすい|安い|rẻ
ひくい|低い|thấp
おもしろい|面白い|thú vị
おいしい|美味しい|ngon
いそがしい|忙しい|bận
たのしい|楽しい|vui
しろい|白い|trắng
くろい|黒い|đen
あかい|赤い|đỏ
あおい|青い|xanh dương
さくら|桜|hoa anh đào
やま|山|núi
まち|町|thị trấn, phố
たべもの|食べ物|đồ ăn
くるま|車|xe ô tô
ところ|所|nơi, chỗ
りょう|寮|ký túc xá
べんきょう|勉強|việc học
せいかつ|生活|cuộc sống
しごと|仕事|công việc
どう||thế nào
どんな〜||~ như thế nào
どれ||cái nào
とても||rất
あまり||không ~ lắm
そして||và, sau đó
〜が、〜||~ nhưng ~
おげんきですか|お元気ですか|bạn khỏe không?
そうですね||đúng nhỉ
`,
9: `
わかります|分かります|hiểu
あります||có (đồ vật)
すき[な]|好き[な]|thích
きらい[な]|嫌い[な]|ghét
じょうず[な]|上手[な]|giỏi
へた[な]|下手[な]|kém
りょうり|料理|món ăn, nấu ăn
のみもの|飲み物|đồ uống
スポーツ||thể thao
やきゅう|野球|bóng chày
ダンス||khiêu vũ
おんがく|音楽|âm nhạc
うた|歌|bài hát
クラシック||nhạc cổ điển
ジャズ||nhạc jazz
コンサート||buổi hòa nhạc
カラオケ||karaoke
かぶき|歌舞伎|kịch Kabuki
え|絵|tranh
じ|字|chữ
かんじ|漢字|chữ Hán
ひらがな||chữ Hiragana
かたかな||chữ Katakana
ローマじ|ローマ字|chữ La-tinh
こまかいおかね|細かいお金|tiền lẻ
チケット||vé
じかん|時間|thời gian
ようじ|用事|việc bận
やくそく|約束|cuộc hẹn, lời hứa
アルバイト||việc làm thêm
ごしゅじん|ご主人|chồng (người khác)
おっと|夫|chồng (mình)
おくさん|奥さん|vợ (người khác)
つま|妻|vợ (mình)
こども|子供|trẻ con, con cái
よく||rất, thường
だいたい||đại khái
たくさん||nhiều
すこし|少し|một chút
ぜんぜん|全然|hoàn toàn không
はやく|早く|sớm, nhanh
〜から||vì ~
どうして||tại sao
ざんねんです|残念です|tiếc quá
もしもし||alo
`,
10: `
います||có, ở (người, động vật)
いろいろ[な]||nhiều loại, đa dạng
おとこのひと|男の人|người đàn ông
おんなのひと|女の人|người phụ nữ
おとこのこ|男の子|bé trai
おんなのこ|女の子|bé gái
いぬ|犬|con chó
ねこ|猫|con mèo
き|木|cây
もの|物|đồ vật
フィルム||phim (máy ảnh)
でんち|電池|pin
はこ|箱|hộp
スイッチ||công tắc
れいぞうこ|冷蔵庫|tủ lạnh
テーブル||cái bàn
ベッド||giường
たな|棚|giá, kệ
ドア||cửa ra vào
まど|窓|cửa sổ
ポスト||hòm thư
ビル||tòa nhà
こうえん|公園|công viên
きっさてん|喫茶店|quán cà phê
ほんや|本屋|hiệu sách
〜や|〜屋|cửa hàng ~
のりば|乗り場|bến, chỗ lên xe
けん|県|tỉnh
うえ|上|trên
した|下|dưới
まえ|前|trước
うしろ|後ろ|sau
みぎ|右|bên phải
ひだり|左|bên trái
なか|中|trong
そと|外|ngoài
となり|隣|bên cạnh
ちかく|近く|gần
あいだ|間|giữa
〜や〜[など]||~ và ~ [v.v.]
いちばん〜|一番〜|~ nhất
〜だんめ|〜段目|ngăn thứ ~
`,
11: `
います||ở (có con cái, người thân)
かかります||mất (thời gian, tiền)
やすみます|休みます|nghỉ (làm việc)
ひとつ|一つ|1 cái
ふたつ|二つ|2 cái
みっつ|三つ|3 cái
よっつ|四つ|4 cái
いつつ|五つ|5 cái
むっつ|六つ|6 cái
ななつ|七つ|7 cái
やっつ|八つ|8 cái
ここのつ|九つ|9 cái
とお|十|10 cái
いくつ||bao nhiêu cái
ひとり|一人|1 người
ふたり|二人|2 người
〜にん|〜人|~ người
〜だい|〜台|~ cái (máy móc, xe)
〜まい|〜枚|~ tờ, tấm (vật mỏng)
〜かい|〜回|~ lần
りんご||táo
みかん||quýt
サンドイッチ||bánh sandwich
カレー||cà ri
アイスクリーム||kem
きって|切手|tem
はがき||bưu thiếp
ふうとう|封筒|phong bì
そくたつ|速達|chuyển phát nhanh
かきとめ|書留|thư bảo đảm
エアメール||thư gửi máy bay
ふなびん|船便|thư gửi đường biển
りょうしん|両親|bố mẹ
きょうだい|兄弟|anh chị em
あに|兄|anh trai (mình)
おにいさん|お兄さん|anh trai (người khác)
あね|姉|chị gái (mình)
おねえさん|お姉さん|chị gái (người khác)
おとうと|弟|em trai (mình)
おとうとさん|弟さん|em trai (người khác)
いもうと|妹|em gái (mình)
いもうとさん|妹さん|em gái (người khác)
がいこく|外国|nước ngoài
〜じかん|〜時間|~ tiếng
〜しゅうかん|〜週間|~ tuần
〜かげつ|〜か月|~ tháng
〜ねん|〜年|~ năm
〜ぐらい||khoảng ~
どのくらい||bao lâu, bao nhiêu
ぜんぶで|全部で|tổng cộng
みんな||mọi người
〜だけ||chỉ ~
いらっしゃいませ||xin chào quý khách
おねがいします|お願いします|làm ơn
かしこまりました||vâng, tôi hiểu rồi (lịch sự)
`,
12: `
かんたん[な]|簡単[な]|đơn giản
ちかい|近い|gần
とおい|遠い|xa
はやい|速い|nhanh
おそい|遅い|chậm, muộn
おおい|多い|nhiều (người)
すくない|少ない|ít (người)
あたたかい|暖かい|ấm áp
すずしい|涼しい|mát mẻ
あまい|甘い|ngọt
からい|辛い|cay
おもい|重い|nặng
かるい|軽い|nhẹ
きせつ|季節|mùa
はる|春|mùa xuân
なつ|夏|mùa hè
あき|秋|mùa thu
ふゆ|冬|mùa đông
てんき|天気|thời tiết
あめ|雨|mưa
ゆき|雪|tuyết
くもり|曇り|trời có mây
ホテル||khách sạn
くうこう|空港|sân bay
うみ|海|biển
せかい|世界|thế giới
パーティー||bữa tiệc
おまつり|お祭り|lễ hội
すきやき|すき焼き|sukiyaki
さしみ|刺身|sashimi
おすし||sushi
てんぷら||tempura
いけばな|生け花|cắm hoa
もみじ|紅葉|lá đỏ
どちら||cái nào (so sánh 2 vật)
どちらも||cả hai
ずっと||hơn hẳn
はじめて|初めて|lần đầu tiên
ただいま||tôi về rồi đây
おかえりなさい|お帰りなさい|bạn về rồi đấy à
すごいですね||giỏi quá, tuyệt quá
でも||nhưng
ほんとうですか|本当ですか|thật không?
つかれました|疲れました|mệt rồi
`,
13: `
あそびます|遊びます|chơi
およぎます|泳ぎます|bơi
むかえます|迎えます|đón
つかれます|疲れます|mệt
だします|出します|gửi (thư)
はいります|入ります|vào (quán cà phê)
でます|出ます|ra (khỏi quán cà phê)
けっこんします|結婚します|kết hôn
かいものします|買い物します|mua sắm
しょくじします|食事します|dùng bữa
さんぽします|散歩します|đi dạo
たいへん[な]|大変[な]|vất vả
ほしい|欲しい|muốn có
さびしい|寂しい|cô đơn, buồn
ひろい|広い|rộng
せまい|狭い|chật
しやくしょ|市役所|tòa thị chính
プール||bể bơi
かわ|川|sông
けいざい|経済|kinh tế
びじゅつ|美術|mỹ thuật
つり|釣り|câu cá
スキー||trượt tuyết
しゅうまつ|週末|cuối tuần
〜ごろ||khoảng ~ (thời điểm)
なにか|何か|cái gì đó
どこか||đâu đó
おなかがすきました|おなかが空きました|đói bụng rồi
おなかがいっぱいです||no bụng rồi
のどがかわきました|のどが渇きました|khát nước rồi
そうしましょう||làm vậy đi
ごちゅうもんは|ご注文は|quý khách gọi món gì ạ?
ていしょく|定食|cơm suất
ぎゅうどん|牛丼|cơm thịt bò
`,
14: `
つけます||bật (điện, máy lạnh)
けします|消します|tắt
あけます|開けます|mở
しめます|閉めます|đóng
いそぎます|急ぎます|vội, gấp
まちます|待ちます|đợi
とめます|止めます|dừng, đỗ
まがります|曲がります|rẽ
もちます|持ちます|cầm, mang
とります|取ります|lấy
てつだいます|手伝います|giúp đỡ
よびます|呼びます|gọi
はなします|話します|nói chuyện
みせます|見せます|cho xem
おしえます|教えます|chỉ (địa chỉ)
はじめます|始めます|bắt đầu
ふります|降ります|rơi (mưa, tuyết)
コピーします||photo
エアコン||điều hòa
パスポート||hộ chiếu
なまえ|名前|tên
じゅうしょ|住所|địa chỉ
ちず|地図|bản đồ
しお|塩|muối
さとう|砂糖|đường
もんだい|問題|vấn đề, câu hỏi
こたえ|答え|câu trả lời
よみかた|読み方|cách đọc
〜かた|〜方|cách ~
まっすぐ||thẳng
ゆっくり||chậm rãi
すぐ||ngay lập tức
また||lại
あとで|後で|sau
もうすこし|もう少し|thêm chút nữa
もう〜||thêm ~
さあ||nào
あれ?||ủa?
しんごう|信号|đèn giao thông
かど|角|góc
はし|橋|cây cầu
ちゅうしゃじょう|駐車場|bãi đỗ xe
〜め|〜目|thứ ~
おつり|お釣り|tiền thừa
`,
15: `
たちます|立ちます|đứng
すわります|座ります|ngồi
つかいます|使います|sử dụng
おきます|置きます|đặt, để
つくります|作ります|làm, chế tạo
うります|売ります|bán
しります|知ります|biết
すみます|住みます|sống, ở
けんきゅうします|研究します|nghiên cứu
しりょう|資料|tài liệu
カタログ||ca-ta-lô
じこくひょう|時刻表|bảng giờ tàu chạy
ふく|服|quần áo
せいひん|製品|sản phẩm
ソフト||phần mềm
せんもん|専門|chuyên môn
はいしゃ|歯医者|nha sĩ
とこや|床屋|tiệm cắt tóc
プレイガイド||quầy bán vé
どくしん|独身|độc thân
とくに|特に|đặc biệt
おもいだします|思い出します|nhớ ra
ごかぞく|ご家族|gia đình (người khác)
こうこう|高校|trường cấp 3
`,
16: `
のります|乗ります|đi, lên (tàu xe)
おります|降ります|xuống (tàu xe)
のりかえます|乗り換えます|đổi tàu xe
あびます|浴びます|tắm (vòi sen)
いれます|入れます|cho vào
だします|出します|lấy ra
はいります|入ります|vào (đại học)
でます|出ます|tốt nghiệp (đại học)
やめます|辞めます|nghỉ (công ty)
おします|押します|ấn, bấm
わかい|若い|trẻ
ながい|長い|dài
みじかい|短い|ngắn
あかるい|明るい|sáng
くらい|暗い|tối
せがたかい|背が高い|cao (người)
あたまがいい|頭がいい|thông minh
からだ|体|cơ thể
あたま|頭|đầu
かみ|髪|tóc
かお|顔|mặt
め|目|mắt
みみ|耳|tai
くち|口|miệng
は|歯|răng
おなか||bụng
あし|足|chân
サービス||dịch vụ
ジョギング||chạy bộ
シャワー||vòi hoa sen
みどり|緑|màu xanh lá
おてら|お寺|chùa
じんじゃ|神社|đền thờ
りゅうがくせい|留学生|du học sinh
〜ばん|〜番|số ~
どうやって||bằng cách nào
どの〜||~ nào
まだまだです||còn kém lắm
まず||trước tiên
つぎに|次に|tiếp theo
キャッシュカード||thẻ ATM
あんしょうばんごう|暗証番号|mật khẩu
きんがく|金額|số tiền
かくにん|確認|xác nhận
ボタン||nút bấm
`,
17: `
おぼえます|覚えます|nhớ, học thuộc
わすれます|忘れます|quên
なくします||làm mất
だします|出します|nộp (báo cáo)
はらいます|払います|trả tiền
かえします|返します|trả lại
でかけます|出かけます|ra ngoài
ぬぎます|脱ぎます|cởi (quần áo, giày)
もっていきます|持って行きます|mang đi
もってきます|持って来ます|mang đến
しんぱいします|心配します|lo lắng
ざんぎょうします|残業します|làm thêm giờ
しゅっちょうします|出張します|đi công tác
のみます|飲みます|uống (thuốc)
はいります|入ります|tắm (bồn)
たいせつ[な]|大切[な]|quan trọng
だいじょうぶ[な]|大丈夫[な]|ổn, không sao
あぶない|危ない|nguy hiểm
きんえん|禁煙|cấm hút thuốc
けんこうほけんしょう|健康保険証|thẻ bảo hiểm y tế
ねつ|熱|sốt
びょうき|病気|bệnh
くすり|薬|thuốc
おふろ|お風呂|bồn tắm
うわぎ|上着|áo khoác
したぎ|下着|đồ lót
〜までに||trước ~ (hạn chót)
ですから||vì vậy
どうしましたか||bạn bị sao vậy?
いたいです|痛いです|đau
のど|喉|họng
おだいじに|お大事に|chúc mau khỏe
`,
18: `
できます||có thể, làm được
あらいます|洗います|rửa
ひきます|弾きます|chơi (đàn piano, guitar)
うたいます|歌います|hát
あつめます|集めます|sưu tầm, thu thập
すてます|捨てます|vứt
かえます|換えます|đổi (tiền)
うんてんします|運転します|lái xe
よやくします|予約します|đặt trước
けんがくします|見学します|tham quan học tập
ピアノ||đàn piano
〜メートル||~ mét
こくさい〜|国際〜|quốc tế ~
げんきん|現金|tiền mặt
しゅみ|趣味|sở thích
にっき|日記|nhật ký
おいのり|お祈り|cầu nguyện
かちょう|課長|trưởng phòng
ぶちょう|部長|trưởng ban
しゃちょう|社長|giám đốc
どうぶつ|動物|động vật
うま|馬|con ngựa
へえ||ồ (ngạc nhiên)
なかなか||mãi mà, khá là
ぼくじょう|牧場|nông trại
ぜひ||nhất định
`,
19: `
のぼります|登ります|leo (núi)
とまります|泊まります|trọ lại, ngủ lại
そうじします|掃除します|dọn dẹp
せんたくします|洗濯します|giặt giũ
れんしゅうします|練習します|luyện tập
なります||trở thành
ねむい|眠い|buồn ngủ
つよい|強い|mạnh
よわい|弱い|yếu
ちょうし|調子|tình trạng, trạng thái
ゴルフ||golf
すもう|相撲|sumo
パチンコ||pachinko
おちゃ|お茶|trà đạo
ひ|日|ngày
いちど|一度|một lần
いちども|一度も|chưa lần nào
だんだん||dần dần
もうすぐ||sắp sửa
おかげさまで||nhờ trời
かんぱい|乾杯|cạn ly
じつは|実は|thực ra
ダイエット||ăn kiêng
なんかいも|何回も|nhiều lần
むり[な]|無理[な]|quá sức, vô lý
からだにいい|体にいい|tốt cho sức khỏe
`,
20: `
いります|要ります|cần
しらべます|調べます|tra cứu, điều tra
なおします|直します|sửa
しゅうりします|修理します|sửa chữa
でんわします|電話します|gọi điện thoại
ぼく|僕|tôi (nam, thân mật)
きみ|君|cậu, bạn (thân mật)
うん||ừ
ううん||không
ことば|言葉|từ, ngôn ngữ
きもの|着物|kimono
ビザ||visa
はじめ|初め|đầu tiên
おわり|終わり|cuối cùng
こっち||bên này
そっち||bên đó
あっち||bên kia
どっち||bên nào
このあいだ|この間|hôm nọ
みんなで||mọi người cùng
〜けど||nhưng ~
`,
21: `
おもいます|思います|nghĩ
いいます|言います|nói
たります|足ります|đủ
かちます|勝ちます|thắng
まけます|負けます|thua
あります||diễn ra (lễ hội, sự kiện)
やくにたちます|役に立ちます|có ích
むだ[な]||lãng phí, vô ích
ふべん[な]|不便[な]|bất tiện
おなじ|同じ|giống
すごい||giỏi, ghê
しゅしょう|首相|thủ tướng
だいとうりょう|大統領|tổng thống
せいじ|政治|chính trị
ニュース||tin tức
スピーチ||bài phát biểu
しあい|試合|trận đấu
いけん|意見|ý kiến
おはなし|お話|câu chuyện
ユーモア||hài hước
デザイン||thiết kế
こうつう|交通|giao thông
ラッシュ||giờ cao điểm
さいきん|最近|gần đây
たぶん|多分|có lẽ
きっと||chắc chắn
ほんとうに|本当に|thực sự
そんなに||đến mức đó
〜について||về ~
しかたがありません|仕方がありません|không còn cách nào khác
しばらくですね||lâu quá không gặp
もちろん||dĩ nhiên
`,
22: `
きます|着ます|mặc (áo, sơ mi)
はきます||mặc (quần), đi (giày)
かぶります||đội (mũ)
かけます||đeo (kính)
うまれます|生まれます|được sinh ra
コート||áo khoác ngoài
スーツ||com-lê
セーター||áo len
ぼうし|帽子|mũ
めがね|眼鏡|kính mắt
おめでとうございます||chúc mừng
やちん|家賃|tiền thuê nhà
わしつ|和室|phòng kiểu Nhật
おしいれ|押し入れ|tủ âm tường
ふとん|布団|chăn đệm
アパート||căn hộ
ようふく|洋服|quần áo kiểu Tây
`,
23: `
ききます|聞きます|hỏi (giáo viên)
まわします|回します|xoay, vặn
ひきます|引きます|kéo
かえます|変えます|thay đổi
さわります|触ります|chạm
でます|出ます|ra (tiền thừa)
うごきます|動きます|chuyển động, chạy (máy)
あるきます|歩きます|đi bộ
わたります|渡ります|băng qua
きをつけます|気をつけます|chú ý, cẩn thận
ひっこしします|引っ越しします|chuyển nhà
でんきや|電気屋|cửa hàng điện máy
サイズ||kích cỡ
おと|音|âm thanh
きかい|機械|máy móc
つまみ||núm vặn
こしょう|故障|hỏng hóc
みち|道|con đường
こうさてん|交差点|ngã tư
とおり|通り|đường phố
ふみきり|踏切|chỗ chắn tàu
ガス||ga
とし|年|năm, tuổi
しょうがつ|正月|Tết (Nhật)
`,
24: `
くれます||cho (tôi)
つれていきます|連れて行きます|dẫn đi
つれてきます|連れて来ます|dẫn đến
おくります|送ります|đưa tiễn, tiễn
しょうかいします|紹介します|giới thiệu
あんないします|案内します|hướng dẫn
せつめいします|説明します|giải thích
おじいさん||ông, ông lão
おばあさん||bà, bà lão
じゅんび|準備|chuẩn bị
いみ|意味|ý nghĩa
おかし|お菓子|bánh kẹo
ぜんぶ|全部|toàn bộ
じぶんで|自分で|tự mình
ほかに||ngoài ra
`,
25: `
かんがえます|考えます|suy nghĩ
つきます|着きます|đến nơi
りゅうがくします|留学します|du học
とります|取ります|già đi (年を取ります)
いなか|田舎|quê, nông thôn
たいしかん|大使館|đại sứ quán
グループ||nhóm
チャンス||cơ hội
おく|億|một trăm triệu
もし〜たら||nếu ~
いくら〜ても||dù ~ bao nhiêu đi nữa
てんきん|転勤|chuyển nơi làm việc
こと||việc, chuyện
`
};
