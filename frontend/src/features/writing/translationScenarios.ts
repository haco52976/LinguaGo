export interface VocabHint {
  en: string;
  vi: string;
}

export interface TranslationSentence {
  speakerVi?: string;
  speakerEn?: string;
  vi: string;
  refEn?: string;
  structure: string;
  vocab: VocabHint[];
}

export interface TranslationScenario {
  id: string;
  title: string;
  subtitle: string;
  mode: 'dialogue' | 'passage';
  level: 'A1' | 'A2' | 'B1' | 'B2';
  difficulty: string;
  category: string;
  isCustom?: boolean;
  sentences: TranslationSentence[];
}

export const TRANSLATION_SCENARIOS: TranslationScenario[] = [
  // ======================== 4 HỘI THOẠI SONG NGỮ (DIALOGUES) ========================
  {
    id: 'dlg-a1-doctor',
    title: 'Khám bác sĩ và sức khỏe',
    subtitle: 'Đặt lịch khám, mô tả triệu chứng và trao đổi với bác sĩ tại phòng khám.',
    mode: 'dialogue',
    level: 'A1',
    difficulty: '2/5',
    category: 'Đời sống & Y tế',
    sentences: [
      {
        speakerVi: 'Bệnh nhân',
        speakerEn: 'Patient',
        vi: 'Chào bác sĩ, tôi muốn đặt lịch hẹn khám.',
        refEn: 'Hello doctor, I would like to schedule an appointment.',
        structure: 'Greeting + I would like to + V0 (schedule/book an appointment)',
        vocab: [
          { en: 'schedule an appointment', vi: 'đặt lịch hẹn khám' },
          { en: 'would like to', vi: 'muốn (lịch sự)' },
          { en: 'doctor', vi: 'bác sĩ (số ít)' },
        ],
      },
      {
        speakerVi: 'Lễ tân',
        speakerEn: 'Receptionist',
        vi: 'Chào bạn, bạn có triệu chứng gì ạ?',
        refEn: 'Hello, what symptoms are you experiencing?',
        structure: 'What + N (symptoms) + be + S + V-ing?',
        vocab: [
          { en: 'symptoms', vi: 'triệu chứng' },
          { en: 'experience', vi: 'gặp phải, trải qua' },
        ],
      },
      {
        speakerVi: 'Bệnh nhân',
        speakerEn: 'Patient',
        vi: 'Tôi cảm thấy hơi mệt và đau đầu mấy hôm nay.',
        refEn: 'I have been feeling a bit tired and having a headache for a few days.',
        structure: 'S + feel / have been feeling + adj + and + V-ing + for + time',
        vocab: [
          { en: 'a bit tired', vi: 'hơi mệt' },
          { en: 'headache', vi: 'đau đầu' },
          { en: 'for a few days', vi: 'mấy hôm nay' },
        ],
      },
      {
        speakerVi: 'Lễ tân',
        speakerEn: 'Receptionist',
        vi: 'Bạn đợi một chút nhé, tôi xem lịch trống. Bác sĩ Minh có lịch trống vào 10 giờ sáng mai.',
        refEn: 'Please wait a moment while I check the schedule. Dr. Minh is available at 10 AM tomorrow.',
        structure: 'Please wait a moment + while + S + V | S + be available at + time',
        vocab: [
          { en: 'wait a moment', vi: 'đợi một chút' },
          { en: 'check the schedule', vi: 'xem lịch trống' },
          { en: 'be available at', vi: 'có lịch trống vào lúc' },
        ],
      },
      {
        speakerVi: 'Bệnh nhân',
        speakerEn: 'Patient',
        vi: '10 giờ sáng mai thì được ạ. Tôi tên là Nguyễn Văn A.',
        refEn: '10 AM tomorrow works for me. My name is Nguyen Van A.',
        structure: 'Time + works for me. + My name is + Name.',
        vocab: [
          { en: 'works for me', vi: 'phù hợp / được với tôi' },
          { en: 'tomorrow morning', vi: 'sáng mai' },
        ],
      },
      {
        speakerVi: 'Lễ tân',
        speakerEn: 'Receptionist',
        vi: 'Vâng, 10 giờ sáng mai. Bạn nhớ mang theo thẻ bảo hiểm y tế nhé.',
        refEn: 'Great, 10 AM tomorrow. Please remember to bring your health insurance card.',
        structure: 'Please remember to + V0 + O',
        vocab: [
          { en: 'remember to bring', vi: 'nhớ mang theo' },
          { en: 'health insurance card', vi: 'thẻ bảo hiểm y tế' },
        ],
      },
      {
        speakerVi: 'Bác sĩ',
        speakerEn: 'Doctor',
        vi: 'Chào anh, mời anh ngồi. Anh có bị sốt không?',
        refEn: 'Hello, please have a seat. Do you have a fever?',
        structure: 'Please have a seat. + Do you have + a/an + N?',
        vocab: [
          { en: 'have a seat', vi: 'mời ngồi' },
          { en: 'have a fever', vi: 'bị sốt' },
        ],
      },
      {
        speakerVi: 'Bệnh nhân',
        speakerEn: 'Patient',
        vi: 'Tôi không bị sốt, nhưng tôi ngủ không ngon giấc tối qua.',
        refEn: 'I do not have a fever, but I did not sleep well last night.',
        structure: 'S + do not have + N, but + S + did not + V0 + adv + time',
        vocab: [
          { en: 'sleep well', vi: 'ngủ ngon giấc' },
          { en: 'last night', vi: 'tối qua' },
        ],
      },
    ],
  },
  {
    id: 'dlg-a2-client-meeting',
    title: 'Đặt lịch họp với khách hàng',
    subtitle: 'Giao tiếp công sở TOEIC: xác nhận thời gian họp và chia sẻ tài liệu.',
    mode: 'dialogue',
    level: 'A2',
    difficulty: '2/5',
    category: 'TOEIC Công sở',
    sentences: [
      {
        speakerVi: 'Nhân viên',
        speakerEn: 'Staff',
        vi: 'Chào chị Lan, tuần này chị có rảnh để trao đổi về dự án mới không?',
        refEn: 'Hello Lan, are you available this week to discuss the new project?',
        structure: 'Are you available + time + to + V0 (discuss) + O?',
        vocab: [
          { en: 'available', vi: 'rảnh, có mặt' },
          { en: 'discuss the new project', vi: 'trao đổi về dự án mới' },
        ],
      },
      {
        speakerVi: 'Khách hàng',
        speakerEn: 'Client',
        vi: 'Chào bạn, tôi rảnh vào chiều thứ Năm từ 2 giờ đến 4 giờ.',
        refEn: 'Hello, I am free on Thursday afternoon from 2 PM to 4 PM.',
        structure: 'S + be free on + Day + from + Time 1 + to + Time 2',
        vocab: [
          { en: 'Thursday afternoon', vi: 'chiều thứ Năm' },
          { en: 'from 2 PM to 4 PM', vi: 'từ 2 giờ đến 4 giờ chiều' },
        ],
      },
      {
        speakerVi: 'Nhân viên',
        speakerEn: 'Staff',
        vi: 'Tuyệt vời, tôi sẽ gửi thư mời họp qua email ngay bây giờ.',
        refEn: 'Great, I will send the meeting invitation by email right now.',
        structure: 'S + will + V0 + O + by email + right now',
        vocab: [
          { en: 'meeting invitation', vi: 'thư mời họp' },
          { en: 'by email', vi: 'qua email' },
        ],
      },
      {
        speakerVi: 'Khách hàng',
        speakerEn: 'Client',
        vi: 'Bạn vui lòng gửi kèm bảng báo giá cập nhật trước buổi họp nhé.',
        refEn: 'Please attach the updated quotation before the meeting.',
        structure: 'Please + V0 (attach/include) + the updated + N + before + N',
        vocab: [
          { en: 'attach', vi: 'đính kèm' },
          { en: 'updated quotation', vi: 'bảng báo giá cập nhật' },
        ],
      },
      {
        speakerVi: 'Nhân viên',
        speakerEn: 'Staff',
        vi: 'Vâng, tôi sẽ gửi tài liệu cho chị vào cuối ngày hôm nay.',
        refEn: 'Sure, I will send the documents to you by the end of today.',
        structure: 'S + will send + O + to you + by the end of today',
        vocab: [
          { en: 'documents', vi: 'tài liệu' },
          { en: 'by the end of today', vi: 'vào cuối ngày hôm nay' },
        ],
      },
      {
        speakerVi: 'Khách hàng',
        speakerEn: 'Client',
        vi: 'Cảm ơn bạn rất nhiều, hẹn gặp lại vào thứ Năm nhé.',
        refEn: 'Thank you very much, I look forward to seeing you on Thursday.',
        structure: 'I look forward to + V-ing + on + Day',
        vocab: [
          { en: 'look forward to seeing you', vi: 'mong được gặp lại bạn' },
        ],
      },
    ],
  },
  {
    id: 'dlg-b1-contract-renewal',
    title: 'Đàm phán gia hạn hợp đồng',
    subtitle: 'Thương lượng mức chiết khấu, thời hạn bảo trì và ký kết hợp đồng mới.',
    mode: 'dialogue',
    level: 'B1',
    difficulty: '3/5',
    category: 'Đàm phán & Kinh doanh',
    sentences: [
      {
        speakerVi: 'Quản lý',
        speakerEn: 'Manager',
        vi: 'Hợp đồng dịch vụ hiện tại của chúng ta sẽ hết hạn vào cuối tháng sau.',
        refEn: 'Our current service contract will expire at the end of next month.',
        structure: 'Our current + N + will expire + at the end of + time',
        vocab: [
          { en: 'service contract', vi: 'hợp đồng dịch vụ' },
          { en: 'expire', vi: 'hết hạn' },
        ],
      },
      {
        speakerVi: 'Đối tác',
        speakerEn: 'Partner',
        vi: 'Chúng tôi rất hài lòng với chất lượng hỗ trợ và muốn gia hạn thêm hai năm.',
        refEn: 'We are very satisfied with the support quality and would like to renew it for two more years.',
        structure: 'S + be satisfied with + N + and would like to renew + O + for + duration',
        vocab: [
          { en: 'satisfied with', vi: 'hài lòng với' },
          { en: 'renew', vi: 'gia hạn' },
        ],
      },
      {
        speakerVi: 'Quản lý',
        speakerEn: 'Manager',
        vi: 'Nếu quý công ty ký gói hai năm, chúng tôi có thể áp dụng mức chiết khấu 10 phần trăm.',
        refEn: 'If your company signs a two-year plan, we can offer a ten percent discount.',
        structure: 'If + S + V(present), S + can offer + a/an + N (Conditional Type 1)',
        vocab: [
          { en: 'two-year plan', vi: 'gói hai năm' },
          { en: 'offer a discount', vi: 'áp dụng mức chiết khấu' },
        ],
      },
      {
        speakerVi: 'Đối tác',
        speakerEn: 'Partner',
        vi: 'Điều khoản này có bao gồm bảo trì định kỳ hàng quý không?',
        refEn: 'Does this term include quarterly scheduled maintenance?',
        structure: 'Does + S + include + adj + N?',
        vocab: [
          { en: 'quarterly', vi: 'hàng quý' },
          { en: 'scheduled maintenance', vi: 'bảo trì định kỳ' },
        ],
      },
      {
        speakerVi: 'Quản lý',
        speakerEn: 'Manager',
        vi: 'Có chứ, toàn bộ chi phí bảo trì và hỗ trợ kỹ thuật đều đã được tính trong hợp đồng.',
        refEn: 'Yes, all maintenance costs and technical support are already covered in the contract.',
        structure: 'All + N + are already covered in + N (Passive Voice)',
        vocab: [
          { en: 'technical support', vi: 'hỗ trợ kỹ thuật' },
          { en: 'be covered in', vi: 'được bao gồm trong' },
        ],
      },
    ],
  },
  {
    id: 'dlg-b2-delivery-escalation',
    title: 'Xử lý sự cố giao hàng khẩn',
    subtitle: 'Tình huống B2: xin lỗi chuyên nghiệp, giải thích nguyên nhân và cam kết đền bù.',
    mode: 'dialogue',
    level: 'B2',
    difficulty: '4/5',
    category: 'Chăm sóc khách hàng',
    sentences: [
      {
        speakerVi: 'Khách hàng',
        speakerEn: 'Client',
        vi: 'Lô hàng linh kiện lẽ ra phải đến kho sáng nay nhưng vẫn chưa thấy giao.',
        refEn: 'The component shipment was supposed to arrive at our warehouse this morning, yet it has not been delivered.',
        structure: 'S + was supposed to + V0, yet + S + has not been + V3',
        vocab: [
          { en: 'shipment', vi: 'lô hàng' },
          { en: 'was supposed to', vi: 'lẽ ra phải' },
          { en: 'warehouse', vi: 'nhà kho' },
        ],
      },
      {
        speakerVi: 'Điều phối viên',
        speakerEn: 'Coordinator',
        vi: 'Chúng tôi chân thành xin lỗi về sự chậm trễ ngoài ý muốn này do thời tiết xấu.',
        refEn: 'We sincerely apologize for this unexpected delay caused by severe weather conditions.',
        structure: 'S + sincerely apologize for + N + caused by + N',
        vocab: [
          { en: 'sincerely apologize', vi: 'chân thành xin lỗi' },
          { en: 'unexpected delay', vi: 'sự chậm trễ ngoài ý muốn' },
          { en: 'severe weather', vi: 'thời tiết xấu' },
        ],
      },
      {
        speakerVi: 'Điều phối viên',
        speakerEn: 'Coordinator',
        vi: 'Chúng tôi đã sắp xếp xe giao hàng hỏa tốc để lô hàng đến nơi trước 5 giờ chiều nay.',
        refEn: 'We have arranged an express delivery vehicle so that the shipment arrives before 5 PM today.',
        structure: 'S + have arranged + N + so that + clause',
        vocab: [
          { en: 'express delivery', vi: 'giao hàng hỏa tốc' },
          { en: 'arrange', vi: 'sắp xếp' },
        ],
      },
      {
        speakerVi: 'Điều phối viên',
        speakerEn: 'Coordinator',
        vi: 'Ngoài ra, công ty sẽ miễn toàn bộ phí vận chuyển cho đơn hàng này để bù đắp sự bất tiện.',
        refEn: 'In addition, our company will waive all shipping fees for this order to compensate for the inconvenience.',
        structure: 'In addition, S + will waive + O + to compensate for + N',
        vocab: [
          { en: 'waive shipping fees', vi: 'miễn phí vận chuyển' },
          { en: 'compensate for the inconvenience', vi: 'bù đắp sự bất tiện' },
        ],
      },
    ],
  },

  // ======================== 4 ĐOẠN VĂN SONG NGỮ (PASSAGES) ========================
  {
    id: 'psg-a1-daily-routine',
    title: 'Thói quen làm việc mỗi sáng',
    subtitle: 'Đoạn văn ngắn CEFR A1 luyện thì Hiện tại đơn và trạng từ tần suất.',
    mode: 'passage',
    level: 'A1',
    difficulty: '1/5',
    category: 'Đời sống & Công việc',
    sentences: [
      {
        vi: 'Mỗi buổi sáng, tôi thường thức dậy lúc sáu giờ rưỡi và uống một ly nước ấm.',
        refEn: 'Every morning, I usually wake up at six thirty and drink a glass of warm water.',
        structure: 'Every morning, S + adv + V0 + at + time + and + V0',
        vocab: [
          { en: 'wake up', vi: 'thức dậy' },
          { en: 'a glass of warm water', vi: 'một ly nước ấm' },
        ],
      },
      {
        vi: 'Sau đó, tôi kiểm tra email công việc và lập danh sách ba nhiệm vụ quan trọng nhất trong ngày.',
        refEn: 'After that, I check my work emails and make a list of the three most important tasks for the day.',
        structure: 'After that, S + V + and make a list of + the most adj + N',
        vocab: [
          { en: 'make a list', vi: 'lập danh sách' },
          { en: 'important tasks', vi: 'nhiệm vụ quan trọng' },
        ],
      },
      {
        vi: 'Tôi bắt đầu làm việc lúc tám giờ rưỡi tại văn phòng gần trung tâm thành phố.',
        refEn: 'I start working at eight thirty at an office near the city center.',
        structure: 'S + start + V-ing + at + time + at + place',
        vocab: [
          { en: 'start working', vi: 'bắt đầu làm việc' },
          { en: 'city center', vi: 'trung tâm thành phố' },
        ],
      },
      {
        vi: 'Buổi trưa, tôi thường ăn cơm cùng đồng nghiệp và nghỉ ngơi khoảng hai mươi phút.',
        refEn: 'At noon, I often have lunch with my colleagues and rest for about twenty minutes.',
        structure: 'At noon, S + adv + have lunch with + O + and rest for + duration',
        vocab: [
          { en: 'colleagues', vi: 'đồng nghiệp' },
          { en: 'rest for', vi: 'nghỉ ngơi trong khoảng' },
        ],
      },
      {
        vi: 'Thói quen khoa học này giúp tôi luôn giữ được sự tập trung và năng lượng tích cực.',
        refEn: 'This healthy routine helps me stay focused and maintain positive energy.',
        structure: 'This + adj + N + helps me + V0 + and + V0',
        vocab: [
          { en: 'healthy routine', vi: 'thói quen khoa học/lành mạnh' },
          { en: 'stay focused', vi: 'giữ sự tập trung' },
          { en: 'positive energy', vi: 'năng lượng tích cực' },
        ],
      },
    ],
  },
  {
    id: 'psg-a2-order-confirmation',
    title: 'Email xác nhận đơn hàng & giao nhận',
    subtitle: 'Luyện cấu trúc email thương mại TOEIC Part 6/7 phổ biến nhất.',
    mode: 'passage',
    level: 'A2',
    difficulty: '2/5',
    category: 'Email Thương mại',
    sentences: [
      {
        vi: 'Cảm ơn quý khách đã đặt hàng tại cửa hàng trực tuyến của chúng tôi vào hôm qua.',
        refEn: 'Thank you for placing an order at our online store yesterday.',
        structure: 'Thank you for + V-ing + at + place + time',
        vocab: [
          { en: 'place an order', vi: 'đặt hàng' },
          { en: 'online store', vi: 'cửa hàng trực tuyến' },
        ],
      },
      {
        vi: 'Đơn hàng của bạn hiện đang được đóng gói cẩn thận tại trung tâm phân phối.',
        refEn: 'Your order is currently being carefully packed at our distribution center.',
        structure: 'S + is currently being + V3 (Present Continuous Passive)',
        vocab: [
          { en: 'carefully packed', vi: 'đóng gói cẩn thận' },
          { en: 'distribution center', vi: 'trung tâm phân phối' },
        ],
      },
      {
        vi: 'Chúng tôi dự kiến giao hàng đến địa chỉ của bạn trong vòng ba ngày làm việc.',
        refEn: 'We expect to deliver the package to your address within three business days.',
        structure: 'S + expect to + V0 + O + within + duration',
        vocab: [
          { en: 'deliver', vi: 'giao hàng' },
          { en: 'within three business days', vi: 'trong vòng 3 ngày làm việc' },
        ],
      },
      {
        vi: 'Bạn có thể theo dõi trạng thái kiện hàng bằng mã vận đơn đính kèm trong email này.',
        refEn: 'You can track the status of your parcel using the tracking number attached to this email.',
        structure: 'S + can track + N + using + N + attached to + N',
        vocab: [
          { en: 'track the status', vi: 'theo dõi trạng thái' },
          { en: 'tracking number', vi: 'mã vận đơn' },
        ],
      },
      {
        vi: 'Nếu bạn có bất kỳ câu hỏi nào, đừng ngần ngại liên hệ đội ngũ hỗ trợ của chúng tôi.',
        refEn: 'If you have any questions, please do not hesitate to contact our support team.',
        structure: 'If you have any questions, please do not hesitate to + V0',
        vocab: [
          { en: 'do not hesitate to', vi: 'đừng ngần ngại' },
          { en: 'support team', vi: 'đội ngũ hỗ trợ' },
        ],
      },
    ],
  },
  {
    id: 'psg-b1-project-progress',
    title: 'Báo cáo tiến độ dự án Quý 3',
    subtitle: 'Luyện thì Hiện tại hoàn thành, câu bị động và từ vựng quản lý dự án.',
    mode: 'passage',
    level: 'B1',
    difficulty: '3/5',
    category: 'Báo cáo & Quản trị',
    sentences: [
      {
        vi: 'Tính đến hôm nay, nhóm kỹ thuật đã hoàn thành hơn tám mươi phần trăm mục tiêu của giai đoạn một.',
        refEn: 'As of today, the engineering team has completed over eighty percent of the phase one goals.',
        structure: 'As of today, S + has/have + V3 + over + % + of + N',
        vocab: [
          { en: 'as of today', vi: 'tính đến hôm nay' },
          { en: 'engineering team', vi: 'nhóm kỹ thuật' },
          { en: 'phase one goals', vi: 'mục tiêu giai đoạn một' },
        ],
      },
      {
        vi: 'Mặc dù chúng ta gặp một số trục trặc nhỏ về máy chủ, tiến độ chung vẫn đúng kế hoạch.',
        refEn: 'Although we encountered some minor server issues, the overall schedule remains on track.',
        structure: 'Although + clause 1, clause 2 (S + remain on track)',
        vocab: [
          { en: 'encounter minor issues', vi: 'gặp trục trặc nhỏ' },
          { en: 'remain on track', vi: 'vẫn đúng tiến độ' },
        ],
      },
      {
        vi: 'Toàn bộ tài liệu kiểm thử sẽ được rà soát kỹ lưỡng trước khi bàn giao cho khách hàng.',
        refEn: 'All testing documentation will be thoroughly reviewed before being handed over to the client.',
        structure: 'S + will be + adv + V3 + before + being V3',
        vocab: [
          { en: 'thoroughly reviewed', vi: 'rà soát kỹ lưỡng' },
          { en: 'hand over', vi: 'bàn giao' },
        ],
      },
      {
        vi: 'Chúng tôi đề xuất tổ chức một buổi họp tổng kết ngắn vào sáng thứ Sáu để thống nhất bước tiếp theo.',
        refEn: 'We recommend holding a brief wrap-up meeting on Friday morning to align on the next steps.',
        structure: 'S + recommend + V-ing + O + to + V0',
        vocab: [
          { en: 'recommend holding', vi: 'đề xuất tổ chức' },
          { en: 'wrap-up meeting', vi: 'buổi họp tổng kết' },
          { en: 'align on', vi: 'thống nhất về' },
        ],
      },
    ],
  },
  {
    id: 'psg-b2-digital-transformation',
    title: 'Chiến lược chuyển đổi số doanh nghiệp',
    subtitle: 'Đoạn văn học thuật B2: mệnh đề quan hệ, cụm danh từ học thuật và liên từ nâng cao.',
    mode: 'passage',
    level: 'B2',
    difficulty: '4/5',
    category: 'Chiến lược & Học thuật',
    sentences: [
      {
        vi: 'Trong bối cảnh thị trường biến động nhanh, chuyển đổi số không còn là lựa chọn mà là yêu cầu bắt buộc.',
        refEn: 'In a rapidly evolving market, digital transformation is no longer optional but a mandatory requirement.',
        structure: 'In a rapidly evolving N, S + is no longer + adj + but + N',
        vocab: [
          { en: 'rapidly evolving market', vi: 'thị trường biến động nhanh' },
          { en: 'digital transformation', vi: 'chuyển đổi số' },
          { en: 'mandatory requirement', vi: 'yêu cầu bắt buộc' },
        ],
      },
      {
        vi: 'Những doanh nghiệp đầu tư vào tự động hóa dữ liệu thường giảm đáng kể chi phí vận hành dài hạn.',
        refEn: 'Enterprises that invest in data automation often significantly reduce long-term operational costs.',
        structure: 'N + that + V (Relative Clause) + adv + V + O',
        vocab: [
          { en: 'data automation', vi: 'tự động hóa dữ liệu' },
          { en: 'significantly reduce', vi: 'giảm đáng kể' },
          { en: 'operational costs', vi: 'chi phí vận hành' },
        ],
      },
      {
        vi: 'Tuy nhiên, công nghệ chỉ thực sự phát huy hiệu quả khi đi kèm với đào tạo nhân sự bài bản.',
        refEn: 'However, technology only proves truly effective when accompanied by systematic staff training.',
        structure: 'However, S + only proves + adj + when accompanied by + N',
        vocab: [
          { en: 'prove effective', vi: 'phát huy hiệu quả' },
          { en: 'accompanied by', vi: 'đi kèm với' },
          { en: 'systematic staff training', vi: 'đào tạo nhân sự bài bản' },
        ],
      },
      {
        vi: 'Do đó, ban lãnh đạo cần xây dựng lộ trình rõ ràng nhằm cân bằng giữa đổi mới và an toàn thông tin.',
        refEn: 'Therefore, leadership must establish a clear roadmap to balance innovation with information security.',
        structure: 'Therefore, S + must establish + N + to balance + A + with + B',
        vocab: [
          { en: 'establish a clear roadmap', vi: 'xây dựng lộ trình rõ ràng' },
          { en: 'information security', vi: 'an toàn thông tin' },
        ],
      },
    ],
  },
];

/**
 * Splits any user-pasted Vietnamese paragraph into interactive sentence items
 * (supports "User Provided Text" mode just like Vi-Translator).
 */
export function buildCustomScenario(
  title: string,
  rawText: string,
  level: 'A1' | 'A2' | 'B1' | 'B2' = 'B1'
): TranslationScenario {
  const normalized = String(rawText || '').replace(/\r\n/g, '\n').trim();
  const lines = normalized.split('\n').map(l => l.trim()).filter(Boolean);

  // Detect if user pasted a dialogue ("Speaker: text")
  const isDialogue = lines.length >= 2 && lines.filter(l => /^[^:]{1,24}:\s+.+/.test(l)).length >= Math.ceil(lines.length * 0.6);

  const sentences: TranslationSentence[] = [];
  if (isDialogue) {
    for (const line of lines) {
      const m = line.match(/^([^:]{1,24}):\s*(.+)$/);
      if (m) {
        sentences.push({
          speakerVi: m[1].trim(),
          vi: m[2].trim(),
          structure: 'S + V + O (Giữ đúng thì và sắc thái lịch sự của hội thoại)',
          vocab: [],
        });
      } else {
        sentences.push({
          vi: line,
          structure: 'S + V + O (Chủ ngữ + Động từ + Tân ngữ)',
          vocab: [],
        });
      }
    }
  } else {
    // Split paragraph into sentences by . ! ?
    const rawParts = normalized
      .split(/(?<=[.!?…])\s+|\n+/)
      .map(s => s.trim())
      .filter(s => s.length >= 2);
    for (const part of rawParts) {
      sentences.push({
        vi: part,
        structure: 'S + V + O + (Modifier / Time / Place)',
        vocab: [],
      });
    }
  }

  return {
    id: `custom-${Date.now()}`,
    title: title.trim() || 'User Provided Text',
    subtitle: 'Văn bản tiếng Việt do bạn tự cung cấp — tách câu tự động để luyện dịch từng câu.',
    mode: isDialogue ? 'dialogue' : 'passage',
    level,
    difficulty: level === 'A1' ? '1/5' : level === 'A2' ? '2/5' : level === 'B1' ? '3/5' : '4/5',
    category: 'Văn bản của bạn',
    isCustom: true,
    sentences: sentences.slice(0, 30),
  };
}
