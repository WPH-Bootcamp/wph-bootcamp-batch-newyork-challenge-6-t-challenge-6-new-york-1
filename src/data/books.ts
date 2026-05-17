import { BookManagement } from '../types';
// Tugas 2: Buat array untuk menyimpan koleksi buku
// Array ini akan digunakan sebagai penyimpanan data sementara selama aplikasi berjalan
// Pertimbangkan tipe data yang tepat untuk array ini berdasarkan definisi Book yang sudah dibuat

const book1: BookManagement = {
  title: 'buku1',
  author: 'aqbar1',
  publicationYear: 2000,
};
const book2: BookManagement = {
  title: 'buku2',
  author: 'aqbar2',
  publicationYear: 2001,
};
const book3: BookManagement = {
  title: 'buku3',
  author: 'aqbar3',
  publicationYear: 2002,
};

export const bookCollection: BookManagement[] = [book1, book2, book3];
