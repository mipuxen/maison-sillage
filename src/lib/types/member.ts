// Foydalanuvchi turi / Member type (demo: backend yo'q / no backend yet)

export interface Member {
  nick: string;
  phone: string;
  address: string;
  desc: string;
  image: string | null; // data URL yoki null / data URL or null
}
