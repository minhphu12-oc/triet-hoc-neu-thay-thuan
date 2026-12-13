import React from 'react';
import { DiagramType } from '../types/study';
import { ArrowRight, ArrowLeftRight, ArrowUp, Layers, RefreshCw } from 'lucide-react';

interface Props {
  type: DiagramType;
}

export const PhilosophicalDiagram: React.FC<Props> = ({ type }) => {
  switch (type) {
    case 'worldview-tree':
      return (
        <div className="rounded-2xl border border-teal-200/80 dark:border-teal-900/60 bg-gradient-to-br from-teal-50/60 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900/90 dark:to-slate-950 p-5 my-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400 mb-1">
            Sơ đồ Tư duy • Vở Triết Thần Thánh
          </div>
          <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-4">
            Vấn đề cơ bản của Triết học (1 Vấn đề — 2 Mặt)
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
              <span className="inline-block text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300 mb-2">
                01 • MẶT BẢN THỂ LUẬN
              </span>
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-3">
                Giữa Vật chất và Ý thức: Cái nào có trước, cái nào quyết định cái nào?
              </p>
              <div className="space-y-2 text-xs">
                <div className="p-2.5 rounded-lg bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-900/50">
                  <strong className="text-emerald-800 dark:text-emerald-300">Chủ nghĩa Duy vật (Nhất nguyên):</strong>{' '}
                  <span className="text-slate-700 dark:text-slate-300">
                    Vật chất có trước, quyết định ý thức (Chất phác cổ đại → Siêu hình TK XVII-XVIII → Biện chứng Mác-Lênin).
                  </span>
                </div>
                <div className="p-2.5 rounded-lg bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-900/50">
                  <strong className="text-amber-800 dark:text-amber-300">Chủ nghĩa Duy tâm (Nhất nguyên):</strong>{' '}
                  <span className="text-slate-700 dark:text-slate-300">
                    Ý thức có trước (Chủ quan: cảm giác cái tôi • Khách quan: Ý niệm tuyệt đối / Tinh thần thế giới).
                  </span>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                  <strong className="text-slate-800 dark:text-slate-200">Nhị nguyên luận (Descartes):</strong>{' '}
                  <span className="text-slate-600 dark:text-slate-400">
                    Vật chất & ý thức song song độc lập, cuối cùng trượt vào duy tâm.
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
              <span className="inline-block text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300 mb-2">
                02 • MẶT NHẬN THỨC LUẬN
              </span>
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-3">
                Con người có khả năng nhận thức được thế giới hay không?
              </p>
              <div className="space-y-2 text-xs">
                <div className="p-2.5 rounded-lg bg-teal-50/80 dark:bg-teal-950/30 border border-teal-200/70 dark:border-teal-900/50">
                  <strong className="text-teal-800 dark:text-teal-300">Khả tri luận (Thuyết có thể biết):</strong>{' '}
                  <span className="text-slate-700 dark:text-slate-300">
                    Khẳng định con người nhận thức được bản chất sự vật (Đa số các nhà duy vật & duy tâm).
                  </span>
                </div>
                <div className="p-2.5 rounded-lg bg-rose-50/80 dark:bg-rose-950/30 border border-rose-200/70 dark:border-rose-900/50">
                  <strong className="text-rose-800 dark:text-rose-300">Bất khả tri luận (Hume, Kant):</strong>{' '}
                  <span className="text-slate-700 dark:text-slate-300">
                    Phủ nhận khả năng nhận thức bản chất ("vật tự nó"), chỉ biết hiện tượng bề ngoài.
                  </span>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                  <strong className="text-slate-800 dark:text-slate-200">Hoài nghi luận:</strong>{' '}
                  <span className="text-slate-600 dark:text-slate-400">
                    Nghi ngờ mọi tri thức đã đạt được (có vai trò tích cực chống giáo điều thời Phục hưng).
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'matter-consciousness':
      return (
        <div className="rounded-2xl border border-teal-200/80 dark:border-teal-900/60 bg-gradient-to-br from-teal-50/50 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900/90 dark:to-slate-950 p-5 my-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400 mb-1">
            Sơ đồ Cốt lõi • Chương 2A
          </div>
          <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-4">
            Nguồn gốc Ý thức & Mối quan hệ biện chứng Vật chất ↔ Ý thức
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-stretch text-xs">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
              <div className="font-bold text-slate-900 dark:text-slate-100 mb-2">
                1. VẬT CHẤT (Thực tại khách quan)
              </div>
              <ul className="space-y-1.5 text-slate-600 dark:text-slate-300">
                <li>• Quyết định <strong>nguồn gốc</strong> của ý thức</li>
                <li>• Quyết định <strong>nội dung</strong> phản ánh</li>
                <li>• Quyết định <strong>bản chất</strong> sáng tạo</li>
                <li>• Quyết định <strong>sự vận động, biến đổi</strong></li>
              </ul>
            </div>

            <div className="rounded-xl border border-teal-300 dark:border-teal-800 bg-teal-50/70 dark:bg-teal-950/30 p-4 flex flex-col justify-center items-center text-center">
              <ArrowLeftRight className="w-6 h-6 text-teal-600 dark:text-teal-400 mb-2" />
              <div className="font-bold text-teal-900 dark:text-teal-200 mb-1">
                THÔNG QUA HOẠT ĐỘNG THỰC TIỄN
              </div>
              <p className="text-slate-600 dark:text-slate-300">
                Tự bản thân ý thức không trực tiếp làm biến đổi vật chất, phải thông qua lực lượng vật chất của con người!
              </p>
              <div className="mt-2.5 px-2.5 py-1 rounded-full bg-white dark:bg-slate-900 border border-teal-200 dark:border-teal-800 font-semibold text-teal-700 dark:text-teal-300">
                PPL: Khách quan + Năng động chủ quan
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
              <div className="font-bold text-slate-900 dark:text-slate-100 mb-2">
                2. Ý THỨC (Hình ảnh chủ quan)
              </div>
              <ul className="space-y-1.5 text-slate-600 dark:text-slate-300">
                <li>• <strong>Nguồn gốc tự nhiên (Cần):</strong> Bộ óc người + Thế giới KQ</li>
                <li>• <strong>Nguồn gốc xã hội (Đủ/Trực tiếp):</strong> Lao động + Ngôn ngữ</li>
                <li>• <strong>Độc lập tương đối:</strong> Chỉ đạo thúc đẩy (nếu đúng) hoặc kìm hãm (nếu sai)</li>
              </ul>
            </div>
          </div>
        </div>
      );

    case 'dialectics-architecture':
      return (
        <div className="rounded-2xl border border-teal-200/80 dark:border-teal-900/60 bg-white dark:bg-slate-900 p-5 my-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400 mb-1">
            Kiến trúc Tổng thể • Phép Biện Chứng Duy Vật
          </div>
          <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-4">
            Hệ thống 2 Nguyên lý — 3 Quy luật — 6 Cặp Phạm trù
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-teal-50/70 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-800">
              <div className="font-mono font-bold text-teal-700 dark:text-teal-300 mb-1.5">2 NGUYÊN LÝ NỀN TẢNG</div>
              <p className="font-semibold text-slate-800 dark:text-slate-100 mb-1">1. Mối liên hệ phổ biến</p>
              <p className="text-slate-600 dark:text-slate-400 mb-2">→ Quan điểm Toàn diện & Lịch sử - cụ thể</p>
              <p className="font-semibold text-slate-800 dark:text-slate-100 mb-1">2. Sự phát triển</p>
              <p className="text-slate-600 dark:text-slate-400">→ Quan điểm Phát triển (đi lên, kế thừa)</p>
            </div>
            <div className="p-3.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800">
              <div className="font-mono font-bold text-indigo-700 dark:text-indigo-300 mb-1.5">3 QUY LUẬT CƠ BẢN</div>
              <ul className="space-y-1.5 text-slate-700 dark:text-slate-300">
                <li>• <strong>Lượng - Chất:</strong> Chỉ ra <em>Cách thức</em></li>
                <li>• <strong>Mâu thuẫn (Hạt nhân):</strong> Chỉ ra <em>Nguồn gốc, Động lực</em></li>
                <li>• <strong>Phủ định của phủ định:</strong> Chỉ ra <em>Khuynh hướng (Xoáy ốc)</em></li>
              </ul>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <div className="font-mono font-bold text-slate-700 dark:text-slate-300 mb-1.5">6 CẶP PHẠM TRÙ</div>
              <div className="grid grid-cols-2 gap-1.5 text-slate-700 dark:text-slate-300">
                <span className="px-2 py-1 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">Cái riêng - Cái chung</span>
                <span className="px-2 py-1 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">Nguyên nhân - Kết quả</span>
                <span className="px-2 py-1 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">Tất nhiên - Ngẫu nhiên</span>
                <span className="px-2 py-1 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">Nội dung - Hình thức</span>
                <span className="px-2 py-1 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">Bản chất - Hiện tượng</span>
                <span className="px-2 py-1 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">Khả năng - Hiện thực</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'six-categories':
      return (
        <div className="rounded-2xl border border-teal-200/80 dark:border-teal-900/60 bg-white dark:bg-slate-900 p-5 my-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400 mb-1">
            Sơ đồ Tư duy • 6 Cặp Phạm Trù Phép Biện Chứng Duy Vật
          </div>
          <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-4">
            Bảng Chốt Nhanh Từ Khóa & Mối Quan Hệ 6 Cặp Phạm Trù
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
            {[
              {
                num: '01',
                pair: 'Cái riêng – Cái chung',
                rule: 'Cái riêng phong phú hơn; Cái chung sâu sắc hơn. Cái đơn nhất ↔ Cái chung chuyển hóa trong điều kiện nhất định.',
                ppl: 'Đi từ cái riêng tìm cái chung; tránh giáo điều hoặc cục bộ.',
              },
              {
                num: '02',
                pair: 'Nguyên nhân – Kết quả',
                rule: 'Nguyên nhân luôn có trước và sinh ra kết quả (khác nguyên cớ & điều kiện). Chuỗi nhân quả chuyển hóa.',
                ppl: 'Muốn bỏ kết quả xấu phải triệt tiêu nguyên nhân sinh ra nó.',
              },
              {
                num: '03',
                pair: 'Tất nhiên – Ngẫu nhiên',
                rule: 'Tất nhiên do nguyên nhân bên trong quyết định, vạch đường đi qua vô số ngẫu nhiên.',
                ppl: 'Hoạch định dựa vào cái tất nhiên, nhưng có dự phòng cái ngẫu nhiên.',
              },
              {
                num: '04',
                pair: 'Nội dung – Hình thức',
                rule: 'Nội dung quyết định hình thức; hình thức tương đối ổn định, phù hợp sẽ thúc đẩy nội dung.',
                ppl: 'Coi trọng nội dung, chống bệnh hình thức sáo rỗng.',
              },
              {
                num: '05',
                pair: 'Bản chất – Hiện tượng',
                rule: 'Bản chất ổn định bên trong; hiện tượng biểu hiện ra ngoài (kể cả giả tượng xuyên tạc bản chất).',
                ppl: 'Qua nhiều hiện tượng để tìm đúng bản chất, không nhìn bề ngoài.',
              },
              {
                num: '06',
                pair: 'Khả năng – Hiện thực',
                rule: 'Hiện thực đang tồn tại; khả năng sẽ xuất hiện khi hội đủ điều kiện khách quan & chủ quan.',
                ppl: 'Dựa vào hiện thực để hành động; chủ động tạo điều kiện đón khả năng tốt.',
              },
            ].map((item) => (
              <div
                key={item.num}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-3.5"
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-[11px] font-mono font-bold px-1.5 py-0.5 rounded bg-teal-600 text-white">
                    {item.num}
                  </span>
                  <span className="font-bold text-slate-900 dark:text-slate-100">{item.pair}</span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 mb-2 leading-relaxed">{item.rule}</p>
                <div className="text-[11px] font-medium text-teal-700 dark:text-teal-300 border-t border-slate-200/80 dark:border-slate-700 pt-1.5">
                  PPL: {item.ppl}
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'three-laws':
      return (
        <div className="rounded-2xl border border-teal-200/80 dark:border-teal-900/60 bg-white dark:bg-slate-900 p-5 my-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400 mb-1">
            Tam Giác Quy Luật • Mẹo Chống Nhầm 100% Khi Thi Máy
          </div>
          <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-4">
            Phân biệt Vị trí & Từ khóa của 3 Quy Luật Cơ Bản
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="rounded-xl border border-sky-200 dark:border-sky-900/60 bg-sky-50/60 dark:bg-sky-950/20 p-4">
              <div className="font-mono font-bold text-sky-700 dark:text-sky-300 mb-1">
                1. QUY LUẬT LƯỢNG - CHẤT
              </div>
              <div className="inline-block px-2 py-0.5 rounded bg-sky-600 text-white font-semibold mb-2">
                CÁCH THỨC phát triển
              </div>
              <p className="text-slate-700 dark:text-slate-300 mb-2">
                Tích lũy <strong>Lượng</strong> trong giới hạn <strong>Độ</strong> → chạm <strong>Điểm nút</strong> → thực hiện <strong>Bước nhảy</strong> → <strong>Chất mới</strong> ra đời.
              </p>
              <p className="text-rose-700 dark:text-rose-400 font-medium">
                Tránh: Tả khuynh (nóng vội) & Hữu khuynh (bảo thủ).
              </p>
            </div>

            <div className="rounded-xl border border-teal-300 dark:border-teal-800 bg-teal-50/70 dark:bg-teal-950/30 p-4">
              <div className="font-mono font-bold text-teal-800 dark:text-teal-300 mb-1">
                2. QUY LUẬT MÂU THUẪN (Hạt nhân)
              </div>
              <div className="inline-block px-2 py-0.5 rounded bg-teal-600 text-white font-semibold mb-2">
                NGUỒN GỐC & ĐỘNG LỰC
              </div>
              <p className="text-slate-700 dark:text-slate-300 mb-2">
                <strong>Thống nhất</strong> là tương đối, tạm thời; <strong>Đấu tranh</strong> của các mặt đối lập là tuyệt đối.
              </p>
              <p className="text-rose-700 dark:text-rose-400 font-medium">
                Tránh: Điều hòa mâu thuẫn hoặc né tránh mâu thuẫn.
              </p>
            </div>

            <div className="rounded-xl border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/60 dark:bg-indigo-950/20 p-4">
              <div className="font-mono font-bold text-indigo-700 dark:text-indigo-300 mb-1">
                3. PHỦ ĐỊNH CỦA PHỦ ĐỊNH
              </div>
              <div className="inline-block px-2 py-0.5 rounded bg-indigo-600 text-white font-semibold mb-2">
                KHUYNH HƯỚNG phát triển
              </div>
              <p className="text-slate-700 dark:text-slate-300 mb-2">
                Phát triển tiến lên không theo đường thẳng mà theo đường <strong>&ldquo;Xoáy ốc&rdquo;</strong> (khách quan, kế thừa có chọn lọc, ít nhất 2 lần phủ định).
              </p>
              <p className="text-rose-700 dark:text-rose-400 font-medium">
                Tránh: Phủ định sạch trơn hoặc kế thừa nguyên xi.
              </p>
            </div>
          </div>
        </div>
      );

    case 'cognition-cycle':
      return (
        <div className="rounded-2xl border border-teal-200/80 dark:border-teal-900/60 bg-gradient-to-br from-teal-50/60 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900/90 dark:to-slate-950 p-5 my-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400 mb-1">
            Quá Trình Nhận Thức Biện Chứng (V.I. Lênin)
          </div>
          <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-4">
            Mối Quan Hệ Thống Nhất Giữa Ba Yếu Tố: Trực quan sinh động → Tư duy trừu tượng → Thực tiễn
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center text-xs">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
              <span className="text-[11px] font-mono font-bold text-teal-600 dark:text-teal-400">
                01 • NHẬN THỨC CẢM TÍNH
              </span>
              <div className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-0.5 mb-2">
                Trực quan sinh động
              </div>
              <p className="text-slate-600 dark:text-slate-300 mb-2">
                Phản ánh trực tiếp bề ngoài, cung cấp tài liệu ban đầu:
              </p>
              <div className="flex flex-wrap items-center gap-1 font-medium text-slate-800 dark:text-slate-200">
                <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">Cảm giác</span>
                <ArrowRight className="w-3 h-3 text-slate-400" />
                <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">Tri giác</span>
                <ArrowRight className="w-3 h-3 text-slate-400" />
                <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">Biểu tượng</span>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
              <span className="text-[11px] font-mono font-bold text-indigo-600 dark:text-indigo-400">
                02 • NHẬN THỨC LÝ TÍNH
              </span>
              <div className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-0.5 mb-2">
                Tư duy trừu tượng
              </div>
              <p className="text-slate-600 dark:text-slate-300 mb-2">
                Phản ánh gián tiếp, khái quát bản chất & quy luật bên trong:
              </p>
              <div className="flex flex-wrap items-center gap-1 font-medium text-slate-800 dark:text-slate-200">
                <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">Khái niệm</span>
                <ArrowRight className="w-3 h-3 text-slate-400" />
                <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">Phán đoán</span>
                <ArrowRight className="w-3 h-3 text-slate-400" />
                <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">Suy lý</span>
              </div>
            </div>

            <div className="rounded-xl border border-teal-300 dark:border-teal-800 bg-teal-50/80 dark:bg-teal-950/30 p-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono font-bold text-teal-700 dark:text-teal-300">
                  03 • CƠ SỞ, ĐỘNG LỰC, MỤC ĐÍCH & TIÊU CHUẨN CHÂN LÝ
                </span>
                <RefreshCw className="w-3.5 h-3.5 text-teal-600" />
              </div>
              <div className="text-sm font-bold text-teal-900 dark:text-teal-100 mt-0.5 mb-2">
                Thực tiễn
              </div>
              <p className="text-slate-700 dark:text-slate-300">
                3 hình thức: <strong>Sản xuất vật chất</strong> (cơ bản nhất) • <strong>Chính trị - xã hội</strong> (cao nhất) • <strong>Thực nghiệm khoa học</strong>. Kiểm nghiệm chân lý và mở ra vòng nhận thức mới cao hơn!
              </p>
            </div>
          </div>
        </div>
      );

    case 'socio-economic-formation':
      return (
        <div className="rounded-2xl border border-teal-200/80 dark:border-teal-900/60 bg-white dark:bg-slate-900 p-5 my-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400 mb-1">
            Cấu trúc Tầng bậc • Chủ Nghĩa Duy Vật Lịch Sử
          </div>
          <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-4">
            Sơ đồ Hình Thái Kinh Tế - Xã Hội (LLSX → QHSX / CSHT → KTTT)
          </h4>
          <div className="space-y-2.5 text-xs">
            <div className="rounded-xl border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/60 dark:bg-indigo-950/25 p-3.5">
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-indigo-900 dark:text-indigo-200 flex items-center gap-1.5">
                  <Layers className="w-4 h-4" /> TẦNG 3: KIẾN TRÚC THƯỢNG TẦNG (Chính trị - Tinh thần)
                </span>
                <span className="font-mono text-[11px] text-indigo-700 dark:text-indigo-300">Tác động trở lại CSHT</span>
              </div>
              <p className="text-slate-700 dark:text-slate-300">
                Hệ tư tưởng (chính trị, pháp quyền, đạo đức, tôn giáo, triết học...) + Thiết chế tương ứng (<strong>Nhà nước</strong> có quyền lực mạnh nhất, Đảng phái, Giáo hội...).
              </p>
            </div>

            <div className="flex justify-center text-teal-600 dark:text-teal-400">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold">
                <ArrowUp className="w-3.5 h-3.5" /> CSHT quyết định KTTT • KTTT tác động trở lại
              </div>
            </div>

            <div className="rounded-xl border border-teal-300 dark:border-teal-800 bg-teal-50/70 dark:bg-teal-950/30 p-3.5">
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-teal-900 dark:text-teal-200">
                  TẦNG 2: CƠ SỞ HẠ TẦNG = Toàn bộ QUAN HỆ SẢN XUẤT (Kinh tế)
                </span>
                <span className="font-mono text-[11px] text-rose-600 dark:text-rose-400">≠ Điện, đường, trường, trạm!</span>
              </div>
              <p className="text-slate-700 dark:text-slate-300">
                Gồm QHSX thống trị (quyết định), QHSX tàn dư & QHSX mầm mống. Cấu trúc QHSX 3 mặt: <strong>Sở hữu TLSX</strong> (quyết định nhất) • Tổ chức quản lý • Phân phối sản phẩm.
              </p>
            </div>

            <div className="flex justify-center text-teal-600 dark:text-teal-400">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold">
                <ArrowUp className="w-3.5 h-3.5" /> LLSX quyết định QHSX • QHSX phải phù hợp trình độ LLSX
              </div>
            </div>

            <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/60 dark:bg-emerald-950/25 p-3.5">
              <div className="font-bold text-emerald-900 dark:text-emerald-200 mb-1">
                TẦNG 1 (NỀN TẢNG SÂU XA NHẤT): LỰC LƯỢNG SẢN XUẤT
              </div>
              <p className="text-slate-700 dark:text-slate-300">
                <strong>Người lao động</strong> (nhân tố hàng đầu, quyết định nhất) + <strong>Tư liệu sản xuất</strong> (trong đó <strong>Công cụ lao động</strong> là yếu tố động nhất, cách mạng nhất; ngày nay <strong>Khoa học</strong> trở thành LLSX trực tiếp).
              </p>
            </div>
          </div>
        </div>
      );

    case 'social-consciousness-5':
      return (
        <div className="rounded-2xl border border-teal-200/80 dark:border-teal-900/60 bg-white dark:bg-slate-900 p-5 my-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400 mb-1">
            Chốt 5 Ý Ăn Điểm Tuyệt Đối • Chương 3
          </div>
          <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-3">
            5 Biểu hiện Tính Độc lập Tương đối của Ý thức Xã hội đối với Tồn tại Xã hội
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 text-xs">
            {[
              {
                n: '1',
                t: 'Thường lạc hậu hơn',
                d: 'Do TTXH biến đổi nhanh, sức ỳ thói quen/tập quán và lợi ích giai cấp bảo thủ níu giữ.',
              },
              {
                n: '2',
                t: 'Có thể vượt trước',
                d: 'Các tư tưởng khoa học, tiên tiến dự báo đúng xu hướng phát triển tương lai (không phải mọi YTXH!).',
              },
              {
                n: '3',
                t: 'Có tính kế thừa',
                d: 'Tiếp thu chọn lọc giá trị tư tưởng của các thời đại trước trong lịch sử.',
              },
              {
                n: '4',
                t: 'Tác động qua lại',
                d: 'Giữa 7 hình thái YTXH (chính trị, pháp quyền, đạo đức, khoa học, tôn giáo, nghệ thuật, triết học).',
              },
              {
                n: '5',
                t: 'Tác động trở lại TTXH',
                d: 'Biểu hiện QUAN TRỌNG NHẤT: Tư tưởng tiến bộ thúc đẩy, tư tưởng lạc hậu kìm hãm xã hội.',
              },
            ].map((x) => (
              <div
                key={x.n}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-3"
              >
                <span className="inline-block text-[11px] font-mono font-bold px-1.5 py-0.5 rounded bg-teal-600 text-white mb-1.5">
                  0{x.n}
                </span>
                <div className="font-bold text-slate-900 dark:text-slate-100 mb-1">{x.t}</div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      );
  }
};
