export interface RoleplayTurn {
  partnerRole: string;
  partner: string;
  ipa: string;
  vi: string;
  targetEn: string;
  targetVi: string;
  altSuggestions: string[];
}

export interface RoleplayScenario {
  id: string;
  level: 'A1' | 'A2' | 'B1' | 'B2';
  title: string;
  category: string;
  yourRole: string;
  mission: string;
  turns: RoleplayTurn[];
}

export const ROLEPLAY_SCENARIOS: RoleplayScenario[] = [
  {
    id: 'rp-a1-cafe',
    level: 'A1',
    title: 'Gọi đồ uống tại quán cà phê',
    category: 'Đời sống',
    yourRole: 'Khách hàng',
    mission: 'Đặt một ly cà phê sữa đá ít đường và hỏi tổng số tiền.',
    turns: [
      {
        partnerRole: 'Thu ngân',
        partner: 'Good morning! Welcome to Sky Coffee. What can I get for you today?',
        ipa: '/ɡʊd ˈmɔːr.nɪŋ ˈwel.kəm tuː skaɪ ˈkɒf.i wɒt kæn aɪ ɡet fɔːr juː təˈdeɪ/',
        vi: 'Chào buổi sáng! Chào mừng đến Sky Coffee. Hôm nay bạn muốn gọi món gì?',
        targetEn: 'I would like an iced milk coffee with less sugar please.',
        targetVi: 'Tôi muốn một ly cà phê sữa đá ít đường nhé.',
        altSuggestions: [
          'I would like an iced milk coffee with less sugar please.',
          'Can I have a small iced latte please?',
        ],
      },
      {
        partnerRole: 'Thu ngân',
        partner: 'Sure! Would you like anything to eat with your coffee?',
        ipa: '/ʃʊər wʊd juː laɪk ˈen.i.θɪŋ tuː iːt wɪð jɔːr ˈkɒf.i/',
        vi: 'Vâng! Bạn có muốn gọi thêm đồ ăn kèm cà phê không?',
        targetEn: 'No thank you, just the coffee. How much is it?',
        targetVi: 'Không cảm ơn, chỉ cà phê thôi. Tổng bao nhiêu tiền vậy?',
        altSuggestions: [
          'No thank you, just the coffee. How much is it?',
          'Yes, please add one butter croissant.',
        ],
      },
      {
        partnerRole: 'Thu ngân',
        partner: 'That will be four dollars. You can pay by card or cash.',
        ipa: '/ðæt wɪl biː fɔːr ˈdɒl.ərz juː kæn peɪ baɪ kɑːrd ɔːr kæʃ/',
        vi: 'Tổng của bạn là 4 đô la. Bạn có thể thanh toán bằng thẻ hoặc tiền mặt.',
        targetEn: 'I will pay by card. Thank you very much.',
        targetVi: 'Tôi sẽ thanh toán bằng thẻ. Cảm ơn bạn rất nhiều.',
        altSuggestions: [
          'I will pay by card. Thank you very much.',
          'Here is five dollars in cash.',
        ],
      },
    ],
  },
  {
    id: 'rp-a1-clinic',
    level: 'A1',
    title: 'Đặt lịch khám tại phòng khám',
    category: 'Sức khỏe',
    yourRole: 'Bệnh nhân',
    mission: 'Đặt lịch hẹn khám sáng mai và mô tả triệu chứng nhẹ.',
    turns: [
      {
        partnerRole: 'Lễ tân',
        partner: 'Hello, Green Clinic speaking. How may I help you today?',
        ipa: '/həˈloʊ ɡriːn ˈklɪn.ɪk ˈspiː.kɪŋ haʊ meɪ aɪ help juː təˈdeɪ/',
        vi: 'Xin chào, Phòng khám Green xin nghe. Tôi có thể giúp gì cho bạn?',
        targetEn: 'Hello, I would like to schedule an appointment with the doctor.',
        targetVi: 'Xin chào, tôi muốn đặt lịch hẹn khám với bác sĩ.',
        altSuggestions: [
          'Hello, I would like to schedule an appointment with the doctor.',
          'Hi, I need to see a doctor tomorrow morning.',
        ],
      },
      {
        partnerRole: 'Lễ tân',
        partner: 'Certainly. What symptoms are you experiencing right now?',
        ipa: '/ˈsɜːr.tən.li wɒt ˈsɪmp.təmz ɑːr juː ɪkˈspɪə.ri.ən.sɪŋ raɪt naʊ/',
        vi: 'Vâng ạ. Hiện tại bạn đang gặp những triệu chứng gì?',
        targetEn: 'I feel a bit tired and have a mild headache.',
        targetVi: 'Tôi cảm thấy hơi mệt và hơi đau đầu.',
        altSuggestions: [
          'I feel a bit tired and have a mild headache.',
          'I have had a sore throat since yesterday.',
        ],
      },
      {
        partnerRole: 'Lễ tân',
        partner: 'Dr. Minh is available at ten tomorrow morning. Does that work for you?',
        ipa: '/ˈdɒk.tər mɪn ɪz əˈveɪ.lə.bəl æt ten təˈmɒr.oʊ ˈmɔːr.nɪŋ/',
        vi: 'Bác sĩ Minh trống lịch lúc 10 giờ sáng mai. Giờ đó phù hợp với bạn chứ?',
        targetEn: 'Yes, ten tomorrow morning works great for me. Thank you.',
        targetVi: 'Vâng, 10 giờ sáng mai rất phù hợp với tôi. Cảm ơn bạn.',
        altSuggestions: [
          'Yes, ten tomorrow morning works great for me. Thank you.',
          'That time is perfect, see you tomorrow.',
        ],
      },
    ],
  },
  {
    id: 'rp-a2-weekly',
    level: 'A2',
    title: 'Họp nhóm báo cáo tiến độ tuần',
    category: 'Công sở TOEIC',
    yourRole: 'Thành viên nhóm',
    mission: 'Báo cáo tiến độ hoàn thành báo cáo tuần và hỏi góp ý từ trưởng nhóm.',
    turns: [
      {
        partnerRole: 'Trưởng nhóm',
        partner: 'Good morning! Have you finished the weekly sales report yet?',
        ipa: '/ɡʊd ˈmɔːr.nɪŋ hæv juː ˈfɪn.ɪʃt ðə ˈwiːk.li seɪlz rɪˈpɔːrt jet/',
        vi: 'Chào buổi sáng! Bạn đã hoàn thành báo cáo doanh số tuần chưa?',
        targetEn: 'Yes, I have already finished the weekly report and sent it to you.',
        targetVi: 'Rồi ạ, tôi đã hoàn thành báo cáo tuần và gửi cho anh rồi.',
        altSuggestions: [
          'Yes, I have already finished the weekly report and sent it to you.',
          'Almost done, I will submit it before three PM.',
        ],
      },
      {
        partnerRole: 'Trưởng nhóm',
        partner: 'Great job! Were there any challenges with the customer survey data?',
        ipa: '/ɡreɪt dʒɒb wɜːr ðeər ˈen.i ˈtʃæl.ɪn.dʒɪz wɪð ðə ˈkʌs.tə.mər ˈsɜːr.veɪ ˈdeɪ.tə/',
        vi: 'Làm tốt lắm! Có gặp khó khăn nào với dữ liệu khảo sát khách hàng không?',
        targetEn: 'Everything went smoothly, though we need a few more responses.',
        targetVi: 'Mọi thứ diễn ra suôn sẻ, chỉ là chúng ta cần thêm vài phản hồi nữa.',
        altSuggestions: [
          'Everything went smoothly, though we need a few more responses.',
          'No major issues, all numbers have been double checked.',
        ],
      },
      {
        partnerRole: 'Trưởng nhóm',
        partner: 'Understood. Let us review the slides together after lunch.',
        ipa: '/ˌʌn.dərˈstʊd let ʌs rɪˈvjuː ðə slaɪdz təˈɡeð.ər ˈɑːf.tər lʌntʃ/',
        vi: 'Tôi hiểu rồi. Hãy cùng xem lại slide sau bữa trưa nhé.',
        targetEn: 'Sounds good, I will prepare the updated slides for our meeting.',
        targetVi: 'Nghe hay đấy, tôi sẽ chuẩn bị slide cập nhật cho buổi họp.',
        altSuggestions: [
          'Sounds good, I will prepare the updated slides for our meeting.',
          'Sure, I will book the conference room at two PM.',
        ],
      },
    ],
  },
  {
    id: 'rp-a2-meeting',
    level: 'A2',
    title: 'Đặt lịch họp với đối tác khách hàng',
    category: 'Công sở TOEIC',
    yourRole: 'Nhân viên dự án',
    mission: 'Hẹn lịch trao đổi chiều thứ Năm và hứa gửi kèm bảng báo giá.',
    turns: [
      {
        partnerRole: 'Khách hàng',
        partner: 'Hi there! Thanks for calling. When would you like to discuss the proposal?',
        ipa: '/haɪ ðeər θæŋks fɔːr ˈkɔːl.ɪŋ wen wʊd juː laɪk tuː dɪˈskʌs ðə prəˈpoʊ.zəl/',
        vi: 'Chào bạn! Cảm ơn đã gọi. Bạn muốn trao đổi về đề xuất vào lúc nào?',
        targetEn: 'Are you available on Thursday afternoon around two PM?',
        targetVi: 'Chị có rảnh vào chiều thứ Năm khoảng 2 giờ không ạ?',
        altSuggestions: [
          'Are you available on Thursday afternoon around two PM?',
          'Could we meet online this Thursday at two?',
        ],
      },
      {
        partnerRole: 'Khách hàng',
        partner: 'Thursday at two works well. Could you send the updated quotation beforehand?',
        ipa: '/ˈθɜːrz.deɪ æt tuː wɜːrks wel kʊd juː send ðə ʌpˈdeɪ.tɪd kwoʊˈteɪ.ʃən/',
        vi: 'Thứ Năm lúc 2 giờ ổn đấy. Bạn gửi trước bảng báo giá cập nhật được không?',
        targetEn: 'Of course, I will email the quotation and meeting invite today.',
        targetVi: 'Tất nhiên rồi, tôi sẽ gửi email báo giá và thư mời họp hôm nay.',
        altSuggestions: [
          'Of course, I will email the quotation and meeting invite today.',
          'Certainly, I will attach all documents by the end of the day.',
        ],
      },
    ],
  },
  {
    id: 'rp-b1-contract',
    level: 'B1',
    title: 'Đàm phán gia hạn hợp đồng dịch vụ',
    category: 'Đàm phán',
    yourRole: 'Quản lý khách hàng',
    mission: 'Đề xuất chiết khấu 10% cho gói 2 năm và xác nhận quyền lợi bảo trì.',
    turns: [
      {
        partnerRole: 'Đối tác',
        partner: 'Our service agreement expires next month. What renewal options do you offer?',
        ipa: '/aʊər ˈsɜːr.vɪs əˈɡriː.mənt ɪkˈspaɪərz nekst mʌnθ/',
        vi: 'Hợp đồng dịch vụ của chúng tôi hết hạn tháng sau. Bên bạn có gói gia hạn nào?',
        targetEn: 'If your company signs a two year plan, we can offer a ten percent discount.',
        targetVi: 'Nếu quý công ty ký gói 2 năm, chúng tôi có thể chiết khấu 10 phần trăm.',
        altSuggestions: [
          'If your company signs a two year plan, we can offer a ten percent discount.',
          'We offer both annual and two year renewal plans with special pricing.',
        ],
      },
      {
        partnerRole: 'Đối tác',
        partner: 'That sounds attractive. Does that package include quarterly technical maintenance?',
        ipa: '/ðæt saʊndz əˈtræk.tɪv dʌz ðæt ˈpæk.ɪdʒ ɪnˈkluːd ˈkwɔːr.tər.li ˈmeɪn.tə.nəns/',
        vi: 'Nghe hấp dẫn đấy. Gói đó có bao gồm bảo trì kỹ thuật hàng quý không?',
        targetEn: 'Yes, all quarterly maintenance and priority support are fully covered in the contract.',
        targetVi: 'Có ạ, toàn bộ bảo trì hàng quý và hỗ trợ ưu tiên đều nằm trong hợp đồng.',
        altSuggestions: [
          'Yes, all quarterly maintenance and priority support are fully covered in the contract.',
          'Absolutely, our technical team provides scheduled checks every quarter.',
        ],
      },
    ],
  },
  {
    id: 'rp-b1-progress',
    level: 'B1',
    title: 'Trình bày tiến độ dự án Quý 3',
    category: 'Quản trị dự án',
    yourRole: 'Trưởng nhóm kỹ thuật',
    mission: 'Báo cáo đã đạt 80% mục tiêu và đề xuất buổi họp tổng kết thứ Sáu.',
    turns: [
      {
        partnerRole: 'Giám đốc',
        partner: 'Could you give me a quick update on our phase one engineering milestones?',
        ipa: '/kʊd juː ɡɪv miː ə kwɪk ʌpˈdeɪt ɒn aʊər feɪz wʌn ˈmaɪl.stoʊnz/',
        vi: 'Bạn có thể cập nhật nhanh tiến độ các cột mốc kỹ thuật giai đoạn 1 không?',
        targetEn: 'As of today, our team has completed over eighty percent of the phase one goals.',
        targetVi: 'Tính đến hôm nay, nhóm đã hoàn thành hơn 80% mục tiêu giai đoạn một.',
        altSuggestions: [
          'As of today, our team has completed over eighty percent of the phase one goals.',
          'We are right on track and have finished most core deliverables.',
        ],
      },
      {
        partnerRole: 'Giám đốc',
        partner: 'Impressive. When should we align on the final review before handover?',
        ipa: '/ɪmˈpres.ɪv wen ʃʊd wiː əˈlaɪn ɒn ðə ˈfaɪ.nəl rɪˈvjuː/',
        vi: 'Ấn tượng đấy. Khi nào chúng ta nên thống nhất buổi rà soát cuối trước khi bàn giao?',
        targetEn: 'I recommend holding a brief wrap up meeting on Friday morning.',
        targetVi: 'Tôi đề xuất tổ chức một buổi họp tổng kết ngắn vào sáng thứ Sáu.',
        altSuggestions: [
          'I recommend holding a brief wrap up meeting on Friday morning.',
          'Let us schedule a thirty minute review session this Friday.',
        ],
      },
    ],
  },
  {
    id: 'rp-b2-escalation',
    level: 'B2',
    title: 'Xử lý khiếu nại giao hàng chậm',
    category: 'Chăm sóc khách hàng',
    yourRole: 'Điều phối viên cấp cao',
    mission: 'Xin lỗi chuyên nghiệp, thông báo xe hỏa tốc và miễn phí vận chuyển.',
    turns: [
      {
        partnerRole: 'Khách hàng VIP',
        partner: 'Our component shipment was supposed to arrive this morning, yet nothing has been delivered.',
        ipa: '/aʊər kəmˈpoʊ.nənt ˈʃɪp.mənt wɒz səˈpoʊzd tuː əˈraɪv ðɪs ˈmɔːr.nɪŋ/',
        vi: 'Lô hàng linh kiện lẽ ra phải tới sáng nay nhưng vẫn chưa thấy giao.',
        targetEn: 'We sincerely apologize for this unexpected delay caused by severe weather conditions.',
        targetVi: 'Chúng tôi chân thành xin lỗi về sự chậm trễ ngoài ý muốn do thời tiết xấu.',
        altSuggestions: [
          'We sincerely apologize for this unexpected delay caused by severe weather conditions.',
          'I completely understand your concern and apologize for the inconvenience.',
        ],
      },
      {
        partnerRole: 'Khách hàng VIP',
        partner: 'We have a production deadline tonight. How are you going to resolve this?',
        ipa: '/wiː hæv ə prəˈdʌk.ʃən ˈded.laɪn təˈnaɪt haʊ ɑːr juː ˈɡoʊ.ɪŋ tuː rɪˈzɒlv ðɪs/',
        vi: 'Tối nay chúng tôi có hạn chót sản xuất. Bên bạn xử lý việc này ra sao?',
        targetEn: 'We have arranged an express vehicle to arrive before five PM and waived all shipping fees.',
        targetVi: 'Chúng tôi đã điều xe hỏa tốc tới trước 5 giờ chiều và miễn toàn bộ phí vận chuyển.',
        altSuggestions: [
          'We have arranged an express vehicle to arrive before five PM and waived all shipping fees.',
          'Our courier is already on the way and we will cover the delivery charge.',
        ],
      },
    ],
  },
  {
    id: 'rp-b2-interview',
    level: 'B2',
    title: 'Phỏng vấn vị trí Chuyên viên phân tích',
    category: 'Tuyển dụng & Sự nghiệp',
    yourRole: 'Ứng viên',
    mission: 'Trình bày điểm mạnh về phân tích dữ liệu và khả năng phối hợp liên phòng ban.',
    turns: [
      {
        partnerRole: 'Nhà tuyển dụng',
        partner: 'Thanks for joining us. What makes you a strong fit for this analyst role?',
        ipa: '/θæŋks fɔːr ˈdʒɔɪ.nɪŋ ʌs wɒt meɪks juː ə strɒŋ fɪt fɔːr ðɪs ˈæn.ə.lɪst roʊl/',
        vi: 'Cảm ơn bạn đã tham gia. Điều gì giúp bạn phù hợp với vị trí chuyên viên phân tích này?',
        targetEn: 'I combine strong data automation skills with clear communication across business teams.',
        targetVi: 'Tôi kết hợp kỹ năng tự động hóa dữ liệu vững với khả năng giao tiếp rõ ràng giữa các phòng ban.',
        altSuggestions: [
          'I combine strong data automation skills with clear communication across business teams.',
          'I have three years of experience turning complex datasets into actionable reports.',
        ],
      },
      {
        partnerRole: 'Nhà tuyển dụng',
        partner: 'How do you prioritize tasks when multiple stakeholders have urgent requests?',
        ipa: '/haʊ duː juː praɪˈɒr.ə.taɪz tɑːsks wen ˈmʌl.tɪ.pəl ˈsteɪk.hoʊl.dərz hæv ˈɜːr.dʒənt rɪˈkwests/',
        vi: 'Bạn sắp xếp ưu tiên công việc thế nào khi nhiều bên cùng có yêu cầu khẩn?',
        targetEn: 'I evaluate business impact first and align transparently on realistic deadlines.',
        targetVi: 'Tôi đánh giá mức độ tác động kinh doanh trước và thống nhất minh bạch về hạn chót khả thi.',
        altSuggestions: [
          'I evaluate business impact first and align transparently on realistic deadlines.',
          'I break requests down by urgency and keep every stakeholder updated proactively.',
        ],
      },
    ],
  },
];
