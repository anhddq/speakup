/* Phòng luyện phát âm — các lỗi phổ biến nhất của người Việt */
window.PRON = [
  {
    id: "final-consonants",
    title: "Final Consonants",
    vn: "Âm cuối /t d k s z/",
    ipa: "/t/ /d/ /k/ /s/ /z/",
    why_vn: "Tiếng Việt có rất ít phụ âm cuối nên người Việt hay nuốt âm cuối của từ tiếng Anh. Người nghe sẽ hiểu nhầm: \"light\" thành \"lie\", \"bag\" thành \"back\", \"price\" thành \"pie\". Trong đàm phán, nuốt âm cuối có thể làm đối tác nghe sai con số hoặc sai hạn chót.",
    how_vn: [
      "Nói xong nguyên âm thì đừng dừng đột ngột, hãy đặt lưỡi vào đúng vị trí của âm cuối: /t/ /d/ lưỡi chạm lợi trên, /k/ lưỡi cuối chạm vòm mềm, /s/ /z/ lưỡi gần lợi trên.",
      "/t/ /k/ là âm vô thanh: bật một hơi nhẹ, không rung cổ họng. Đặt tay lên cổ, không thấy rung là đúng.",
      "/d/ /z/ là âm hữu thanh: cổ họng rung. Với /z/ kéo dài như tiếng ong vo ve \"zzz\".",
      "Luyện chậm: nói \"cat\" thành 2 nhịp \"ca - t\", sau đó nối lại thành một từ nhưng vẫn giữ rõ âm cuối."
    ],
    pairs: [
      { a: "light", b: "lie", ipa_a: "/laɪt/", ipa_b: "/laɪ/" },
      { a: "bag", b: "back", ipa_a: "/bæɡ/", ipa_b: "/bæk/" },
      { a: "price", b: "pie", ipa_a: "/praɪs/", ipa_b: "/paɪ/" },
      { a: "bed", b: "bet", ipa_a: "/bed/", ipa_b: "/bet/" },
      { a: "five", b: "fine", ipa_a: "/faɪv/", ipa_b: "/faɪn/" },
      { a: "seat", b: "sea", ipa_a: "/siːt/", ipa_b: "/siː/" }
    ],
    words: ["contract", "budget", "deadline", "meeting", "product", "sales", "market", "weekend"],
    sentences: [
      "Please send the contract before the deadline.",
      "Our budget is bigger than last month.",
      "The meeting starts at eight o'clock sharp.",
      "We need a good price for this product."
    ],
    cmu: ["T", "D", "K", "S", "Z"]
  },
  {
    id: "th",
    title: "TH Sounds",
    vn: "Âm TH /θ/ /ð/",
    ipa: "/θ/ /ð/",
    why_vn: "Tiếng Việt không có âm này nên người Việt thường nói thành /t/, /d/ hoặc /s/. Người nghe sẽ hiểu nhầm: \"think\" thành \"sink\" (chìm), \"thank\" thành \"tank\" (xe tăng), \"three\" thành \"tree\" (cái cây).",
    how_vn: [
      "Đặt đầu lưỡi nhẹ giữa hai hàm răng, chỉ lộ một chút ra ngoài, như sắp cắn nhẹ đầu lưỡi.",
      "/θ/ (think): thổi hơi ra qua khe giữa lưỡi và răng, không rung cổ họng. Nghe như tiếng gió nhẹ.",
      "/ð/ (this): cùng vị trí lưỡi nhưng cổ họng rung. Đặt tay lên cổ phải thấy rung.",
      "Tránh bật lưỡi như /t/ /d/. Hơi phải chảy liên tục, lưỡi rút về sau khi phát âm xong."
    ],
    pairs: [
      { a: "think", b: "sink", ipa_a: "/θɪŋk/", ipa_b: "/sɪŋk/" },
      { a: "three", b: "tree", ipa_a: "/θriː/", ipa_b: "/triː/" },
      { a: "thank", b: "tank", ipa_a: "/θæŋk/", ipa_b: "/tæŋk/" },
      { a: "then", b: "den", ipa_a: "/ðen/", ipa_b: "/den/" },
      { a: "thin", b: "tin", ipa_a: "/θɪn/", ipa_b: "/tɪn/" },
      { a: "breathe", b: "breeze", ipa_a: "/briːð/", ipa_b: "/briːz/" }
    ],
    words: ["think", "thank you", "three", "month", "the", "this", "with", "together"],
    sentences: [
      "Thank you for the three thousand dollars.",
      "I think this is the third month.",
      "They are together with the other team.",
      "Thursday is the best day for the meeting."
    ],
    cmu: ["TH", "DH"]
  },
  {
    id: "s-sh",
    title: "S vs SH",
    vn: "Âm /s/ và /ʃ/",
    ipa: "/s/ /ʃ/",
    why_vn: "Nhiều người Việt phát âm /ʃ/ (sh) thành /s/ vì tiếng Việt miền Nam không phân biệt rõ. Người nghe sẽ hiểu nhầm: \"ship\" thành \"sip\", \"she\" thành \"see\", \"shoes\" thành \"suits\". Nói \"I sell shares\" mà phát âm sai có thể thành \"I sell chairs\".",
    how_vn: [
      "/s/: răng khít gần nhau, đầu lưỡi gần lợi trên, môi kéo ngang, hơi thoát ra như tiếng rắn \"ssss\".",
      "/ʃ/: chu môi tròn ra phía trước như khi nói \"suỵt\", lưỡi lùi lại một chút và nâng lên, hơi thoát ra \"shhh\".",
      "Thử so sánh liên tục: \"sss - shh - sss - shh\". Cảm nhận môi chu ra khi /ʃ/ và lưỡi lùi về sau.",
      "Cả hai đều vô thanh: cổ họng không rung."
    ],
    pairs: [
      { a: "sip", b: "ship", ipa_a: "/sɪp/", ipa_b: "/ʃɪp/" },
      { a: "see", b: "she", ipa_a: "/siː/", ipa_b: "/ʃiː/" },
      { a: "sell", b: "shell", ipa_a: "/sel/", ipa_b: "/ʃel/" },
      { a: "seat", b: "sheet", ipa_a: "/siːt/", ipa_b: "/ʃiːt/" },
      { a: "save", b: "shave", ipa_a: "/seɪv/", ipa_b: "/ʃeɪv/" },
      { a: "sort", b: "short", ipa_a: "/sɔːrt/", ipa_b: "/ʃɔːrt/" }
    ],
    words: ["share", "shipment", "session", "special", "sales", "service", "cash", "finish"],
    sentences: [
      "She sells shares in the shipping business.",
      "The shipment should arrive on Tuesday.",
      "Sharon showed us the special sales sheet.",
      "We finished the session with a short speech."
    ],
    cmu: ["S", "SH"]
  },
  {
    id: "word-stress",
    title: "Word Stress",
    vn: "Trọng âm từ",
    ipa: "",
    why_vn: "Tiếng Việt là ngôn ngữ có thanh điệu, mỗi âm tiết nặng nhẹ gần như bằng nhau. Tiếng Anh thì có âm tiết nhấn mạnh hơn hẳn. Đặt sai trọng âm khiến người nghe không nhận ra từ: \"REcord\" (bản ghi) khác \"reCORD\" (ghi lại), \"PREsent\" (món quà) khác \"preSENT\" (trình bày).",
    how_vn: [
      "Tìm âm tiết nhấn: âm đó nói to hơn, dài hơn và cao giọng hơn các âm còn lại.",
      "Các âm không nhấn thì nói nhanh, nhẹ, gần như nuốt (ví dụ \"photograph\" nhấn âm đầu: PHO-to-graph).",
      "Quy tắc hay gặp: danh từ 2 âm tiết thường nhấn âm đầu (REcord), động từ 2 âm tiết thường nhấn âm sau (reCORD).",
      "Luyện bằng cách vỗ tay hoặc gõ bàn mạnh vào đúng âm tiết nhấn khi đọc từ."
    ],
    pairs: [
      { a: "REcord (n)", b: "reCORD (v)", ipa_a: "/ˈrekɔːrd/", ipa_b: "/rɪˈkɔːrd/" },
      { a: "PREsent (n)", b: "preSENT (v)", ipa_a: "/ˈprezənt/", ipa_b: "/prɪˈzent/" },
      { a: "PROject (n)", b: "proJECT (v)", ipa_a: "/ˈprɑːdʒekt/", ipa_b: "/prəˈdʒekt/" },
      { a: "IMport (n)", b: "imPORT (v)", ipa_a: "/ˈɪmpɔːrt/", ipa_b: "/ɪmˈpɔːrt/" },
      { a: "CONtract (n)", b: "conTRACT (v)", ipa_a: "/ˈkɑːntrækt/", ipa_b: "/kənˈtrækt/" },
      { a: "INcrease (n)", b: "inCREASE (v)", ipa_a: "/ˈɪnkriːs/", ipa_b: "/ɪnˈkriːs/" }
    ],
    words: ["MANager", "comPANy", "DEcision", "inDUStry", "reLAtionship", "negotiAtion", "opPORtunity", "preSENtation"],
    sentences: [
      "We need to record the record sales.",
      "I will present the present to the client.",
      "We expect an increase, so we will increase prices.",
      "Our new project will project strong growth."
    ],
    cmu: []
  },
  {
    id: "i-ee",
    title: "Short I vs Long EE",
    vn: "Âm /ɪ/ và /iː/",
    ipa: "/ɪ/ /iː/",
    why_vn: "Tiếng Việt chỉ có một âm \"i\" nên người Việt hay đọc cả hai âm này giống nhau. Hậu quả: \"ship\" (tàu) và \"sheep\" (cừu) nghe như nhau, \"live\" và \"leave\", \"bit\" và \"beat\". Nói \"I'm leaving soon\" thành \"I'm living soon\" làm người nghe hoang mang.",
    how_vn: [
      "/iː/ (sheep): môi kéo căng sang hai bên như đang cười, lưỡi nâng cao, kéo dài âm. Giống chữ \"i\" kéo dài trong tiếng Việt.",
      "/ɪ/ (ship): môi thả lỏng, miệng mở hơn một chút, âm ngắn và nhẹ, nghe hơi giống giữa \"i\" và \"ê\".",
      "Phân biệt bằng độ dài và độ căng: /iː/ dài và căng, /ɪ/ ngắn và lỏng.",
      "Luyện cặp đối lập: \"it - eat - it - eat\" cho đến khi cảm nhận được hai vị trí môi khác nhau."
    ],
    pairs: [
      { a: "ship", b: "sheep", ipa_a: "/ʃɪp/", ipa_b: "/ʃiːp/" },
      { a: "live", b: "leave", ipa_a: "/lɪv/", ipa_b: "/liːv/" },
      { a: "bit", b: "beat", ipa_a: "/bɪt/", ipa_b: "/biːt/" },
      { a: "sit", b: "seat", ipa_a: "/sɪt/", ipa_b: "/siːt/" },
      { a: "fill", b: "feel", ipa_a: "/fɪl/", ipa_b: "/fiːl/" },
      { a: "chip", b: "cheap", ipa_a: "/tʃɪp/", ipa_b: "/tʃiːp/" }
    ],
    words: ["business", "deal", "isn't", "agree", "fix", "team", "price", "please"],
    sentences: [
      "Please fill in this sheet with a green pen.",
      "I feel this is a cheap but big deal.",
      "The team will meet in the big office.",
      "We need to leave if we live far away."
    ],
    cmu: ["IH", "IY"]
  },
  {
    id: "r-l",
    title: "R and L",
    vn: "Âm /r/ và /l/",
    ipa: "/r/ /l/",
    why_vn: "Người Việt hay phát âm /r/ thành \"z\" hoặc \"l\", và bỏ hoặc đọc yếu âm /l/ ở cuối từ. Người nghe sẽ hiểu nhầm: \"light\" thành \"right\", \"play\" thành \"pray\", \"feel\" thành \"fee\". Nói \"I'll read it\" thành \"I'll lead it\" sai hoàn toàn ý.",
    how_vn: [
      "/r/ (right): cong đầu lưỡi lên nhưng KHÔNG chạm vòm miệng, môi chu tròn nhẹ, âm phát ra từ phía sau miệng.",
      "/l/ đầu từ (light): đầu lưỡi chạm chắc vào lợi trên, hơi thoát ra hai bên lưỡi.",
      "/l/ cuối từ (feel): đưa đầu lưỡi lên chạm lợi trên và giữ ở đó một nhịp, đừng thả xuống quá sớm, nếu không từ sẽ nghe như \"fee\".",
      "Luyện đối lập: \"la - ra - la - ra\", chú ý lưỡi chạm (l) và lưỡi không chạm (r)."
    ],
    pairs: [
      { a: "right", b: "light", ipa_a: "/raɪt/", ipa_b: "/laɪt/" },
      { a: "read", b: "lead", ipa_a: "/riːd/", ipa_b: "/liːd/" },
      { a: "pray", b: "play", ipa_a: "/preɪ/", ipa_b: "/pleɪ/" },
      { a: "road", b: "load", ipa_a: "/roʊd/", ipa_b: "/loʊd/" },
      { a: "correct", b: "collect", ipa_a: "/kəˈrekt/", ipa_b: "/kəˈlekt/" },
      { a: "feel", b: "fee", ipa_a: "/fiːl/", ipa_b: "/fiː/" }
    ],
    words: ["really", "report", "relationship", "problem", "client", "plan", "total", "role"],
    sentences: [
      "The real problem is the late report.",
      "Our client really likes the new plan.",
      "I will read the full report on Friday.",
      "Larry received a large order from Russia."
    ],
    cmu: ["R", "L"]
  },
  {
    id: "ed-endings",
    title: "-ed Endings",
    vn: "Đuôi -ed: /t/ /d/ /ɪd/",
    ipa: "/t/ /d/ /ɪd/",
    why_vn: "Người Việt thường bỏ hẳn đuôi -ed hoặc đọc mọi từ là \"ed\". Vì tiếng Việt không chia thì, người nghe sẽ không biết việc đã xảy ra hay chưa: \"I work yesterday\" nghe như đang nói hiện tại. Đọc sai còn làm \"asked\" nghe như \"ask\" hoặc \"ask-ed\".",
    how_vn: [
      "Sau âm vô thanh (p, k, f, s, sh, ch): đọc đuôi -ed là /t/. Ví dụ: worked /wɜːrkt/, stopped, washed. Không thêm nguyên âm.",
      "Sau âm hữu thanh và nguyên âm: đọc là /d/. Ví dụ: called, played, opened, arrived. Cổ họng rung nhẹ.",
      "Sau âm /t/ hoặc /d/: thêm âm tiết mới /ɪd/. Ví dụ: wanted /ˈwɑːntɪd/, needed, decided, started.",
      "Mẹo nhớ: -ed chỉ thêm một âm tiết khi từ gốc đã kết thúc bằng t hoặc d."
    ],
    pairs: [
      { a: "walk", b: "walked", ipa_a: "/wɔːk/", ipa_b: "/wɔːkt/" },
      { a: "call", b: "called", ipa_a: "/kɔːl/", ipa_b: "/kɔːld/" },
      { a: "want", b: "wanted", ipa_a: "/wɑːnt/", ipa_b: "/ˈwɑːntɪd/" },
      { a: "work", b: "worked", ipa_a: "/wɜːrk/", ipa_b: "/wɜːrkt/" },
      { a: "need", b: "needed", ipa_a: "/niːd/", ipa_b: "/ˈniːdɪd/" },
      { a: "ask", b: "asked", ipa_a: "/æsk/", ipa_b: "/æskt/" }
    ],
    words: ["worked", "asked", "called", "arrived", "started", "decided", "needed", "finished"],
    sentences: [
      "We started the project and finished it yesterday.",
      "She asked me and I decided to agree.",
      "The client called and wanted a new price.",
      "They needed time, so we stopped the meeting."
    ],
    cmu: ["T", "D", "IH"]
  },
  {
    id: "s-endings",
    title: "-s / -es Endings",
    vn: "Đuôi -s: /s/ /z/ /ɪz/",
    ipa: "/s/ /z/ /ɪz/",
    why_vn: "Tiếng Việt không có số nhiều hay chia động từ nên người Việt hay bỏ đuôi -s, hoặc đọc mọi -s là /s/. Nói \"She work here\" hoặc \"two report\" nghe thiếu chuyên nghiệp, và \"price\" với \"prices\" khó phân biệt qua điện thoại.",
    how_vn: [
      "Sau âm vô thanh (p, t, k, f): đọc /s/. Ví dụ: books, reports, meets. Chỉ có hơi, cổ họng không rung.",
      "Sau âm hữu thanh và nguyên âm (b, d, g, m, n, l, r, v, nguyên âm): đọc /z/. Ví dụ: needs, plans, clients, days. Cổ họng rung.",
      "Sau âm rít (s, z, sh, ch, j, x): thêm âm tiết /ɪz/. Ví dụ: prices, boxes, offices, changes.",
      "Luôn phát âm rõ đuôi, đặc biệt khi chuyển từ số ít sang số nhiều hoặc chia ngôi thứ ba số ít."
    ],
    pairs: [
      { a: "report", b: "reports", ipa_a: "/rɪˈpɔːrt/", ipa_b: "/rɪˈpɔːrts/" },
      { a: "plan", b: "plans", ipa_a: "/plæn/", ipa_b: "/plænz/" },
      { a: "price", b: "prices", ipa_a: "/praɪs/", ipa_b: "/ˈpraɪsɪz/" },
      { a: "office", b: "offices", ipa_a: "/ˈɔːfɪs/", ipa_b: "/ˈɔːfɪsɪz/" },
      { a: "client", b: "clients", ipa_a: "/ˈklaɪənt/", ipa_b: "/ˈklaɪənts/" },
      { a: "change", b: "changes", ipa_a: "/tʃeɪndʒ/", ipa_b: "/ˈtʃeɪndʒɪz/" }
    ],
    words: ["reports", "clients", "prices", "offices", "changes", "needs", "works", "manages"],
    sentences: [
      "She manages three offices and many clients.",
      "The prices change and the company needs plans.",
      "He works late and sends reports every week.",
      "Our teams share ideas and solve problems."
    ],
    cmu: ["S", "Z", "IH"]
  },
  {
    id: "ae-e",
    title: "AE vs E",
    vn: "Âm /æ/ và /e/",
    ipa: "/æ/ /e/",
    why_vn: "Âm /æ/ không có trong tiếng Việt nên thường bị đọc thành \"e\" (/e/). Người nghe sẽ hiểu nhầm: \"bad\" thành \"bed\", \"man\" thành \"men\", \"pan\" thành \"pen\". Câu \"I had a bad day\" thành \"I had a bed day\" nghe rất kỳ.",
    how_vn: [
      "/æ/ (bad): mở miệng rộng như khi ngáp nhẹ, hàm dưới hạ thấp, lưỡi phẳng, âm hơi nghe như \"a\" pha \"e\", giọng hơi căng.",
      "/e/ (bed): miệng mở vừa, hàm hạ ít hơn, giống chữ \"e\" trong tiếng Việt \"ê\" ngắn.",
      "Mẹo: với /æ/ hãy nhoẻn miệng như cười kiểu gần với \"ea\" trong \"eh-a\". Bạn phải thấy hàm dưới hạ rõ trong gương.",
      "Luyện đối lập nhanh: \"bad - bed - bad - bed\", kiểm tra độ mở của hàm."
    ],
    pairs: [
      { a: "bad", b: "bed", ipa_a: "/bæd/", ipa_b: "/bed/" },
      { a: "man", b: "men", ipa_a: "/mæn/", ipa_b: "/men/" },
      { a: "pan", b: "pen", ipa_a: "/pæn/", ipa_b: "/pen/" },
      { a: "sad", b: "said", ipa_a: "/sæd/", ipa_b: "/sed/" },
      { a: "bat", b: "bet", ipa_a: "/bæt/", ipa_b: "/bet/" },
      { a: "land", b: "lend", ipa_a: "/lænd/", ipa_b: "/lend/" }
    ],
    words: ["manager", "management", "plan", "happy", "bad", "contract", "after", "salary"],
    sentences: [
      "The manager had a bad plan for the contract.",
      "Can you send the paper after the meeting?",
      "Matt said the bank can lend us cash.",
      "Our sales manager is happy with the big contract."
    ],
    cmu: ["AE", "EH"]
  },
  {
    id: "linking",
    title: "Linking Words",
    vn: "Nối âm",
    ipa: "",
    why_vn: "Người Việt đọc từng từ tách rời rất rõ, còn người bản xứ nối âm cuối từ này với âm đầu từ sau. Vì vậy ta nghe họ nói \"an apple\" như \"a napple\", \"pick it up\" như \"pi-ki-tup\" và không hiểu. Khi mình cũng nối âm, người nghe thấy tự nhiên và mình nghe hiểu nhanh hơn.",
    how_vn: [
      "Phụ âm cuối + nguyên âm đầu: nối liền thành một âm tiết. \"turn off\" nói như \"tur-noff\", \"check in\" như \"che-kin\".",
      "Phụ âm cuối + phụ âm đầu giống nhau: chỉ phát một lần và kéo dài một chút. \"big girl\", \"next time\".",
      "Giữ nhịp liền mạch, đừng ngắt giữa các từ trong một cụm. Hãy nghĩ cụm từ như một từ dài.",
      "Luyện bằng cách đọc chậm rồi tăng tốc dần, thu âm và so với bản mẫu."
    ],
    pairs: [
      { a: "an apple", b: "a napple", ipa_a: "/ən ˈæpəl/", ipa_b: "/ə ˈnæpəl/" },
      { a: "turn off", b: "tur noff", ipa_a: "/tɜːrn ɔːf/", ipa_b: "/ˈtɜːr nɔːf/" },
      { a: "pick it up", b: "pi kit up", ipa_a: "/pɪk ɪt ʌp/", ipa_b: "/ˈpɪ kɪt ʌp/" },
      { a: "check in", b: "che kin", ipa_a: "/tʃek ɪn/", ipa_b: "/ˈtʃe kɪn/" },
      { a: "look at it", b: "loo kat it", ipa_a: "/lʊk æt ɪt/", ipa_b: "/ˈlʊ kæt ɪt/" },
      { a: "not at all", b: "no tat all", ipa_a: "/nɑːt æt ɔːl/", ipa_b: "/ˈnɑː tæt ɔːl/" }
    ],
    words: ["turn it on", "come on in", "take it easy", "pick it up", "check it out", "an hour", "next time", "look at it"],
    sentences: [
      "Please turn it off and pick it up.",
      "Can I check it out at eight?",
      "Come on in and take a seat.",
      "We will look at it after an hour."
    ],
    cmu: []
  },
  {
    id: "intonation",
    title: "Statement Intonation",
    vn: "Ngữ điệu câu",
    ipa: "",
    why_vn: "Tiếng Việt dùng thanh điệu trong từng chữ nên người Việt hay nói tiếng Anh với giọng phẳng hoặc lên xuống sai chỗ. Giọng phẳng nghe như không có cảm xúc hoặc thiếu tự tin, còn lên giọng cuối câu khẳng định làm người nghe tưởng anh đang hỏi hoặc không chắc chắn.",
    how_vn: [
      "Câu khẳng định: giọng lên ở từ quan trọng nhất, rồi xuống thấp ở cuối câu. Xuống giọng tạo cảm giác chắc chắn, có quyền lực.",
      "Nhấn mạnh từ nội dung (danh từ, động từ chính, tính từ, số), nói nhẹ và nhanh các từ chức năng (the, a, to, of).",
      "Câu liệt kê: lên giọng ở mỗi mục, xuống giọng ở mục cuối. Ví dụ: \"We sell shirts, shoes, and bags.\"",
      "Luyện bằng cách vẽ một đường cong lên xuống bằng tay khi nói, hoặc gật đầu theo từ nhấn."
    ],
    pairs: [
      { a: "You're the manager?", b: "You're the manager.", ipa_a: "/jʊr ðə ˈmænɪdʒər/ ↗", ipa_b: "/jʊr ðə ˈmænɪdʒər/ ↘" },
      { a: "We can start now?", b: "We can start now.", ipa_a: "/wi kæn stɑːrt naʊ/ ↗", ipa_b: "/wi kæn stɑːrt naʊ/ ↘" },
      { a: "The price is fixed?", b: "The price is fixed.", ipa_a: "/ðə praɪs ɪz fɪkst/ ↗", ipa_b: "/ðə praɪs ɪz fɪkst/ ↘" },
      { a: "He agreed?", b: "He agreed.", ipa_a: "/hi əˈɡriːd/ ↗", ipa_b: "/hi əˈɡriːd/ ↘" },
      { a: "That's the deadline?", b: "That's the deadline.", ipa_a: "/ðæts ðə ˈdedlaɪn/ ↗", ipa_b: "/ðæts ðə ˈdedlaɪn/ ↘" },
      { a: "It's ready?", b: "It's ready.", ipa_a: "/ɪts ˈredi/ ↗", ipa_b: "/ɪts ˈredi/ ↘" }
    ],
    words: ["Good morning.", "Thank you very much.", "I agree.", "That's correct.", "Let's begin.", "I understand.", "No problem.", "See you tomorrow."],
    sentences: [
      "We sell shirts, shoes, and bags.",
      "The meeting starts at nine tomorrow.",
      "I am very happy to be here.",
      "We have three offices in Vietnam."
    ],
    cmu: []
  },
  {
    id: "intonation-questions",
    title: "Question Intonation",
    vn: "Ngữ điệu câu hỏi",
    ipa: "",
    why_vn: "Người Việt hay dùng cùng một giọng cho mọi loại câu hỏi vì tiếng Việt đã có từ hỏi như \"không\", \"à\", \"nhỉ\". Tiếng Anh thì giọng điệu là tín hiệu chính: câu hỏi Yes/No lên giọng, câu hỏi Wh- thường xuống giọng. Dùng sai khiến câu hỏi nghe như một mệnh lệnh hoặc lời khẳng định.",
    how_vn: [
      "Câu hỏi Yes/No (Do you...? Can you...?): giọng lên ở cuối câu, bắt đầu từ từ nhấn cuối cùng.",
      "Câu hỏi Wh- (What, Where, When, Why, How): giọng xuống ở cuối câu, như đang yêu cầu thông tin.",
      "Câu hỏi lựa chọn (A or B?): lên giọng ở A, xuống giọng ở B. Ví dụ: \"Tea ↗ or coffee ↘?\"",
      "Thực hành bằng cách nói cùng một câu với hai giọng, nghe và so sánh xem ý nghĩa khác nhau thế nào."
    ],
    pairs: [
      { a: "Can you help me?", b: "Where can I help you?", ipa_a: "/kæn ju help mi/ ↗", ipa_b: "/wer kæn aɪ help ju/ ↘" },
      { a: "Do you agree?", b: "Why do you agree?", ipa_a: "/du ju əˈɡriː/ ↗", ipa_b: "/waɪ du ju əˈɡriː/ ↘" },
      { a: "Is it ready?", b: "When is it ready?", ipa_a: "/ɪz ɪt ˈredi/ ↗", ipa_b: "/wen ɪz ɪt ˈredi/ ↘" },
      { a: "Are you free?", b: "What are you doing?", ipa_a: "/ɑːr ju friː/ ↗", ipa_b: "/wʌt ɑːr ju ˈduːɪŋ/ ↘" },
      { a: "Tea or coffee?", b: "Tea or coffee.", ipa_a: "/tiː ɔːr ˈkɔːfi/ ↗↘", ipa_b: "/tiː ɔːr ˈkɔːfi/ ↘" },
      { a: "Will you come?", b: "How will you come?", ipa_a: "/wɪl ju kʌm/ ↗", ipa_b: "/haʊ wɪl ju kʌm/ ↘" }
    ],
    words: ["Can you help?", "Is it ready?", "What time?", "Where is it?", "Do you agree?", "How much?", "Who is he?", "Why not?"],
    sentences: [
      "Can you send me the contract today?",
      "What time does the meeting start?",
      "Do you prefer email or phone?",
      "How much is the total price?"
    ],
    cmu: []
  }
];
