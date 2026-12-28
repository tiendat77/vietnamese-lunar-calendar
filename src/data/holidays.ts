import type { Holiday } from './holiday';

export const INTERNATIONAL_HOLIDAYS: Holiday[] = [
  { day: 1, month: 1, info: 'Tết Dương lịch' },
  { day: 9, month: 1, info: 'Ngày Học sinh - Sinh viên Việt Nam' },
  { day: 3, month: 2, info: 'Ngày thành lập Đảng Cộng sản Việt Nam' },
  { day: 14, month: 2, info: 'Lễ tình nhân (Valentine)' },
  { day: 27, month: 2, info: 'Ngày Thầy thuốc Việt Nam' },
  { day: 8, month: 3, info: 'Ngày Quốc tế Phụ nữ' },
  { day: 26, month: 3, info: 'Ngày thành lập Đoàn TNCS Hồ Chí Minh' },
  { day: 21, month: 4, info: 'Ngày Sách Việt Nam' },
  { day: 30, month: 4, info: 'Ngày giải phóng miền Nam' },
  { day: 1, month: 5, info: 'Ngày Quốc tế Lao động' },
  { day: 15, month: 5, info: 'Ngày thành lập Đội Thiếu niên Tiền phong Hồ Chí Minh' },
  { day: 19, month: 5, info: 'Ngày sinh của Chủ tịch Hồ Chí Minh' },
  { day: 1, month: 6, info: 'Ngày Quốc tế Thiếu nhi' },
  { day: 5, month: 6, info: 'Ngày Bác Hồ ra đi tìm đường cứu nước' },
  { day: 27, month: 7, info: 'Ngày Thương binh Liệt sĩ' },
  { day: 19, month: 8, info: 'Ngày Cách mạng tháng Tám thành công' },
  { day: 2, month: 9, info: 'Ngày Quốc khánh' },
  { day: 1, month: 10, info: 'Ngày quốc tế người cao tuổi' },
  { day: 13, month: 10, info: 'Ngày Doanh nhân Việt Nam' },
  { day: 20, month: 10, info: 'Ngày Phụ nữ Việt Nam' },
  { day: 31, month: 10, info: 'Ngày Halloween' },
  { day: 20, month: 11, info: 'Ngày Nhà giáo Việt Nam' },
  { day: 23, month: 11, info: 'Ngày thành lập Hội chữ thập đỏ Việt Nam' },
  { day: 24, month: 11, info: 'Ngày Văn hóa Việt Nam' },
  { day: 1, month: 12, info: 'Ngày thế giới phòng chống AIDS' },
  { day: 22, month: 12, info: 'Ngày thành lập Quân đội Nhân dân Việt Nam' },
  { day: 24, month: 12, info: 'Ngày Lễ Giáng Sinh' },
];

export const NATIONAL_HOLIDAYS: Holiday[] = [
  { day: 1, month: 1, info: 'Tết Nguyên Đán' },
  { day: 15, month: 1, info: 'Tết Nguyên tiêu (Lễ Thượng Nguyên)' },
  { day: 3, month: 3, info: 'Tết Hàn thực' },
  { day: 10, month: 3, info: 'Giỗ Tổ Hùng Vương' },
  { day: 15, month: 4, info: 'Lễ Phật Đản' },
  { day: 5, month: 5, info: 'Tết Đoan ngọ' },
  { day: 15, month: 7, info: 'Lễ Vu Lan' },
  { day: 15, month: 8, info: 'Tết Trung Thu' },
  { day: 15, month: 10, info: 'Lễ Hạ Nguyên' },
  { day: 23, month: 12, info: 'Ông Táo chầu trời' },
];

export function findHoliday(holidays: readonly Holiday[], month: number, day: number) {
  return holidays.find((entry) => entry.month === month && entry.day === day)?.info ?? null;
}
