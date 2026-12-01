// Câu ví dụ cho từng từ. Mỗi dòng: kana (khớp với data.js, đúng thứ tự)|câu tiếng Nhật|bản dịch tiếng Việt
const EX_RAW = {
1: `
わたし|私はベトナム人です。|Tôi là người Việt Nam.
あなた|あなたは学生ですか。|Bạn có phải là sinh viên không?
あのひと|あの人は私の友達です。|Người kia là bạn của tôi.
あのかた|あの方は先生です。|Vị kia là giáo viên.
〜さん|山田さんは会社員です。|Anh Yamada là nhân viên công ty.
〜ちゃん|花子ちゃんは五歳です。|Bé Hanako 5 tuổi.
〜くん|ミラー君は学生です。|Cậu Miller là sinh viên.
〜じん|ミラーさんはアメリカ人です。|Anh Miller là người Mỹ.
せんせい|田中先生は日本人です。|Thầy Tanaka là người Nhật.
きょうし|兄は教師です。|Anh trai tôi là giáo viên.
がくせい|私は大学の学生です。|Tôi là sinh viên đại học.
かいしゃいん|父は会社員です。|Bố tôi là nhân viên công ty.
しゃいん|ミラーさんはIMCの社員です。|Anh Miller là nhân viên công ty IMC.
ぎんこういん|姉は銀行員です。|Chị gái tôi là nhân viên ngân hàng.
いしゃ|あの人は医者です。|Người kia là bác sĩ.
けんきゅうしゃ|サントスさんは研究者です。|Anh Santos là nhà nghiên cứu.
エンジニア|ワットさんはエンジニアです。|Anh Watt là kỹ sư.
だいがく|私は富士大学の学生です。|Tôi là sinh viên Đại học Fuji.
びょういん|田中さんは病院の医者です。|Anh Tanaka là bác sĩ của bệnh viện.
でんき|私は電気会社の社員です。|Tôi là nhân viên công ty điện lực.
だれ|あの人はだれですか。|Người kia là ai vậy?
どなた|あの方はどなたですか。|Vị kia là ai vậy ạ?
〜さい|私は二十歳です。|Tôi 20 tuổi.
なんさい|あなたは何歳ですか。|Bạn mấy tuổi?
おいくつ|山田さんはおいくつですか。|Anh Yamada bao nhiêu tuổi ạ?
はい|はい、学生です。|Vâng, tôi là sinh viên.
いいえ|いいえ、学生じゃありません。|Không, tôi không phải là sinh viên.
はじめまして|初めまして。私はミラーです。|Rất hân hạnh được gặp. Tôi là Miller.
〜からきました|ベトナムから来ました。|Tôi đến từ Việt Nam.
どうぞよろしくおねがいします|私はグエンです。どうぞよろしくお願いします。|Tôi là Nguyễn. Rất mong được giúp đỡ.
しつれいですが|失礼ですが、お名前は?|Xin lỗi, tên bạn là gì?
おなまえは?|失礼ですが、お名前は?|Xin lỗi, tên bạn là gì?
アメリカ|ミラーさんはアメリカから来ました。|Anh Miller đến từ Mỹ.
イギリス|あの人はイギリス人です。|Người kia là người Anh.
インド|サントスさんはインドの医者です。|Anh Santos là bác sĩ người Ấn Độ.
インドネシア|私の友達はインドネシア人です。|Bạn tôi là người Indonesia.
かんこく|キムさんは韓国人です。|Anh Kim là người Hàn Quốc.
タイ|タイの学生です。|Tôi là sinh viên người Thái Lan.
ちゅうごく|王さんは中国から来ました。|Anh Vương đến từ Trung Quốc.
ドイツ|シュミットさんはドイツ人です。|Anh Schmidt là người Đức.
にほん|私は日本の会社の社員です。|Tôi là nhân viên của một công ty Nhật Bản.
フランス|あの人はフランスの先生です。|Người kia là giáo viên người Pháp.
ブラジル|サントスさんはブラジル人です。|Anh Santos là người Brazil.
`,
2: `
これ|これは本です。|Đây là quyển sách.
それ|それは辞書ですか。|Đó là từ điển phải không?
あれ|あれは何ですか。|Kia là cái gì vậy?
この〜|この傘は私のです。|Cái ô này là của tôi.
その〜|その本は日本語の本ですか。|Quyển sách đó là sách tiếng Nhật à?
あの〜|あのかばんはだれのですか。|Cái cặp kia là của ai vậy?
ほん|これは日本語の本です。|Đây là sách tiếng Nhật.
じしょ|それは英語の辞書です。|Đó là từ điển tiếng Anh.
ざっし|これは車の雑誌です。|Đây là tạp chí về ô tô.
しんぶん|あれは日本の新聞です。|Kia là báo của Nhật.
ノート|これは私のノートです。|Đây là vở của tôi.
てちょう|それは先生の手帳です。|Đó là sổ tay của thầy giáo.
めいし|これは私の名刺です。|Đây là danh thiếp của tôi.
カード|これは何のカードですか。|Đây là thẻ gì vậy?
テレホンカード|それはテレホンカードです。|Đó là thẻ điện thoại.
えんぴつ|これは鉛筆です。|Đây là bút chì.
ボールペン|あれはボールペンです。|Kia là bút bi.
シャープペンシル|これはシャープペンシルですか。|Đây là bút chì kim phải không?
かぎ|これは私の部屋の鍵です。|Đây là chìa khóa phòng của tôi.
とけい|これは日本の時計です。|Đây là đồng hồ của Nhật.
かさ|それはだれの傘ですか。|Đó là ô của ai vậy?
かばん|このかばんは私のです。|Cái cặp này là của tôi.
テープ|これは英語のテープです。|Đây là băng cassette tiếng Anh.
テープレコーダー|あれはテープレコーダーです。|Kia là máy ghi âm.
テレビ|これは日本のテレビです。|Đây là ti vi của Nhật.
ラジオ|それはラジオですか。|Đó là radio phải không?
カメラ|これは私のカメラです。|Đây là máy ảnh của tôi.
コンピューター|あれは新しいコンピューターです。|Kia là máy tính mới.
じどうしゃ|これは日本の自動車です。|Đây là ô tô của Nhật.
つくえ|これは私の机です。|Đây là bàn học của tôi.
いす|それは先生の椅子です。|Đó là ghế của thầy giáo.
チョコレート|これはスイスのチョコレートです。|Đây là sô cô la của Thụy Sĩ.
コーヒー|これはブラジルのコーヒーです。|Đây là cà phê của Brazil.
おみやげ|これはお土産です。どうぞ。|Đây là quà lưu niệm. Xin mời.
えいご|これは英語の本です。|Đây là sách tiếng Anh.
にほんご|これは日本語で何ですか。|Cái này tiếng Nhật là gì?
〜ご|これはベトナム語の辞書です。|Đây là từ điển tiếng Việt.
なん|これは何ですか。|Đây là cái gì?
そう|はい、そうです。|Vâng, đúng vậy.
あのう|あのう、これは何ですか。|Xin lỗi, cái này là gì vậy?
ほんのきもちです|これ、ほんの気持ちです。|Đây là chút lòng thành của tôi.
どうぞ|コーヒーをどうぞ。|Mời bạn dùng cà phê.
どうも|どうもありがとうございます。|Xin cảm ơn rất nhiều.
ありがとうございます|プレゼント、ありがとうございます。|Cảm ơn bạn đã tặng quà.
`,
3: `
ここ|ここは教室です。|Đây là lớp học.
そこ|そこは食堂ですか。|Chỗ đó là nhà ăn phải không?
あそこ|あそこは図書館です。|Chỗ kia là thư viện.
どこ|トイレはどこですか。|Nhà vệ sinh ở đâu vậy?
こちら|こちらは山田さんです。|Đây là anh Yamada.
そちら|そちらは事務所ですか。|Phía đó là văn phòng phải không?
あちら|あちらは会議室です。|Phía kia là phòng họp.
どちら|お国はどちらですか。|Quê hương bạn ở đâu vậy ạ?
きょうしつ|ここは私の教室です。|Đây là lớp học của tôi.
しょくどう|食堂は地下にあります。|Nhà ăn ở tầng hầm.
じむしょ|事務所はあそこです。|Văn phòng ở chỗ kia.
かいぎしつ|会議室はどこですか。|Phòng họp ở đâu vậy?
うけつけ|受付はあちらです。|Quầy lễ tân ở phía kia.
ロビー|ロビーに電話があります。|Ở sảnh có điện thoại.
へや|ここは私の部屋です。|Đây là phòng của tôi.
トイレ|トイレはあそこです。|Nhà vệ sinh ở chỗ kia.
おてあらい|お手洗いはどこですか。|Nhà vệ sinh ở đâu vậy ạ?
かいだん|階段はあちらです。|Cầu thang ở phía kia.
エレベーター|エレベーターはそこです。|Thang máy ở chỗ đó.
エスカレーター|エスカレーターはあそこです。|Thang cuốn ở chỗ kia.
じどうはんばいき|自動販売機はあそこです。|Máy bán hàng tự động ở chỗ kia.
でんわ|電話はあそこです。|Điện thoại ở chỗ kia.
くに|お国はどちらですか。|Nước bạn là nước nào vậy ạ?
かいしゃ|会社はどこですか。|Công ty ở đâu vậy?
うち|うちはあそこです。|Nhà tôi ở chỗ kia.
くつ|これはイタリアの靴です。|Đây là giày của Ý.
ネクタイ|このネクタイはいくらですか。|Cái cà vạt này bao nhiêu tiền?
ワイン|これはフランスのワインです。|Đây là rượu vang của Pháp.
たばこ|たばこは一階にあります。|Thuốc lá ở tầng một.
うりば|くつの売り場は何階ですか。|Quầy bán giày ở tầng mấy?
ちか|食堂は地下一階です。|Nhà ăn ở tầng hầm một.
〜かい|電話は二階です。|Điện thoại ở tầng hai.
なんがい|ネクタイの売り場は何階ですか。|Quầy bán cà vạt ở tầng mấy?
〜えん|このくつは五千円です。|Đôi giày này giá 5000 yên.
いくら|このワインはいくらですか。|Chai rượu vang này bao nhiêu tiền?
ひゃく|これは百円です。|Cái này 100 yên.
せん|あのシャツは千円です。|Cái áo sơ mi kia 1000 yên.
まん|この時計は一万円です。|Cái đồng hồ này 10.000 yên.
すみません|すみません、トイレはどこですか。|Xin lỗi, nhà vệ sinh ở đâu vậy?
〜をみせてください|そのくつを見せてください。|Cho tôi xem đôi giày đó.
じゃ|じゃ、これをください。|Vậy thì, cho tôi cái này.
〜をください|このワインをください。|Cho tôi chai rượu vang này.
イタリア|これはイタリアのくつです。|Đây là giày của Ý.
スイス|これはスイスの時計です。|Đây là đồng hồ của Thụy Sĩ.
`,
4: `
おきます|毎朝六時に起きます。|Mỗi sáng tôi thức dậy lúc 6 giờ.
ねます|夜十一時に寝ます。|Tôi ngủ lúc 11 giờ đêm.
はたらきます|九時から五時まで働きます。|Tôi làm việc từ 9 giờ đến 5 giờ.
やすみます|日曜日は休みます。|Chủ nhật tôi nghỉ.
べんきょうします|毎晩日本語を勉強します。|Mỗi tối tôi học tiếng Nhật.
おわります|会議は五時に終わります。|Cuộc họp kết thúc lúc 5 giờ.
デパート|デパートは十時から八時までです。|Trung tâm bách hóa mở từ 10 giờ đến 8 giờ.
ぎんこう|銀行は三時までです。|Ngân hàng làm việc đến 3 giờ.
ゆうびんきょく|郵便局は九時から五時までです。|Bưu điện làm việc từ 9 giờ đến 5 giờ.
としょかん|図書館は日曜日は休みです。|Thư viện nghỉ vào chủ nhật.
びじゅつかん|美術館は何時までですか。|Bảo tàng mỹ thuật mở đến mấy giờ?
いま|今、何時ですか。|Bây giờ là mấy giờ?
〜じ|今、三時です。|Bây giờ là 3 giờ.
〜ふん|今、四時十分です。|Bây giờ là 4 giờ 10 phút.
はん|今、七時半です。|Bây giờ là 7 giờ rưỡi.
なんじ|何時に起きますか。|Bạn thức dậy lúc mấy giờ?
なんぷん|今、何分ですか。|Bây giờ là mấy phút vậy?
ごぜん|午前九時に会議があります。|Có cuộc họp lúc 9 giờ sáng.
ごご|午後三時に銀行へ行きます。|Chiều 3 giờ tôi đi ngân hàng.
あさ|朝、六時に起きます。|Buổi sáng tôi thức dậy lúc 6 giờ.
ひる|昼、十二時に食べます。|Buổi trưa tôi ăn lúc 12 giờ.
ばん|晩、勉強します。|Buổi tối tôi học bài.
よる|夜、十一時に寝ます。|Ban đêm tôi ngủ lúc 11 giờ.
おととい|おととい映画を見ました。|Hôm kia tôi đã xem phim.
きのう|昨日は休みでした。|Hôm qua tôi nghỉ.
きょう|今日は月曜日です。|Hôm nay là thứ Hai.
あした|明日は試験です。|Ngày mai là kỳ thi.
あさって|あさっては日曜日です。|Ngày kia là chủ nhật.
けさ|今朝、六時に起きました。|Sáng nay tôi đã dậy lúc 6 giờ.
こんばん|今晩、勉強します。|Tối nay tôi sẽ học bài.
やすみ|今日は休みです。|Hôm nay là ngày nghỉ.
ひるやすみ|昼休みは十二時からです。|Giờ nghỉ trưa bắt đầu từ 12 giờ.
しけん|試験は九時からです。|Kỳ thi bắt đầu từ 9 giờ.
かいぎ|会議は何時からですか。|Cuộc họp bắt đầu từ mấy giờ?
えいが|映画は七時からです。|Phim bắt đầu từ 7 giờ.
まいあさ|毎朝、六時に起きます。|Mỗi sáng tôi dậy lúc 6 giờ.
まいばん|毎晩、十一時に寝ます。|Mỗi tối tôi ngủ lúc 11 giờ.
まいにち|毎日、日本語を勉強します。|Mỗi ngày tôi học tiếng Nhật.
げつようび|月曜日は休みです。|Thứ Hai là ngày nghỉ.
かようび|火曜日に会議があります。|Thứ Ba có cuộc họp.
すいようび|水曜日は試験です。|Thứ Tư là kỳ thi.
もくようび|木曜日に銀行へ行きます。|Thứ Năm tôi đi ngân hàng.
きんようび|金曜日は忙しいです。|Thứ Sáu tôi bận.
どようび|土曜日は休みです。|Thứ Bảy là ngày nghỉ.
にちようび|日曜日は図書館は休みです。|Chủ nhật thư viện nghỉ.
なんようび|今日は何曜日ですか。|Hôm nay là thứ mấy?
〜から|九時から働きます。|Tôi làm việc từ 9 giờ.
〜まで|五時まで働きます。|Tôi làm việc đến 5 giờ.
〜と〜|月曜日と火曜日は休みです。|Thứ Hai và thứ Ba là ngày nghỉ.
ばんごう|電話番号は何番ですか。|Số điện thoại là số mấy?
なんばん|電話は何番ですか。|Điện thoại số mấy vậy?
たいへんですね|毎日働きます。大変ですね。|Ngày nào bạn cũng làm việc. Vất vả nhỉ.
`,
5: `
いきます|明日、東京へ行きます。|Ngày mai tôi đi Tokyo.
きます|友達が日本へ来ます。|Bạn tôi đến Nhật.
かえります|六時にうちへ帰ります。|Tôi về nhà lúc 6 giờ.
がっこう|毎日学校へ行きます。|Ngày nào tôi cũng đến trường.
スーパー|スーパーへ行きます。|Tôi đi siêu thị.
えき|駅は近いです。|Nhà ga ở gần.
ひこうき|飛行機で日本へ来ました。|Tôi đã đến Nhật bằng máy bay.
ふね|船で大阪へ行きます。|Tôi đi Osaka bằng tàu thủy.
でんしゃ|電車で会社へ行きます。|Tôi đi làm bằng tàu điện.
ちかてつ|地下鉄で駅へ行きます。|Tôi đến ga bằng tàu điện ngầm.
しんかんせん|新幹線で京都へ行きます。|Tôi đi Kyoto bằng tàu Shinkansen.
バス|バスで学校へ行きます。|Tôi đến trường bằng xe buýt.
タクシー|タクシーで帰ります。|Tôi về bằng taxi.
じてんしゃ|自転車で図書館へ行きます。|Tôi đến thư viện bằng xe đạp.
あるいて|歩いて会社へ行きます。|Tôi đi bộ đến công ty.
ひと|あの人はだれですか。|Người kia là ai vậy?
ともだち|友達と映画を見ます。|Tôi xem phim với bạn.
かれ|彼は日本人です。|Anh ấy là người Nhật.
かのじょ|彼女は先生です。|Cô ấy là giáo viên.
かぞく|家族と日本へ来ました。|Tôi đã đến Nhật cùng gia đình.
ひとりで|一人で東京へ行きます。|Tôi đi Tokyo một mình.
せんしゅう|先週、京都へ行きました。|Tuần trước tôi đã đi Kyoto.
こんしゅう|今週は忙しいです。|Tuần này tôi bận.
らいしゅう|来週、国へ帰ります。|Tuần sau tôi về nước.
せんげつ|先月、日本へ来ました。|Tháng trước tôi đã đến Nhật.
こんげつ|今月は忙しいです。|Tháng này tôi bận.
らいげつ|来月、友達が来ます。|Tháng sau bạn tôi sẽ đến.
きょねん|去年、日本へ来ました。|Năm ngoái tôi đã đến Nhật.
ことし|今年、国へ帰ります。|Năm nay tôi sẽ về nước.
らいねん|来年、大学を出ます。|Sang năm tôi sẽ tốt nghiệp đại học.
〜がつ|誕生日は三月です。|Sinh nhật tôi vào tháng 3.
なんがつ|誕生日は何月ですか。|Sinh nhật bạn vào tháng mấy?
ついたち|誕生日は四月一日です。|Sinh nhật tôi là ngày 1 tháng 4.
ふつか|試験は五月二日です。|Kỳ thi vào ngày 2 tháng 5.
みっか|旅行は六月三日です。|Chuyến du lịch vào ngày 3 tháng 6.
よっか|会議は七月四日です。|Cuộc họp vào ngày 4 tháng 7.
いつか|休みは八月五日です。|Ngày nghỉ là ngày 5 tháng 8.
むいか|試験は九月六日です。|Kỳ thi vào ngày 6 tháng 9.
なのか|旅行は十月七日です。|Chuyến du lịch vào ngày 7 tháng 10.
ようか|会議は十一月八日です。|Cuộc họp vào ngày 8 tháng 11.
ここのか|休みは十二月九日です。|Ngày nghỉ là ngày 9 tháng 12.
とおか|誕生日は一月十日です。|Sinh nhật tôi là ngày 10 tháng 1.
じゅうよっか|試験は二月十四日です。|Kỳ thi vào ngày 14 tháng 2.
はつか|旅行は三月二十日です。|Chuyến du lịch vào ngày 20 tháng 3.
にじゅうよっか|会議は四月二十四日です。|Cuộc họp vào ngày 24 tháng 4.
〜にち|今日は十五日です。|Hôm nay là ngày 15.
なんにち|今日は何日ですか。|Hôm nay là ngày mấy?
いつ|いつ日本へ来ましたか。|Bạn đã đến Nhật khi nào?
たんじょうび|誕生日はいつですか。|Sinh nhật bạn là khi nào?
ふつう|この電車は普通です。|Chuyến tàu này là tàu thường.
きゅうこう|急行で大阪へ行きます。|Tôi đi Osaka bằng tàu tốc hành.
とっきゅう|特急で京都へ行きます。|Tôi đi Kyoto bằng tàu tốc hành đặc biệt.
つぎの|次の電車は何時ですか。|Chuyến tàu tiếp theo là mấy giờ?
`,
6: `
たべます|毎朝パンを食べます。|Mỗi sáng tôi ăn bánh mì.
のみます|毎晩ビールを飲みます。|Mỗi tối tôi uống bia.
すいます|たばこを吸いません。|Tôi không hút thuốc.
みます|昨日、映画を見ました。|Hôm qua tôi đã xem phim.
ききます|毎晩、音楽を聞きます。|Mỗi tối tôi nghe nhạc.
よみます|朝、新聞を読みます。|Buổi sáng tôi đọc báo.
かきます|友達に手紙を書きます。|Tôi viết thư cho bạn.
かいます|デパートで靴を買います。|Tôi mua giày ở trung tâm bách hóa.
とります|公園で写真を撮ります。|Tôi chụp ảnh ở công viên.
します|毎日、宿題をします。|Ngày nào tôi cũng làm bài tập.
あいます|日曜日に友達に会います。|Chủ nhật tôi gặp bạn.
ごはん|毎日、ご飯を食べます。|Ngày nào tôi cũng ăn cơm.
あさごはん|朝ご飯はパンです。|Bữa sáng của tôi là bánh mì.
ひるごはん|昼ご飯は食堂で食べます。|Bữa trưa tôi ăn ở nhà ăn.
ばんごはん|晩ご飯は七時に食べます。|Bữa tối tôi ăn lúc 7 giờ.
パン|朝、パンを食べます。|Buổi sáng tôi ăn bánh mì.
たまご|毎朝、卵を食べます。|Mỗi sáng tôi ăn trứng.
にく|肉を食べません。|Tôi không ăn thịt.
さかな|魚を食べます。|Tôi ăn cá.
やさい|野菜を食べます。|Tôi ăn rau.
くだもの|果物が好きです。|Tôi thích trái cây.
みず|水を飲みます。|Tôi uống nước.
おちゃ|毎朝、お茶を飲みます。|Mỗi sáng tôi uống trà.
こうちゃ|紅茶を飲みますか。|Bạn có uống hồng trà không?
ぎゅうにゅう|毎朝、牛乳を飲みます。|Mỗi sáng tôi uống sữa bò.
ジュース|ジュースを飲みます。|Tôi uống nước ép.
ビール|晩にビールを飲みます。|Buổi tối tôi uống bia.
おさけ|お酒を飲みません。|Tôi không uống rượu.
ビデオ|週末、ビデオを見ます。|Cuối tuần tôi xem video.
てがみ|国の家族に手紙を書きます。|Tôi viết thư cho gia đình ở quê.
レポート|レポートを書きます。|Tôi viết báo cáo.
しゃしん|京都で写真を撮りました。|Tôi đã chụp ảnh ở Kyoto.
みせ|店で果物を買います。|Tôi mua trái cây ở cửa hàng.
レストラン|レストランで昼ご飯を食べます。|Tôi ăn trưa ở nhà hàng.
にわ|庭で花を見ます。|Tôi ngắm hoa ở trong vườn.
しゅくだい|毎晩、宿題をします。|Mỗi tối tôi làm bài tập.
テニス|日曜日にテニスをします。|Chủ nhật tôi chơi tennis.
サッカー|友達とサッカーをします。|Tôi chơi bóng đá với bạn.
おはなみ|公園でお花見をします。|Tôi ngắm hoa anh đào ở công viên.
なに|朝、何を食べますか。|Buổi sáng bạn ăn gì?
いっしょに|一緒に映画を見ませんか。|Bạn cùng xem phim với tôi nhé?
ちょっと|ちょっと待ってください。|Xin hãy đợi một chút.
いつも|いつも七時に起きます。|Tôi luôn dậy lúc 7 giờ.
ときどき|時々、映画を見ます。|Thỉnh thoảng tôi xem phim.
それから|パンを食べます。それから、コーヒーを飲みます。|Tôi ăn bánh mì. Sau đó uống cà phê.
ええ|ええ、いいですね。|Vâng, hay nhỉ.
いいですね|一緒に行きましょう。いいですね。|Cùng đi nhé. Hay quá.
わかりました|はい、分かりました。|Vâng, tôi hiểu rồi.
`,
7: `
きります|はさみで紙を切ります。|Tôi cắt giấy bằng kéo.
おくります|友達に手紙を送ります。|Tôi gửi thư cho bạn.
あげます|友達に花をあげます。|Tôi tặng hoa cho bạn.
もらいます|友達に本をもらいました。|Tôi đã nhận sách từ bạn.
かします|友達に辞書を貸します。|Tôi cho bạn mượn từ điển.
かります|友達に傘を借ります。|Tôi mượn ô của bạn.
おしえます|友達に日本語を教えます。|Tôi dạy tiếng Nhật cho bạn.
ならいます|田中さんに日本語を習います。|Tôi học tiếng Nhật từ anh Tanaka.
かけます|国の家族に電話をかけます。|Tôi gọi điện cho gia đình ở quê.
て|手で食べます。|Tôi ăn bằng tay.
はし|はしでご飯を食べます。|Tôi ăn cơm bằng đũa.
スプーン|スプーンでカレーを食べます。|Tôi ăn cà ri bằng thìa.
ナイフ|ナイフで肉を切ります。|Tôi cắt thịt bằng dao ăn.
フォーク|フォークで食べます。|Tôi ăn bằng dĩa.
はさみ|はさみで紙を切ります。|Tôi cắt giấy bằng kéo.
ファクス|会社にファクスを送ります。|Tôi gửi fax cho công ty.
ワープロ|ワープロで手紙を書きます。|Tôi viết thư bằng máy đánh chữ.
パソコン|パソコンでレポートを書きます。|Tôi viết báo cáo bằng máy tính.
パンチ|パンチで紙に穴をあけます。|Tôi đục lỗ giấy bằng cái đục lỗ.
ホッチキス|ホッチキスで紙をとめます。|Tôi dập ghim giấy bằng cái dập ghim.
セロテープ|セロテープを貸してください。|Làm ơn cho tôi mượn băng dính.
けしゴム|消しゴムを貸してください。|Làm ơn cho tôi mượn cục tẩy.
かみ|紙に名前を書きます。|Tôi viết tên lên giấy.
はな|母に花をあげました。|Tôi đã tặng hoa cho mẹ.
シャツ|父にシャツをあげました。|Tôi đã tặng áo sơ mi cho bố.
プレゼント|友達にプレゼントをあげます。|Tôi tặng quà cho bạn.
にもつ|国に荷物を送ります。|Tôi gửi hành lý về nước.
おかね|友達にお金を貸しました。|Tôi đã cho bạn mượn tiền.
きっぷ|駅で切符を買います。|Tôi mua vé ở ga.
クリスマス|クリスマスにプレゼントをもらいました。|Tôi đã nhận quà vào dịp Giáng sinh.
ちち|父は会社員です。|Bố tôi là nhân viên công ty.
はは|母に花をあげます。|Tôi tặng hoa cho mẹ.
おとうさん|田中さんのお父さんは医者です。|Bố của anh Tanaka là bác sĩ.
おかあさん|山田さんのお母さんは先生です。|Mẹ của anh Yamada là giáo viên.
もう|もう晩ご飯を食べましたか。|Bạn đã ăn tối chưa?
まだ|いいえ、まだです。|Chưa, tôi chưa ăn.
これから|これから勉強します。|Từ giờ tôi sẽ học bài.
ごめんください|ごめんください。ミラーです。|Xin lỗi, có ai ở nhà không ạ? Tôi là Miller.
いらっしゃい|いらっしゃい。どうぞ。|Hoan nghênh. Mời vào.
どうぞおあがりください|どうぞお上がりください。|Xin mời vào nhà.
しつれいします|失礼します。|Xin phép (tôi vào / tôi xin phép về).
いただきます|いただきます。|Xin phép mọi người, tôi ăn đây.
りょこう|去年、日本を旅行しました。|Năm ngoái tôi đã đi du lịch Nhật Bản.
スペイン|スペインへ旅行します。|Tôi sẽ đi du lịch Tây Ban Nha.
`,
8: `
ハンサム[な]|田中さんはハンサムな人です。|Anh Tanaka là người đẹp trai.
きれい[な]|桜はきれいです。|Hoa anh đào đẹp.
しずか[な]|図書館は静かです。|Thư viện yên tĩnh.
にぎやか[な]|東京はにぎやかな町です。|Tokyo là thành phố náo nhiệt.
ゆうめい[な]|富士山は有名です。|Núi Phú Sĩ nổi tiếng.
しんせつ[な]|山田さんは親切な人です。|Anh Yamada là người tốt bụng.
げんき[な]|母は元気です。|Mẹ tôi khỏe.
ひま[な]|今日は暇です。|Hôm nay tôi rảnh.
べんり[な]|このパソコンは便利です。|Cái máy tính này tiện lợi.
すてき[な]|すてきなかばんですね。|Cái cặp đẹp quá nhỉ.
おおきい|この部屋は大きいです。|Căn phòng này rộng.
ちいさい|私の部屋は小さいです。|Phòng của tôi nhỏ.
あたらしい|このカメラは新しいです。|Cái máy ảnh này mới.
ふるい|この車は古いです。|Chiếc xe này cũ.
いい|このかばんはいいです。|Cái cặp này tốt.
わるい|天気が悪いです。|Thời tiết xấu.
あつい|今日は暑いです。|Hôm nay trời nóng.
さむい|冬は寒いです。|Mùa đông thì lạnh.
つめたい|冷たいビールを飲みます。|Tôi uống bia lạnh.
むずかしい|日本語は難しいです。|Tiếng Nhật khó.
やさしい|この本は易しいです。|Quyển sách này dễ.
たかい|この時計は高いです。|Cái đồng hồ này đắt.
やすい|このカメラは安いです。|Cái máy ảnh này rẻ.
ひくい|あの山は低いです。|Ngọn núi kia thấp.
おもしろい|この映画は面白いです。|Bộ phim này thú vị.
おいしい|このケーキは美味しいです。|Cái bánh này ngon.
いそがしい|今週は忙しいです。|Tuần này tôi bận.
たのしい|旅行は楽しいです。|Chuyến du lịch vui.
しろい|白いシャツを買いました。|Tôi đã mua chiếc áo sơ mi trắng.
くろい|黒い靴を買います。|Tôi mua đôi giày đen.
あかい|赤い花がきれいです。|Bông hoa đỏ đẹp.
あおい|青い車は私のです。|Chiếc xe xanh dương là của tôi.
さくら|桜はきれいです。|Hoa anh đào đẹp.
やま|富士山は高い山です。|Núi Phú Sĩ là ngọn núi cao.
まち|京都は静かな町です。|Kyoto là thành phố yên tĩnh.
たべもの|日本の食べ物はおいしいです。|Đồ ăn Nhật ngon.
くるま|この車は新しいです。|Chiếc xe này mới.
ところ|京都はきれいな所です。|Kyoto là nơi đẹp.
りょう|私の寮は静かです。|Ký túc xá của tôi yên tĩnh.
べんきょう|日本語の勉強は楽しいです。|Việc học tiếng Nhật rất vui.
せいかつ|日本の生活は忙しいです。|Cuộc sống ở Nhật bận rộn.
しごと|仕事は忙しいです。|Công việc bận rộn.
どう|日本の生活はどうですか。|Cuộc sống ở Nhật thế nào?
どんな〜|京都はどんな町ですか。|Kyoto là thành phố như thế nào?
どれ|あなたのかばんはどれですか。|Cái cặp của bạn là cái nào?
とても|この料理はとてもおいしいです。|Món ăn này rất ngon.
あまり|この本はあまり面白くないです。|Quyển sách này không thú vị lắm.
そして|京都は静かです。そして、きれいです。|Kyoto yên tĩnh. Và cũng đẹp nữa.
〜が、〜|日本語は難しいですが、面白いです。|Tiếng Nhật khó nhưng thú vị.
おげんきですか|お元気ですか。|Bạn khỏe không?
そうですね|そうですね。とてもきれいですね。|Đúng nhỉ. Đẹp quá nhỉ.
`,
9: `
わかります|日本語が分かります。|Tôi hiểu tiếng Nhật.
あります|時間があります。|Tôi có thời gian.
すき[な]|私は音楽が好きです。|Tôi thích âm nhạc.
きらい[な]|私は肉が嫌いです。|Tôi ghét thịt.
じょうず[な]|田中さんは料理が上手です。|Anh Tanaka nấu ăn giỏi.
へた[な]|私は歌が下手です。|Tôi hát dở.
りょうり|私は日本の料理が好きです。|Tôi thích món ăn Nhật.
のみもの|どんな飲み物が好きですか。|Bạn thích đồ uống nào?
スポーツ|どんなスポーツが好きですか。|Bạn thích môn thể thao nào?
やきゅう|私は野球が好きです。|Tôi thích bóng chày.
ダンス|妹はダンスが上手です。|Em gái tôi nhảy giỏi.
おんがく|私は音楽が好きです。|Tôi thích âm nhạc.
うた|この歌は有名です。|Bài hát này nổi tiếng.
クラシック|私はクラシックが好きです。|Tôi thích nhạc cổ điển.
ジャズ|兄はジャズが好きです。|Anh trai tôi thích nhạc jazz.
コンサート|来週、コンサートがあります。|Tuần sau có buổi hòa nhạc.
カラオケ|カラオケが好きです。|Tôi thích karaoke.
かぶき|歌舞伎を見たいです。|Tôi muốn xem kịch Kabuki.
え|私は絵が下手です。|Tôi vẽ dở.
じ|田中さんは字が上手です。|Anh Tanaka viết chữ đẹp.
かんじ|漢字が分かりません。|Tôi không hiểu chữ Hán.
ひらがな|ひらがなが分かります。|Tôi biết chữ Hiragana.
かたかな|かたかなは難しいです。|Chữ Katakana khó.
ローマじ|ローマ字で名前を書きます。|Tôi viết tên bằng chữ La-tinh.
こまかいおかね|細かいお金がありません。|Tôi không có tiền lẻ.
チケット|コンサートのチケットがあります。|Tôi có vé buổi hòa nhạc.
じかん|今日は時間がありません。|Hôm nay tôi không có thời gian.
ようじ|今日は用事があります。|Hôm nay tôi có việc bận.
やくそく|友達と約束があります。|Tôi có hẹn với bạn.
アルバイト|土曜日はアルバイトがあります。|Thứ Bảy tôi có việc làm thêm.
ごしゅじん|田中さんのご主人は医者です。|Chồng của chị Tanaka là bác sĩ.
おっと|夫は会社員です。|Chồng tôi là nhân viên công ty.
おくさん|山田さんの奥さんは先生です。|Vợ của anh Yamada là giáo viên.
つま|妻は料理が上手です。|Vợ tôi nấu ăn giỏi.
こども|私は子供が二人います。|Tôi có hai đứa con.
よく|日本語がよく分かります。|Tôi hiểu tiếng Nhật rất rõ.
だいたい|だいたい分かります。|Tôi hiểu đại khái.
たくさん|宿題がたくさんあります。|Có nhiều bài tập về nhà.
すこし|日本語が少し分かります。|Tôi hiểu một chút tiếng Nhật.
ぜんぜん|ひらがなが全然分かりません。|Tôi hoàn toàn không biết chữ Hiragana.
はやく|明日は早く起きます。|Ngày mai tôi sẽ dậy sớm.
〜から|時間がありませんから、行きません。|Vì không có thời gian nên tôi không đi.
どうして|どうして行きませんか。|Tại sao bạn không đi?
ざんねんです|残念です。|Tiếc quá.
もしもし|もしもし、田中ですが。|Alo, tôi là Tanaka đây.
`,
10: `
います|部屋に猫がいます。|Có con mèo trong phòng.
いろいろ[な]|店にいろいろな物があります。|Cửa hàng có nhiều loại đồ vật.
おとこのひと|あそこに男の人がいます。|Ở đằng kia có một người đàn ông.
おんなのひと|あそこに女の人がいます。|Ở đằng kia có một người phụ nữ.
おとこのこ|庭に男の子がいます。|Trong vườn có một bé trai.
おんなのこ|公園に女の子がいます。|Trong công viên có một bé gái.
いぬ|庭に犬がいます。|Có con chó ở trong vườn.
ねこ|机の下に猫がいます。|Có con mèo dưới bàn.
き|庭に木があります。|Trong vườn có cái cây.
もの|かばんの中にいろいろな物があります。|Trong cặp có nhiều thứ.
フィルム|カメラの中にフィルムがあります。|Trong máy ảnh có phim.
でんち|箱の中に電池があります。|Trong hộp có pin.
はこ|机の上に箱があります。|Trên bàn có cái hộp.
スイッチ|ドアの横にスイッチがあります。|Cạnh cửa có công tắc.
れいぞうこ|冷蔵庫の中に牛乳があります。|Trong tủ lạnh có sữa.
テーブル|テーブルの上に花があります。|Trên bàn có hoa.
ベッド|部屋にベッドがあります。|Trong phòng có giường.
たな|本は棚の中にあります。|Sách ở trong kệ.
ドア|ドアの前に人がいます。|Có người ở trước cửa.
まど|窓の近くに机があります。|Gần cửa sổ có cái bàn.
ポスト|駅の前にポストがあります。|Trước ga có hòm thư.
ビル|あそこに大きいビルがあります。|Ở kia có tòa nhà lớn.
こうえん|うちの近くに公園があります。|Gần nhà tôi có công viên.
きっさてん|駅の前に喫茶店があります。|Trước ga có quán cà phê.
ほんや|銀行の隣に本屋があります。|Bên cạnh ngân hàng có hiệu sách.
〜や|あそこに花屋があります。|Ở kia có tiệm hoa.
のりば|バスの乗り場はどこですか。|Bến xe buýt ở đâu vậy?
けん|ここは大阪県です。|Đây là tỉnh Osaka.
うえ|机の上に本があります。|Trên bàn có sách.
した|机の下に猫がいます。|Dưới bàn có con mèo.
まえ|駅の前に銀行があります。|Trước ga có ngân hàng.
うしろ|ビルの後ろに公園があります。|Phía sau tòa nhà có công viên.
みぎ|銀行の右に郵便局があります。|Bên phải ngân hàng có bưu điện.
ひだり|ドアの左にスイッチがあります。|Bên trái cửa có công tắc.
なか|かばんの中に辞書があります。|Trong cặp có từ điển.
そと|部屋の外に犬がいます。|Bên ngoài phòng có con chó.
となり|私の隣にミラーさんがいます。|Bên cạnh tôi có anh Miller.
ちかく|駅の近くにスーパーがあります。|Gần ga có siêu thị.
あいだ|銀行と郵便局の間に本屋があります。|Giữa ngân hàng và bưu điện có hiệu sách.
〜や〜[など]|机の上に本やノートがあります。|Trên bàn có sách, vở, v.v.
いちばん〜|一番上に本があります。|Ở trên cùng có sách.
〜だんめ|上から二段目に辞書があります。|Ở ngăn thứ hai từ trên xuống có từ điển.
`,
11: `
います|私は東京に兄が一人います。|Tôi có một anh trai ở Tokyo.
かかります|会社まで三十分かかります。|Đến công ty mất 30 phút.
やすみます|きのうは会社を休みました。|Hôm qua tôi đã nghỉ làm.
ひとつ|りんごを一つください。|Cho tôi một quả táo.
ふたつ|みかんを二つ買います。|Tôi mua hai quả quýt.
みっつ|ケーキを三つ食べました。|Tôi đã ăn ba cái bánh.
よっつ|卵を四つ買いました。|Tôi đã mua bốn quả trứng.
いつつ|りんごを五つください。|Cho tôi năm quả táo.
むっつ|みかんが六つあります。|Có sáu quả quýt.
ななつ|ケーキを七つ買います。|Tôi mua bảy cái bánh.
やっつ|卵が八つあります。|Có tám quả trứng.
ここのつ|りんごを九つ食べました。|Tôi đã ăn chín quả táo.
とお|みかんを十買いました。|Tôi đã mua mười quả quýt.
いくつ|りんごをいくつ買いましたか。|Bạn đã mua mấy quả táo?
ひとり|家族は一人です。|Gia đình tôi chỉ có một người.
ふたり|私は子供が二人います。|Tôi có hai đứa con.
〜にん|会社に外国人が三人います。|Công ty có ba người nước ngoài.
〜だい|会社に車が二台あります。|Công ty có hai chiếc xe.
〜まい|切手を五枚ください。|Cho tôi năm con tem.
〜かい|一週間に二回テニスをします。|Một tuần tôi chơi tennis hai lần.
りんご|りんごを三つ買いました。|Tôi đã mua ba quả táo.
みかん|みかんを五つ食べました。|Tôi đã ăn năm quả quýt.
サンドイッチ|昼ご飯はサンドイッチです。|Bữa trưa của tôi là bánh sandwich.
カレー|昨日、カレーを食べました。|Hôm qua tôi đã ăn cà ri.
アイスクリーム|アイスクリームを二つください。|Cho tôi hai cái kem.
きって|八十円の切手を五枚ください。|Cho tôi năm con tem 80 yên.
はがき|はがきを三枚買いました。|Tôi đã mua ba tấm bưu thiếp.
ふうとう|封筒を五枚ください。|Cho tôi năm cái phong bì.
そくたつ|速達で手紙を送ります。|Tôi gửi thư bằng chuyển phát nhanh.
かきとめ|書留でお金を送ります。|Tôi gửi tiền bằng thư bảo đảm.
エアメール|エアメールで国へ手紙を送ります。|Tôi gửi thư về nước bằng đường hàng không.
ふなびん|船便で荷物を送ります。|Tôi gửi hành lý bằng đường biển.
りょうしん|両親は国にいます。|Bố mẹ tôi ở quê.
きょうだい|兄弟は何人いますか。|Bạn có mấy anh chị em?
あに|兄は東京にいます。|Anh trai tôi ở Tokyo.
おにいさん|田中さんのお兄さんは医者です。|Anh trai của anh Tanaka là bác sĩ.
あね|姉は銀行員です。|Chị gái tôi là nhân viên ngân hàng.
おねえさん|山田さんのお姉さんは先生です。|Chị gái của anh Yamada là giáo viên.
おとうと|弟は大学生です。|Em trai tôi là sinh viên đại học.
おとうとさん|ミラーさんの弟さんは学生です。|Em trai của anh Miller là sinh viên.
いもうと|妹は高校生です。|Em gái tôi là học sinh cấp 3.
いもうとさん|田中さんの妹さんは銀行にいます。|Em gái của anh Tanaka làm ở ngân hàng.
がいこく|外国へ行きたいです。|Tôi muốn đi nước ngoài.
〜じかん|毎日、二時間勉強します。|Mỗi ngày tôi học hai tiếng.
〜しゅうかん|日本に二週間います。|Tôi ở Nhật hai tuần.
〜かげつ|日本に三か月います。|Tôi ở Nhật ba tháng.
〜ねん|日本に一年います。|Tôi ở Nhật một năm.
〜ぐらい|会社まで一時間ぐらいかかります。|Đến công ty mất khoảng một tiếng.
どのくらい|会社までどのくらいかかりますか。|Đến công ty mất bao lâu?
ぜんぶで|全部で五百円です。|Tổng cộng là 500 yên.
みんな|みんなで食べましょう。|Mọi người cùng ăn nhé.
〜だけ|日曜日だけ休みです。|Chỉ chủ nhật là nghỉ.
いらっしゃいませ|いらっしゃいませ。何にしますか。|Xin chào quý khách. Quý khách dùng gì ạ?
おねがいします|コーヒーをお願いします。|Làm ơn cho tôi cà phê.
かしこまりました|はい、かしこまりました。|Vâng, tôi hiểu rồi ạ.
`,
12: `
かんたん[な]|この問題は簡単です。|Câu hỏi này đơn giản.
ちかい|駅は近いです。|Nhà ga ở gần.
とおい|大阪は遠いです。|Osaka thì xa.
はやい|新幹線は速いです。|Tàu Shinkansen nhanh.
おそい|バスは遅いです。|Xe buýt chậm.
おおい|東京は人が多いです。|Tokyo đông người.
すくない|この町は人が少ないです。|Thị trấn này ít người.
あたたかい|今日は暖かいです。|Hôm nay trời ấm.
すずしい|秋は涼しいです。|Mùa thu thì mát mẻ.
あまい|このケーキは甘いです。|Cái bánh này ngọt.
からい|このカレーは辛いです。|Món cà ri này cay.
おもい|このかばんは重いです。|Cái cặp này nặng.
かるい|このパソコンは軽いです。|Cái máy tính này nhẹ.
きせつ|どの季節が好きですか。|Bạn thích mùa nào?
はる|春は暖かいです。|Mùa xuân ấm áp.
なつ|夏は暑いです。|Mùa hè nóng.
あき|秋は涼しいです。|Mùa thu mát mẻ.
ふゆ|冬は寒いです。|Mùa đông lạnh.
てんき|今日はいい天気です。|Hôm nay thời tiết đẹp.
あめ|昨日は雨でした。|Hôm qua trời mưa.
ゆき|冬は雪が降ります。|Mùa đông tuyết rơi.
くもり|今日は曇りです。|Hôm nay trời nhiều mây.
ホテル|このホテルは高いです。|Khách sạn này đắt.
くうこう|空港は遠いです。|Sân bay ở xa.
うみ|海はきれいでした。|Biển đã rất đẹp.
せかい|世界で一番高い山は何ですか。|Ngọn núi cao nhất thế giới là gì?
パーティー|昨日のパーティーは楽しかったです。|Bữa tiệc hôm qua rất vui.
おまつり|京都のお祭りは有名です。|Lễ hội ở Kyoto nổi tiếng.
すきやき|すき焼きはおいしいです。|Sukiyaki ngon.
さしみ|刺身を食べました。|Tôi đã ăn sashimi.
おすし|お寿司が好きです。|Tôi thích sushi.
てんぷら|てんぷらは高いです。|Tempura thì đắt.
いけばな|生け花は難しいです。|Cắm hoa khó.
もみじ|秋は紅葉がきれいです。|Mùa thu lá đỏ đẹp.
どちら|犬と猫とどちらが好きですか。|Chó và mèo, bạn thích con nào hơn?
どちらも|どちらも好きです。|Tôi thích cả hai.
ずっと|電車よりバスのほうがずっと安いです。|Xe buýt rẻ hơn tàu điện nhiều.
はじめて|初めて日本へ来ました。|Tôi đến Nhật lần đầu tiên.
ただいま|ただいま。|Tôi về rồi đây.
おかえりなさい|お帰りなさい。|Con về rồi đấy à.
すごいですね|日本語が上手ですね。すごいですね。|Bạn giỏi tiếng Nhật quá. Tuyệt thật.
でも|寒いです。でも、きれいです。|Trời lạnh. Nhưng đẹp.
ほんとうですか|本当ですか。|Thật không?
つかれました|今日は疲れました。|Hôm nay tôi mệt rồi.
`,
13: `
あそびます|日曜日に友達と遊びます。|Chủ nhật tôi chơi với bạn.
およぎます|海で泳ぎたいです。|Tôi muốn bơi ở biển.
むかえます|空港で友達を迎えます。|Tôi đón bạn ở sân bay.
つかれます|今日は疲れました。|Hôm nay tôi mệt.
だします|手紙を出しに行きます。|Tôi đi gửi thư.
はいります|喫茶店に入ります。|Tôi vào quán cà phê.
でます|喫茶店を出ます。|Tôi ra khỏi quán cà phê.
けっこんします|来年、結婚します。|Sang năm tôi sẽ kết hôn.
かいものします|デパートで買い物します。|Tôi mua sắm ở trung tâm bách hóa.
しょくじします|レストランで食事します。|Tôi dùng bữa ở nhà hàng.
さんぽします|公園を散歩します。|Tôi đi dạo trong công viên.
たいへん[な]|仕事は大変です。|Công việc vất vả.
ほしい|新しいパソコンが欲しいです。|Tôi muốn có chiếc máy tính mới.
さびしい|一人で寂しいです。|Ở một mình thật cô đơn.
ひろい|この部屋は広いです。|Căn phòng này rộng.
せまい|私の部屋は狭いです。|Phòng của tôi chật.
しやくしょ|市役所へ行きます。|Tôi đến tòa thị chính.
プール|プールで泳ぎます。|Tôi bơi ở bể bơi.
かわ|川で泳ぎたいです。|Tôi muốn bơi ở sông.
けいざい|経済を勉強します。|Tôi học kinh tế.
びじゅつ|美術を勉強したいです。|Tôi muốn học mỹ thuật.
つり|日曜日に釣りに行きます。|Chủ nhật tôi đi câu cá.
スキー|冬にスキーに行きます。|Mùa đông tôi đi trượt tuyết.
しゅうまつ|週末は何をしますか。|Cuối tuần bạn làm gì?
〜ごろ|七時ごろ起きます。|Tôi dậy vào khoảng 7 giờ.
なにか|何か飲みませんか。|Bạn uống gì đó nhé?
どこか|どこか行きませんか。|Chúng ta đi đâu đó nhé?
おなかがすきました|おなかが空きました。|Tôi đói bụng rồi.
おなかがいっぱいです|もう、おなかがいっぱいです。|Tôi no bụng rồi.
のどがかわきました|のどが渇きました。|Tôi khát nước rồi.
そうしましょう|一緒に食べましょう。そうしましょう。|Cùng ăn nhé. Làm vậy đi.
ごちゅうもんは|ご注文は何ですか。|Quý khách gọi món gì ạ?
ていしょく|昼は定食を食べます。|Buổi trưa tôi ăn cơm suất.
ぎゅうどん|牛丼を食べました。|Tôi đã ăn cơm thịt bò.
`,
14: `
つけます|部屋の電気をつけます。|Tôi bật đèn phòng.
けします|エアコンを消します。|Tôi tắt máy điều hòa.
あけます|窓を開けてください。|Làm ơn mở cửa sổ.
しめます|ドアを閉めてください。|Làm ơn đóng cửa.
いそぎます|急いでください。|Làm ơn nhanh lên.
まちます|ちょっと待ってください。|Xin hãy đợi một chút.
とめます|ここで車を止めてください。|Làm ơn dừng xe ở đây.
まがります|あの角を右へ曲がってください。|Hãy rẽ phải ở góc kia.
もちます|荷物を持ちましょうか。|Tôi mang hành lý giúp bạn nhé?
とります|その辞書を取ってください。|Làm ơn lấy giúp tôi quyển từ điển đó.
てつだいます|仕事を手伝います。|Tôi giúp bạn làm việc.
よびます|タクシーを呼んでください。|Làm ơn gọi taxi.
はなします|ゆっくり話してください。|Làm ơn nói chậm thôi.
みせます|パスポートを見せてください。|Làm ơn cho xem hộ chiếu.
おしえます|住所を教えてください。|Làm ơn cho tôi biết địa chỉ.
はじめます|会議を始めます。|Chúng ta bắt đầu cuộc họp.
ふります|雨が降っています。|Trời đang mưa.
コピーします|この資料をコピーします。|Tôi photo tài liệu này.
エアコン|エアコンをつけてください。|Làm ơn bật điều hòa.
パスポート|パスポートを見せてください。|Làm ơn cho xem hộ chiếu.
なまえ|ここに名前を書いてください。|Làm ơn viết tên vào đây.
じゅうしょ|住所を教えてください。|Làm ơn cho biết địa chỉ.
ちず|地図をかいてください。|Làm ơn vẽ bản đồ giúp tôi.
しお|塩を取ってください。|Làm ơn lấy giúp tôi lọ muối.
さとう|コーヒーに砂糖を入れます。|Tôi cho đường vào cà phê.
もんだい|この問題が分かりません。|Tôi không hiểu câu hỏi này.
こたえ|答えを書いてください。|Làm ơn viết câu trả lời.
よみかた|この漢字の読み方を教えてください。|Làm ơn chỉ cho tôi cách đọc chữ Hán này.
〜かた|使い方を教えてください。|Làm ơn chỉ cho tôi cách sử dụng.
まっすぐ|まっすぐ行ってください。|Hãy đi thẳng.
ゆっくり|ゆっくり話してください。|Làm ơn nói chậm thôi.
すぐ|すぐ来てください。|Làm ơn đến ngay.
また|また来てください。|Hãy đến lần nữa nhé.
あとで|後で電話します。|Lát nữa tôi sẽ gọi điện.
もうすこし|もう少し待ってください。|Xin hãy đợi thêm chút nữa.
もう〜|もう一度お願いします。|Làm ơn một lần nữa.
さあ|さあ、行きましょう。|Nào, chúng ta đi thôi.
あれ?|あれ? かぎがありません。|Ủa? Chìa khóa không có.
しんごう|信号を右へ曲がってください。|Hãy rẽ phải ở chỗ đèn giao thông.
かど|その角を左へ曲がります。|Tôi rẽ trái ở góc đó.
はし|あの橋を渡ってください。|Hãy qua cây cầu kia.
ちゅうしゃじょう|駐車場はどこですか。|Bãi đỗ xe ở đâu vậy?
〜め|二つ目の信号を右へ曲がってください。|Hãy rẽ phải ở đèn giao thông thứ hai.
おつり|お釣りは二百円です。|Tiền thừa là 200 yên.
`,
15: `
たちます|ここに立ってください。|Làm ơn đứng ở đây.
すわります|ここに座ってもいいですか。|Tôi ngồi ở đây được không?
つかいます|この辞書を使ってもいいですか。|Tôi dùng quyển từ điển này được không?
おきます|ここに荷物を置いてもいいですか。|Tôi để hành lý ở đây được không?
つくります|母は料理を作ります。|Mẹ tôi nấu ăn.
うります|あの店で果物を売っています。|Cửa hàng kia đang bán trái cây.
しります|その人を知っています。|Tôi biết người đó.
すみます|私は東京に住んでいます。|Tôi đang sống ở Tokyo.
けんきゅうします|大学で経済を研究しています。|Tôi đang nghiên cứu kinh tế ở trường đại học.
しりょう|この資料をコピーしてもいいですか。|Tôi photo tài liệu này được không?
カタログ|カタログを見てもいいですか。|Tôi xem ca-ta-lô được không?
じこくひょう|時刻表を見ます。|Tôi xem bảng giờ tàu chạy.
ふく|新しい服を買いました。|Tôi đã mua quần áo mới.
せいひん|この製品は有名です。|Sản phẩm này nổi tiếng.
ソフト|新しいソフトを使っています。|Tôi đang dùng phần mềm mới.
せんもん|専門は経済です。|Chuyên môn của tôi là kinh tế.
はいしゃ|歯医者へ行きます。|Tôi đi nha sĩ.
とこや|床屋で髪を切ります。|Tôi cắt tóc ở tiệm cắt tóc.
プレイガイド|プレイガイドでチケットを買います。|Tôi mua vé ở quầy bán vé.
どくしん|私は独身です。|Tôi độc thân.
とくに|特に問題はありません。|Không có vấn đề gì đặc biệt.
おもいだします|名前を思い出します。|Tôi nhớ ra tên.
ごかぞく|ご家族は何人ですか。|Gia đình bạn có mấy người?
こうこう|妹は高校で勉強しています。|Em gái tôi đang học ở trường cấp 3.
`,
16: `
のります|毎日、電車に乗ります。|Mỗi ngày tôi đi tàu điện.
おります|次の駅で降ります。|Tôi xuống ở ga tiếp theo.
のりかえます|新宿で電車を乗り換えます。|Tôi đổi tàu ở Shinjuku.
あびます|毎朝、シャワーを浴びます。|Mỗi sáng tôi tắm vòi sen.
いれます|コーヒーに砂糖を入れます。|Tôi cho đường vào cà phê.
だします|財布からお金を出します。|Tôi lấy tiền ra từ ví.
はいります|来年、大学に入ります。|Sang năm tôi sẽ vào đại học.
でます|三年前に大学を出ました。|Ba năm trước tôi đã tốt nghiệp đại học.
やめます|先月、会社を辞めました。|Tháng trước tôi đã nghỉ việc ở công ty.
おします|このボタンを押してください。|Làm ơn ấn nút này.
わかい|田中さんは若いです。|Anh Tanaka còn trẻ.
ながい|この川は長いです。|Con sông này dài.
みじかい|髪が短いです。|Tóc tôi ngắn.
あかるい|この部屋は明るいです。|Căn phòng này sáng.
くらい|夜の道は暗いです。|Đường ban đêm tối.
せがたかい|弟は背が高いです。|Em trai tôi cao.
あたまがいい|山田さんは頭がいいです。|Anh Yamada thông minh.
からだ|体に気をつけてください。|Hãy giữ gìn sức khỏe.
あたま|頭が痛いです。|Tôi bị đau đầu.
かみ|姉は髪が長いです。|Chị tôi tóc dài.
かお|彼は顔が小さいです。|Anh ấy mặt nhỏ.
め|妹は目が大きいです。|Em gái tôi mắt to.
みみ|兄は耳が大きいです。|Anh trai tôi tai to.
くち|口を大きく開けてください。|Làm ơn há miệng to ra.
は|毎日、歯を磨きます。|Mỗi ngày tôi đánh răng.
おなか|おなかが痛いです。|Tôi bị đau bụng.
あし|足が長いです。|Chân dài.
サービス|このホテルはサービスがいいです。|Khách sạn này dịch vụ tốt.
ジョギング|毎朝、ジョギングをします。|Mỗi sáng tôi chạy bộ.
シャワー|シャワーを浴びてから、寝ます。|Sau khi tắm vòi sen tôi đi ngủ.
みどり|緑の山がきれいです。|Ngọn núi xanh đẹp.
おてら|京都のお寺は有名です。|Những ngôi chùa ở Kyoto nổi tiếng.
じんじゃ|神社へ行きました。|Tôi đã đến đền thờ.
りゅうがくせい|私は日本の大学の留学生です。|Tôi là du học sinh của một trường đại học Nhật.
〜ばん|電車は三番に来ます。|Tàu sẽ đến ở đường số 3.
どうやって|駅までどうやって行きますか。|Bạn đến ga bằng cách nào?
どの〜|どのボタンを押しますか。|Bạn ấn nút nào?
まだまだです|いいえ、まだまだです。|Không đâu, tôi còn kém lắm.
まず|まず、このボタンを押します。|Trước tiên, ấn nút này.
つぎに|次に、暗証番号を押します。|Tiếp theo, ấn mật khẩu.
キャッシュカード|キャッシュカードを入れます。|Tôi cho thẻ ATM vào.
あんしょうばんごう|暗証番号を押してください。|Làm ơn nhập mật khẩu.
きんがく|金額を押してください。|Làm ơn nhập số tiền.
かくにん|確認のボタンを押します。|Tôi ấn nút xác nhận.
ボタン|このボタンを押してください。|Làm ơn ấn nút này.
`,
17: `
おぼえます|毎日、新しい言葉を覚えます。|Mỗi ngày tôi học thuộc từ mới.
わすれます|宿題を忘れました。|Tôi đã quên bài tập về nhà.
なくします|財布をなくしました。|Tôi đã làm mất ví.
だします|明日までにレポートを出します。|Tôi sẽ nộp báo cáo trước ngày mai.
はらいます|レストランでお金を払います。|Tôi trả tiền ở nhà hàng.
かえします|図書館に本を返します。|Tôi trả sách cho thư viện.
でかけます|日曜日に友達と出かけます。|Chủ nhật tôi đi ra ngoài với bạn.
ぬぎます|ここで靴を脱いでください。|Làm ơn cởi giày ở đây.
もっていきます|傘を持って行きます。|Tôi mang ô theo.
もってきます|明日、辞書を持って来てください。|Ngày mai hãy mang từ điển đến.
しんぱいします|母は私のことを心配しています。|Mẹ tôi đang lo lắng cho tôi.
ざんぎょうします|昨日、残業しました。|Hôm qua tôi đã làm thêm giờ.
しゅっちょうします|来週、大阪へ出張します。|Tuần sau tôi đi công tác ở Osaka.
のみます|薬を飲みます。|Tôi uống thuốc.
はいります|寝る前にお風呂に入ります。|Trước khi ngủ tôi tắm bồn.
たいせつ[な]|健康は大切です。|Sức khỏe rất quan trọng.
だいじょうぶ[な]|大丈夫ですか。|Bạn có sao không?
あぶない|ここは危ないです。|Chỗ này nguy hiểm.
きんえん|ここは禁煙です。|Ở đây cấm hút thuốc.
けんこうほけんしょう|健康保険証を持って来てください。|Làm ơn mang theo thẻ bảo hiểm y tế.
ねつ|熱があります。|Tôi bị sốt.
びょうき|母は病気です。|Mẹ tôi bị bệnh.
くすり|この薬を飲んでください。|Làm ơn uống thuốc này.
おふろ|毎晩、お風呂に入ります。|Mỗi tối tôi tắm bồn.
うわぎ|寒いですから、上着を着てください。|Trời lạnh nên hãy mặc áo khoác vào.
したぎ|下着を買いました。|Tôi đã mua đồ lót.
〜までに|五時までに帰ってください。|Hãy về trước 5 giờ.
ですから|熱があります。ですから、今日は休みます。|Tôi bị sốt. Vì vậy hôm nay tôi nghỉ.
どうしましたか|どうしましたか。頭が痛いです。|Bạn bị sao vậy? Tôi bị đau đầu.
いたいです|おなかが痛いです。|Tôi bị đau bụng.
のど|のどが痛いです。|Tôi bị đau họng.
おだいじに|お大事に。|Chúc bạn mau khỏe.
`,
18: `
できます|私は日本語ができます。|Tôi biết tiếng Nhật.
あらいます|手を洗います。|Tôi rửa tay.
ひきます|私はピアノが弾けます。|Tôi chơi được đàn piano.
うたいます|カラオケで歌を歌います。|Tôi hát ở karaoke.
あつめます|切手を集めるのが趣味です。|Sở thích của tôi là sưu tầm tem.
すてます|いらない紙を捨てます。|Tôi vứt giấy không cần.
かえます|銀行で円に換えます。|Tôi đổi sang yên ở ngân hàng.
うんてんします|私は車を運転できます。|Tôi lái được xe ô tô.
よやくします|ホテルを予約します。|Tôi đặt khách sạn trước.
けんがくします|工場を見学します。|Tôi tham quan nhà máy.
ピアノ|妹はピアノが弾けます。|Em gái tôi chơi được đàn piano.
〜メートル|百メートル泳げます。|Tôi bơi được 100 mét.
こくさい〜|国際電話をかけます。|Tôi gọi điện thoại quốc tế.
げんきん|現金で払います。|Tôi trả bằng tiền mặt.
しゅみ|私の趣味は映画です。|Sở thích của tôi là xem phim.
にっき|毎日、日記を書きます。|Mỗi ngày tôi viết nhật ký.
おいのり|神社でお祈りします。|Tôi cầu nguyện ở đền thờ.
かちょう|課長は今、会議室にいます。|Trưởng phòng hiện đang ở phòng họp.
ぶちょう|部長は出張しています。|Trưởng ban đang đi công tác.
しゃちょう|社長は来週、大阪へ行きます。|Giám đốc tuần sau sẽ đi Osaka.
どうぶつ|私は動物が好きです。|Tôi thích động vật.
うま|馬に乗ることができます。|Tôi biết cưỡi ngựa.
へえ|へえ、すごいですね。|Ồ, giỏi quá nhỉ.
なかなか|日本語はなかなか上手になりません。|Mãi mà tiếng Nhật vẫn chưa giỏi lên.
ぼくじょう|北海道の牧場で馬を見ました。|Tôi đã xem ngựa ở một nông trại ở Hokkaido.
ぜひ|ぜひ、来てください。|Nhất định hãy đến nhé.
`,
19: `
のぼります|昨日、富士山に登りました。|Hôm qua tôi đã leo núi Phú Sĩ.
とまります|京都のホテルに泊まりました。|Tôi đã ngủ lại khách sạn ở Kyoto.
そうじします|日曜日に部屋を掃除します。|Chủ nhật tôi dọn phòng.
せんたくします|毎週、洗濯します。|Mỗi tuần tôi giặt đồ.
れんしゅうします|毎日、ピアノを練習します。|Mỗi ngày tôi luyện tập đàn piano.
なります|来年、二十歳になります。|Sang năm tôi sẽ tròn 20 tuổi.
ねむい|昨日、寝ませんでした。眠いです。|Hôm qua tôi không ngủ. Tôi buồn ngủ.
つよい|彼は力が強いです。|Anh ấy khỏe.
よわい|私は体が弱いです。|Cơ thể tôi yếu.
ちょうし|体の調子がいいです。|Tình trạng cơ thể tôi tốt.
ゴルフ|日曜日にゴルフをします。|Chủ nhật tôi chơi golf.
すもう|相撲を見たことがあります。|Tôi đã từng xem sumo.
パチンコ|パチンコをしたことがありません。|Tôi chưa từng chơi pachinko.
おちゃ|お茶を習いたいです。|Tôi muốn học trà đạo.
ひ|休みの日は何をしますか。|Vào ngày nghỉ bạn làm gì?
いちど|北海道へ一度行ったことがあります。|Tôi đã từng đi Hokkaido một lần.
いちども|馬に乗ったことは一度もありません。|Tôi chưa từng cưỡi ngựa lần nào.
だんだん|だんだん暖かくなります。|Trời dần dần ấm lên.
もうすぐ|もうすぐ春になります。|Sắp sang mùa xuân rồi.
おかげさまで|おかげさまで、元気です。|Nhờ trời tôi vẫn khỏe.
かんぱい|みなさん、乾杯!|Mọi người, cạn ly!
じつは|実は、来月国へ帰ります。|Thật ra tháng sau tôi về nước.
ダイエット|明日からダイエットします。|Từ ngày mai tôi sẽ ăn kiêng.
なんかいも|何回も読みました。|Tôi đã đọc nhiều lần.
むり[な]|それは無理です。|Điều đó là không thể.
からだにいい|野菜は体にいいです。|Rau tốt cho sức khỏe.
`,
20: `
いります|ビザが要ります。|Tôi cần visa.
しらべます|辞書で調べます。|Tôi tra từ điển.
なおします|時計を直します。|Tôi sửa đồng hồ.
しゅうりします|パソコンを修理します。|Tôi sửa máy tính.
でんわします|あとで電話します。|Lát nữa tôi sẽ gọi điện.
ぼく|僕は学生だよ。|Mình là sinh viên đấy.
きみ|君はどこへ行くの?|Cậu đi đâu vậy?
うん|うん、行くよ。|Ừ, mình đi.
ううん|ううん、行かない。|Không, mình không đi.
ことば|この言葉の意味が分かりません。|Tôi không hiểu nghĩa từ này.
きもの|着物を着たいです。|Tôi muốn mặc kimono.
ビザ|日本へ行くとき、ビザが要ります。|Khi đi Nhật cần có visa.
はじめ|初めに名前を書きます。|Đầu tiên tôi viết tên.
おわり|終わりは五時です。|Kết thúc là lúc 5 giờ.
こっち|こっちへ来て。|Lại đây đi.
そっち|そっちはどう?|Bên đó thế nào?
あっち|あっちへ行こう。|Mình đi bên kia đi.
どっち|どっちが好き?|Cậu thích cái nào hơn?
このあいだ|この間、友達に会いました。|Hôm nọ tôi đã gặp bạn.
みんなで|みんなで行こう。|Mọi người cùng đi nào.
〜けど|高いけど、買う。|Đắt nhưng mình vẫn mua.
`,
21: `
おもいます|明日は雨が降ると思います。|Tôi nghĩ ngày mai trời sẽ mưa.
いいます|先生は「明日、試験があります」と言いました。|Thầy giáo nói rằng ngày mai có kỳ thi.
たります|お金が足りません。|Tiền không đủ.
かちます|昨日の試合に勝ちました。|Tôi đã thắng trận đấu hôm qua.
まけます|昨日の試合に負けました。|Tôi đã thua trận đấu hôm qua.
あります|来週、お祭りがあります。|Tuần sau có lễ hội.
やくにたちます|この辞書は役に立ちます。|Quyển từ điển này có ích.
むだ[な]|それは無駄だと思います。|Tôi nghĩ điều đó là vô ích.
ふべん[な]|この町は不便だと思います。|Tôi nghĩ thị trấn này bất tiện.
おなじ|私は田中さんと同じ会社です。|Tôi làm cùng công ty với anh Tanaka.
すごい|あの人の日本語はすごいですね。|Tiếng Nhật của người kia giỏi quá.
しゅしょう|首相は今日、大阪へ行きます。|Hôm nay thủ tướng đi Osaka.
だいとうりょう|大統領のスピーチを聞きました。|Tôi đã nghe bài phát biểu của tổng thống.
せいじ|私は政治に興味があります。|Tôi quan tâm đến chính trị.
ニュース|毎晩、ニュースを見ます。|Mỗi tối tôi xem tin tức.
スピーチ|結婚式でスピーチをしました。|Tôi đã phát biểu ở đám cưới.
しあい|昨日の試合は面白かったです。|Trận đấu hôm qua rất thú vị.
いけん|私の意見を言います。|Tôi nói ý kiến của mình.
おはなし|先生のお話は面白いです。|Câu chuyện của thầy giáo rất thú vị.
ユーモア|田中さんの話はユーモアがあります。|Câu chuyện của anh Tanaka rất hài hước.
デザイン|このシャツのデザインはいいですね。|Thiết kế của chiếc áo này đẹp nhỉ.
こうつう|東京は交通が便利です。|Giao thông ở Tokyo thuận tiện.
ラッシュ|朝のラッシュは大変です。|Giờ cao điểm buổi sáng thật vất vả.
さいきん|最近、忙しいです。|Gần đây tôi bận.
たぶん|たぶん、明日は雨が降るでしょう。|Có lẽ ngày mai trời sẽ mưa.
きっと|きっと来ると思います。|Tôi nghĩ chắc chắn anh ấy sẽ đến.
ほんとうに|本当にありがとうございます。|Thực sự cảm ơn bạn.
そんなに|そんなに高くないです。|Không đắt đến mức đó.
〜について|日本の経済について勉強しています。|Tôi đang học về kinh tế Nhật Bản.
しかたがありません|仕方がありません。|Không còn cách nào khác.
しばらくですね|あ、しばらくですね。|A, lâu quá không gặp nhỉ.
もちろん|もちろん、行きます。|Dĩ nhiên là tôi đi.
`,
22: `
きます|白いシャツを着ます。|Tôi mặc áo sơ mi trắng.
はきます|黒い靴をはきます。|Tôi đi đôi giày đen.
かぶります|帽子をかぶります。|Tôi đội mũ.
かけます|眼鏡をかけます。|Tôi đeo kính.
うまれます|私は東京で生まれました。|Tôi sinh ra ở Tokyo.
コート|寒いですから、コートを着ます。|Trời lạnh nên tôi mặc áo khoác.
スーツ|あの人は黒いスーツを着ています。|Người kia đang mặc bộ com-lê đen.
セーター|青いセーターを買いました。|Tôi đã mua chiếc áo len xanh.
ぼうし|あの帽子をかぶっている人は田中さんです。|Người đội chiếc mũ kia là anh Tanaka.
めがね|眼鏡をかけている人はミラーさんです。|Người đeo kính là anh Miller.
おめでとうございます|結婚、おめでとうございます。|Chúc mừng bạn kết hôn.
やちん|この部屋の家賃は五万円です。|Tiền thuê phòng này là 50.000 yên.
わしつ|私の部屋は和室です。|Phòng của tôi là phòng kiểu Nhật.
おしいれ|布団は押し入れの中にあります。|Chăn đệm ở trong tủ âm tường.
ふとん|毎晩、布団で寝ます。|Mỗi tối tôi ngủ trên chăn đệm.
アパート|駅の近くのアパートに住んでいます。|Tôi sống ở căn hộ gần ga.
ようふく|洋服を買いに行きます。|Tôi đi mua quần áo kiểu Tây.
`,
23: `
ききます|先生に分からないことを聞きます。|Tôi hỏi thầy giáo điều mình không hiểu.
まわします|このボタンを右へ回します。|Vặn nút này sang phải.
ひきます|ドアを引いてください。|Làm ơn kéo cửa.
かえます|音を大きくするとき、このボタンを変えます。|Khi muốn tăng âm lượng, ta thay đổi nút này.
さわります|この機械に触らないでください。|Xin đừng chạm vào cái máy này.
でます|このボタンを押すと、お釣りが出ます。|Nếu ấn nút này thì tiền thừa sẽ ra.
うごきます|この機械が動きません。|Cái máy này không chạy.
あるきます|駅まで歩きます。|Tôi đi bộ đến ga.
わたります|橋を渡ります。|Tôi băng qua cầu.
きをつけます|車に気をつけてください。|Hãy cẩn thận xe cộ.
ひっこしします|来月、引っ越しします。|Tháng sau tôi sẽ chuyển nhà.
でんきや|電気屋でテレビを買いました。|Tôi đã mua ti vi ở cửa hàng điện máy.
サイズ|この靴はサイズが小さいです。|Đôi giày này cỡ nhỏ.
おと|音が大きいです。|Âm thanh to.
きかい|この機械は便利です。|Cái máy này tiện lợi.
つまみ|このつまみを回してください。|Làm ơn vặn núm này.
こしょう|エアコンが故障しました。|Máy điều hòa bị hỏng.
みち|この道をまっすぐ行ってください。|Hãy đi thẳng con đường này.
こうさてん|交差点を右へ曲がってください。|Hãy rẽ phải ở ngã tư.
とおり|この通りは静かです。|Con đường này yên tĩnh.
ふみきり|踏切を渡ります。|Tôi băng qua chỗ chắn tàu.
ガス|ガスをつけます。|Tôi bật ga.
とし|年を取りました。|Tôi đã già đi.
しょうがつ|お正月は国へ帰ります。|Dịp Tết tôi về nước.
`,
24: `
くれます|友達が私に本をくれました。|Bạn đã tặng tôi quyển sách.
つれていきます|友達を病院へ連れて行きます。|Tôi dẫn bạn đến bệnh viện.
つれてきます|子供を連れて来ました。|Tôi đã dẫn con đến.
おくります|友達を駅まで送ります。|Tôi tiễn bạn đến ga.
しょうかいします|友達を紹介します。|Tôi giới thiệu bạn của mình.
あんないします|京都を案内します。|Tôi hướng dẫn tham quan Kyoto.
せつめいします|使い方を説明します。|Tôi giải thích cách sử dụng.
おじいさん|おじいさんは公園にいます。|Ông đang ở công viên.
おばあさん|おばあさんは元気です。|Bà vẫn khỏe.
じゅんび|パーティーの準備をします。|Tôi chuẩn bị cho bữa tiệc.
いみ|この言葉の意味は何ですか。|Nghĩa của từ này là gì?
おかし|お菓子を食べます。|Tôi ăn bánh kẹo.
ぜんぶ|宿題は全部終わりました。|Bài tập đã xong hết.
じぶんで|自分で料理を作ります。|Tôi tự nấu ăn.
ほかに|ほかに質問がありますか。|Ngoài ra còn câu hỏi nào không?
`,
25: `
かんがえます|もう少し考えます。|Tôi sẽ suy nghĩ thêm chút nữa.
つきます|駅に着いたら、電話します。|Khi đến ga tôi sẽ gọi điện.
りゅうがくします|来年、日本へ留学します。|Sang năm tôi sẽ đi du học Nhật.
とります|私は父より年を取りました。|Tôi đã già hơn bố tôi rồi.
いなか|私の田舎はきれいです。|Quê tôi đẹp.
たいしかん|大使館へ行きます。|Tôi đến đại sứ quán.
グループ|グループで勉強します。|Chúng tôi học theo nhóm.
チャンス|これはいいチャンスです。|Đây là cơ hội tốt.
おく|一億円ほしいです。|Tôi muốn có 100 triệu yên.
もし〜たら|もし雨が降ったら、行きません。|Nếu trời mưa thì tôi không đi.
いくら〜ても|いくら高くても、買います。|Dù đắt đến đâu tôi cũng mua.
てんきん|来月、大阪へ転勤します。|Tháng sau tôi chuyển công tác đến Osaka.
こと|日本語を勉強することが好きです。|Tôi thích việc học tiếng Nhật.
`
};
