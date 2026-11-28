window.UNITS = window.UNITS || [];
window.UNITS.push({
  id: "u10",
  level: 2,
  title: "Business Trip",
  vn: "Đi công tác",
  goal_vn: "Làm thủ tục sân bay, nhận phòng khách sạn, đi taxi và gặp đối tác ở nước ngoài.",
  sound: "ae-e",
  story: {
    scene: "Noi Bai Airport, then a hotel in Tokyo. Tuesday, 1:30 PM.",
    intro_vn: "Ken Tanaka mời anh sang Tokyo để thăm văn phòng của ông. Anh bay từ Hà Nội, đến khách sạn lúc giữa trưa. Nhưng phòng chưa sẵn sàng, và Ken thì đang đợi ở sảnh!",
    lines: [
      { who: "Agent", en: "Good morning. Passport, please. Where are you flying today?", vn: "Chào buổi sáng. Cho tôi xem hộ chiếu. Hôm nay anh bay đi đâu?" },
      { who: "You", en: "Here you are. I'm flying to Tokyo. I'd like a window seat, please.", vn: "Của chị đây. Tôi bay đi Tokyo. Cho tôi ghế cạnh cửa sổ nhé." },
      { who: "Agent", en: "No problem. Here is your boarding pass. Your gate is B12.", vn: "Không vấn đề. Đây là thẻ lên máy bay của anh. Cổng của anh là B12." },
      { who: "You", en: "Hello. I'd like to check in, please. I have a reservation under Sunrise Group.", vn: "Xin chào. Tôi muốn nhận phòng. Tôi có đặt phòng dưới tên Sunrise Group." },
      { who: "Receptionist", en: "Welcome, {name}. I'm very sorry, but your room isn't ready yet. Check-in time is three o'clock.", vn: "Chào mừng anh {name}. Tôi rất xin lỗi, nhưng phòng của anh chưa sẵn sàng. Giờ nhận phòng là ba giờ." },
      { who: "You", en: "Oh, I see. I have a meeting at two. Can you keep my luggage?", vn: "À, tôi hiểu. Tôi có cuộc họp lúc hai giờ. Chị giữ giúp hành lý của tôi được không?" },
      { who: "Receptionist", en: "Of course. We'll keep your bags here. Please have a coffee in the lobby.", vn: "Tất nhiên rồi. Chúng tôi sẽ giữ hành lý ở đây. Mời anh uống cà phê ở sảnh." },
      { who: "Ken", en: "Welcome to Tokyo, {name}. I hope your trip was comfortable.", vn: "Chào mừng anh đến Tokyo, {name}. Tôi hy vọng chuyến đi của anh thoải mái." },
      { who: "You", en: "Thank you, Ken. The flight was fine, but my room is not ready. I'm sorry.", vn: "Cảm ơn ông, Ken. Chuyến bay ổn, nhưng phòng của tôi chưa sẵn sàng. Tôi xin lỗi." },
      { who: "Ken", en: "Please don't worry. Let's have tea first. We have plenty of time.", vn: "Xin anh đừng lo. Mình uống trà trước đã. Chúng ta còn nhiều thời gian." }
    ],
    quiz: [
      { q: "What seat does the learner ask for?", vn: "Người học xin ghế nào?", options: ["An aisle seat", "A window seat", "A seat near the door"], answer: 1 },
      { q: "What is the problem at the hotel?", vn: "Vấn đề ở khách sạn là gì?", options: ["The room is not ready", "The reservation is lost", "The hotel is full"], answer: 0 },
      { q: "What does Ken suggest?", vn: "Ken gợi ý điều gì?", options: ["Go to the meeting now", "Have tea first", "Take a taxi"], answer: 1 }
    ]
  },
  vocab: [
    { w: "passport", ipa: "/ˈpæspɔːrt/", pos: "n", vn: "hộ chiếu", ex: "Please show your passport at check-in.", exvn: "Vui lòng xuất trình hộ chiếu khi làm thủ tục." },
    { w: "luggage", ipa: "/ˈlʌɡɪdʒ/", pos: "n", vn: "hành lý", ex: "Can you keep my luggage until three?", exvn: "Chị giữ hành lý của tôi đến ba giờ được không?" },
    { w: "boarding pass", ipa: "/ˈbɔːrdɪŋ pæs/", pos: "n", vn: "thẻ lên máy bay", ex: "I have my boarding pass on my phone.", exvn: "Tôi có thẻ lên máy bay trên điện thoại." },
    { w: "gate", ipa: "/ɡeɪt/", pos: "n", vn: "cổng (ở sân bay)", ex: "Our gate is B12.", exvn: "Cổng của chúng ta là B12." },
    { w: "reservation", ipa: "/ˌrezərˈveɪʃn/", pos: "n", vn: "việc đặt phòng, đặt chỗ", ex: "I have a reservation for two nights.", exvn: "Tôi có đặt phòng hai đêm." },
    { w: "check in", ipa: "/tʃek ɪn/", pos: "phr", vn: "làm thủ tục, nhận phòng", ex: "I'd like to check in, please.", exvn: "Tôi muốn nhận phòng." },
    { w: "available", ipa: "/əˈveɪləbl/", pos: "adj", vn: "còn trống, có sẵn", ex: "Is a room available now?", exvn: "Bây giờ còn phòng trống không?" },
    { w: "taxi", ipa: "/ˈtæksi/", pos: "n", vn: "xe taxi", ex: "Could you call a taxi for me?", exvn: "Chị gọi giúp tôi một chiếc taxi được không?" },
    { w: "address", ipa: "/ˈædres/", pos: "n", vn: "địa chỉ", ex: "Here is the address of his office.", exvn: "Đây là địa chỉ văn phòng của ông ấy." },
    { w: "lobby", ipa: "/ˈlɑːbi/", pos: "n", vn: "sảnh (khách sạn, tòa nhà)", ex: "Ken is waiting in the lobby.", exvn: "Ken đang đợi ở sảnh." }
  ],
  phrases: [
    { en: "I'd like to check in, please.", vn: "Tôi muốn làm thủ tục nhận phòng.", note: "I'd like to... lịch sự hơn I want to. Dùng cả ở sân bay và khách sạn." },
    { en: "I have a reservation under Sunrise Group.", vn: "Tôi có đặt phòng dưới tên Sunrise Group.", note: "Under + tên = đặt chỗ dưới tên ai. Rất hay gặp." },
    { en: "Is my room ready yet?", vn: "Phòng của tôi đã sẵn sàng chưa?", note: "Yet = chưa/đã chưa, dùng trong câu hỏi và câu phủ định." },
    { en: "Could you keep my luggage?", vn: "Chị giữ giúp hành lý của tôi được không?", note: "Could you + động từ = nhờ lịch sự. Có thể thêm until three." },
    { en: "Please take me to this address.", vn: "Làm ơn chở tôi đến địa chỉ này.", note: "Đưa tài xế xem địa chỉ viết sẵn cho chắc. Nói rõ Please take me to." },
    { en: "Sorry to keep you waiting.", vn: "Xin lỗi đã để anh phải đợi.", note: "Nói khi đến muộn hoặc để khách đợi. Đáp lại: No problem." }
  ],
  respond: [
    { vn: "Nói với nhân viên sân bay: Tôi muốn ghế cạnh cửa sổ.", accept: [["i'd like", "i would like", "can i have", "could i have", "i want"], ["window"], ["seat"]], model: "I'd like a window seat, please." },
    { vn: "Nói với lễ tân: Tôi có đặt phòng dưới tên Sunrise Group.", accept: [["i have", "i've got", "there is"], ["reservation", "booking", "booked"], ["sunrise"]], model: "I have a reservation under Sunrise Group." },
    { vn: "Hỏi lễ tân: Phòng của tôi sẵn sàng chưa?", accept: [["is my room", "is the room", "is it", "my room"], ["ready", "available"]], model: "Is my room ready yet?" },
    { vn: "Nói với tài xế taxi: Làm ơn chở tôi đến địa chỉ này.", accept: [["please", "could you", "can you"], ["take me", "drive me", "go to"], ["address", "this place", "here"]], model: "Please take me to this address." }
  ],
  roleplay: {
    title: "Hotel check-in problem",
    partner: "Receptionist",
    goal_vn: "Anh vừa đến khách sạn ở Tokyo. Nhận phòng, xử lý việc phòng chưa sẵn sàng, gửi hành lý và nhờ gọi taxi.",
    turns: [
      { partner: "Good afternoon. How can I help you?", partner_vn: "Chào buổi chiều. Tôi có thể giúp gì cho anh?", hint_vn: "Nói anh muốn nhận phòng và có đặt phòng dưới tên Sunrise Group.", accept: [["check in", "checking in", "reservation", "booking", "booked"], ["sunrise", "group", "under"]], model: "Hello. I'd like to check in. I have a reservation under Sunrise Group." },
      { partner: "Thank you, {name}. I'm sorry, but your room isn't ready yet. It will be ready at three.", partner_vn: "Cảm ơn anh {name}. Tôi xin lỗi, phòng của anh chưa sẵn sàng. Ba giờ sẽ xong.", hint_vn: "Nói anh hiểu, và hỏi có thể gửi hành lý được không.", accept: [["i see", "i understand", "okay", "ok", "no problem", "oh"], ["keep", "leave", "store", "hold", "luggage", "bag", "bags"]], model: "I see. Can you keep my luggage, please?" },
      { partner: "Of course. We'll keep your bags here. Is there anything else?", partner_vn: "Tất nhiên. Chúng tôi sẽ giữ hành lý ở đây. Anh cần gì nữa không?", hint_vn: "Cảm ơn và nhờ chị ấy gọi taxi lúc hai giờ.", accept: [["thank", "thanks"], ["taxi", "cab"], ["call", "get", "order", "book", "two", "2"]], model: "Thank you. Could you call a taxi for two o'clock?" },
      { partner: "No problem. Where are you going?", partner_vn: "Không vấn đề. Anh đi đâu ạ?", hint_vn: "Nói anh đi đến văn phòng của ông Tanaka, và đưa địa chỉ.", accept: [["tanaka", "office", "meeting", "company"], ["address", "here", "this", "going", "going to", "to"]], model: "I'm going to Mr. Tanaka's office. Here is the address." },
      { partner: "Thank you. The taxi will be here at two. Enjoy your stay!", partner_vn: "Cảm ơn anh. Taxi sẽ đến lúc hai giờ. Chúc anh ở vui vẻ!", hint_vn: "Cảm ơn chị ấy và nói anh sẽ quay lại lúc ba giờ để nhận phòng.", accept: [["thank", "thanks"], ["back", "return", "three", "3", "check in", "later"]], model: "Thank you very much. I'll be back at three to check in." }
    ]
  },
  writing: {
    task_vn: "Viết 2 câu email cho Ken: báo anh đã đến Tokyo và hẹn gặp ở sảnh khách sạn lúc 2 giờ.",
    model: "Dear Ken, I arrived in Tokyo today. I'll see you in the hotel lobby at two o'clock.",
    keywords: ["dear", "arrived", "tokyo", "lobby", "hotel", "two", "see you"]
  }
});
